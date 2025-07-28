import { db } from "./db";
import { positions, tokens, marketActivities, users } from "@shared/schema";
import { eq, and, sql } from "drizzle-orm";
import type { Position, Token, User } from "@shared/schema";

interface TradingOrder {
  userId: number;
  tokenId: number;
  type: 'LONG' | 'SHORT';
  size: number;
  leverage: number;
  marginType: 'isolated' | 'cross';
  collateralCurrency: 'SOL' | 'XRP' | 'USDT';
}

export class TradingEngine {
  // Create a new position
  async createPosition(order: TradingOrder): Promise<Position> {
    // Get token info
    const [token] = await db.select().from(tokens).where(eq(tokens.id, order.tokenId));
    if (!token) throw new Error('Token not found');

    // Get user info
    const [user] = await db.select().from(users).where(eq(users.id, order.userId));
    if (!user) throw new Error('User not found');

    // Calculate position details
    const entryPrice = token.currentPrice;
    const initialMargin = order.size / order.leverage;
    const maintenanceMargin = initialMargin * 0.5; // 50% of initial margin
    
    // Calculate liquidation price
    let liquidationPrice: number;
    if (order.type === 'LONG') {
      liquidationPrice = entryPrice * (1 - (1 / order.leverage) + 0.005); // 0.5% maintenance margin
    } else {
      liquidationPrice = entryPrice * (1 + (1 / order.leverage) - 0.005);
    }

    // Check user balance
    const userBalance = order.collateralCurrency === 'SOL' ? user.solBalance :
                       order.collateralCurrency === 'XRP' ? user.xrpBalance :
                       user.usdtBalance;
    
    if (userBalance < initialMargin) {
      throw new Error(`Insufficient ${order.collateralCurrency} balance`);
    }

    // Deduct margin from user balance
    const balanceField = order.collateralCurrency === 'SOL' ? 'solBalance' :
                        order.collateralCurrency === 'XRP' ? 'xrpBalance' :
                        'usdtBalance';
    
    await db.update(users)
      .set({ [balanceField]: sql`${users[balanceField]} - ${initialMargin}` })
      .where(eq(users.id, order.userId));

    // Create position
    const [position] = await db.insert(positions).values({
      userId: order.userId,
      tokenId: order.tokenId,
      type: order.type,
      size: order.size,
      leverage: order.leverage,
      entryPrice,
      liquidationPrice,
      marginType: order.marginType,
      initialMargin,
      maintenanceMargin,
      collateralCurrency: order.collateralCurrency,
      markPrice: entryPrice,
      fundingRate: token.fundingRate || 0,
      isOpen: true,
      unrealizedPnl: 0,
      createdAt: new Date()
    }).returning();

    // Record market activity
    await db.insert(marketActivities).values({
      tokenId: order.tokenId,
      type: order.type,
      price: entryPrice,
      size: order.size,
      value: order.size * entryPrice,
      timestamp: new Date()
    });

    // Update token open interest
    await db.update(tokens)
      .set({ 
        openInterest: sql`${tokens.openInterest} + ${order.size * entryPrice}`,
        updatedAt: new Date()
      })
      .where(eq(tokens.id, order.tokenId));

    return position;
  }

  // Close a position
  async closePosition(positionId: number, userId: number): Promise<Position> {
    // Get position
    const [position] = await db.select()
      .from(positions)
      .where(and(
        eq(positions.id, positionId),
        eq(positions.userId, userId),
        eq(positions.isOpen, true)
      ));
    
    if (!position) throw new Error('Position not found or already closed');

    // Get current token price
    const [token] = await db.select().from(tokens).where(eq(tokens.id, position.tokenId));
    if (!token) throw new Error('Token not found');

    const exitPrice = token.currentPrice;
    
    // Calculate PnL
    let pnl: number;
    if (position.type === 'LONG') {
      pnl = (exitPrice - position.entryPrice) * position.size;
    } else {
      pnl = (position.entryPrice - exitPrice) * position.size;
    }

    // Return margin + PnL to user
    const totalReturn = position.initialMargin + pnl;
    const balanceField = position.collateralCurrency === 'SOL' ? 'solBalance' :
                        position.collateralCurrency === 'XRP' ? 'xrpBalance' :
                        'usdtBalance';
    
    // Ensure we don't go negative
    const returnAmount = Math.max(0, totalReturn);
    
    await db.update(users)
      .set({ [balanceField]: sql`${users[balanceField]} + ${returnAmount}` })
      .where(eq(users.id, userId));

    // Update position
    const [closedPosition] = await db.update(positions)
      .set({
        isOpen: false,
        closedAt: new Date(),
        pnl,
        markPrice: exitPrice
      })
      .where(eq(positions.id, positionId))
      .returning();

    // Record market activity
    await db.insert(marketActivities).values({
      tokenId: position.tokenId,
      type: position.type === 'LONG' ? 'SHORT' : 'LONG', // Opposite side
      price: exitPrice,
      size: position.size,
      value: position.size * exitPrice,
      timestamp: new Date()
    });

    // Update token open interest
    await db.update(tokens)
      .set({ 
        openInterest: sql`${tokens.openInterest} - ${position.size * position.entryPrice}`,
        updatedAt: new Date()
      })
      .where(eq(tokens.id, position.tokenId));

    return closedPosition;
  }

  // Update all positions PnL
  async updatePositionsPnL(): Promise<void> {
    // Get all open positions
    const openPositions = await db.select()
      .from(positions)
      .where(eq(positions.isOpen, true));

    for (const position of openPositions) {
      // Get current token price
      const [token] = await db.select().from(tokens).where(eq(tokens.id, position.tokenId));
      if (!token) continue;

      const currentPrice = token.currentPrice;
      
      // Calculate unrealized PnL
      let unrealizedPnl: number;
      if (position.type === 'LONG') {
        unrealizedPnl = (currentPrice - position.entryPrice) * position.size;
      } else {
        unrealizedPnl = (position.entryPrice - currentPrice) * position.size;
      }

      // Check liquidation
      const shouldLiquidate = position.liquidationPrice !== null && (
        position.type === 'LONG' 
          ? currentPrice <= position.liquidationPrice
          : currentPrice >= position.liquidationPrice
      );

      if (shouldLiquidate) {
        // Liquidate position
        await this.liquidatePosition(position.id);
      } else {
        // Update unrealized PnL
        await db.update(positions)
          .set({
            unrealizedPnl,
            markPrice: currentPrice
          })
          .where(eq(positions.id, position.id));
      }
    }
  }

  // Liquidate a position
  private async liquidatePosition(positionId: number): Promise<void> {
    const [position] = await db.select()
      .from(positions)
      .where(eq(positions.id, positionId));
    
    if (!position || !position.isOpen) return;

    // Update position as liquidated
    await db.update(positions)
      .set({
        isOpen: false,
        closedAt: new Date(),
        pnl: -position.initialMargin, // Lost all margin
        unrealizedPnl: -position.initialMargin
      })
      .where(eq(positions.id, positionId));

    // Record liquidation activity
    await db.insert(marketActivities).values({
      tokenId: position.tokenId,
      type: 'LIQUIDATION' as const,
      price: position.liquidationPrice || position.markPrice || position.entryPrice,
      size: position.size,
      value: position.size * (position.liquidationPrice || position.markPrice || position.entryPrice),
      timestamp: new Date()
    });

    // Update token open interest
    await db.update(tokens)
      .set({ 
        openInterest: sql`${tokens.openInterest} - ${position.size * position.entryPrice}`,
        updatedAt: new Date()
      })
      .where(eq(tokens.id, position.tokenId));
  }

  // Get user's total margin and PnL
  async getUserTradingStats(userId: number) {
    const userPositions = await db.select()
      .from(positions)
      .where(and(
        eq(positions.userId, userId),
        eq(positions.isOpen, true)
      ));

    let totalMargin = 0;
    let totalUnrealizedPnl = 0;
    let totalRealizedPnl = 0;

    // Calculate totals by currency
    const marginByCurrency = {
      SOL: 0,
      XRP: 0,
      USDT: 0
    };

    for (const position of userPositions) {
      marginByCurrency[position.collateralCurrency as keyof typeof marginByCurrency] += position.initialMargin;
      totalUnrealizedPnl += position.unrealizedPnl || 0;
    }

    // Get realized PnL from closed positions
    const closedPositions = await db.select()
      .from(positions)
      .where(and(
        eq(positions.userId, userId),
        eq(positions.isOpen, false)
      ));

    for (const position of closedPositions) {
      totalRealizedPnl += position.pnl || 0;
    }

    return {
      marginByCurrency,
      totalUnrealizedPnl,
      totalRealizedPnl,
      openPositions: userPositions.length,
      closedPositions: closedPositions.length
    };
  }
}

export const tradingEngine = new TradingEngine();