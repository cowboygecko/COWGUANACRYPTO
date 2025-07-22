import { 
  users, 
  tokens, 
  positions, 
  marketActivities, 
  chatMessages, 
  type User, 
  type InsertUser, 
  type Token, 
  type InsertToken, 
  type Position, 
  type InsertPosition,
  type MarketActivity,
  type InsertMarketActivity,
  type ChatMessage,
  type InsertChatMessage
} from "@shared/schema";
import { generateReferralCode, validateReferralCode } from "@shared/utils";

export interface IStorage {
  // User operations
  getUser(id: number): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  getUserByWalletAddress(walletAddress: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  createOrLoginWithWallet(walletAddress: string, walletType: string, displayName?: string, referralCode?: string): Promise<User>;
  updateUserBalance(id: number, balance: number): Promise<User | undefined>;
  updateUserDisplayName(userId: number, displayName: string): Promise<User>;
  getUserByReferralCode(referralCode: string): Promise<User | undefined>;
  incrementReferralCount(userId: number): Promise<User | undefined>;
  addReferralEarnings(userId: number, amount: number): Promise<User | undefined>;

  // Token operations
  getToken(id: number): Promise<Token | undefined>;
  getTokenByAddress(address: string): Promise<Token | undefined>;
  getAllTokens(): Promise<Token[]>;
  createToken(token: InsertToken): Promise<Token>;
  updateTokenPrice(id: number, price: number, change24h: number): Promise<Token | undefined>;

  // Position operations
  getPosition(id: number): Promise<Position | undefined>;
  getPositionsByUserId(userId: number): Promise<Position[]>;
  getOpenPositionsByUserId(userId: number): Promise<Position[]>;
  createPosition(position: InsertPosition): Promise<Position>;
  closePosition(id: number, pnl: number): Promise<Position | undefined>;
  updatePositionPnl(id: number, pnl: number): Promise<Position | undefined>;

  // Market activity operations
  getRecentMarketActivities(limit: number): Promise<MarketActivity[]>;
  createMarketActivity(activity: InsertMarketActivity): Promise<MarketActivity>;

  // Chat operations
  getRecentChatMessages(limit: number): Promise<ChatMessage[]>;
  createChatMessage(message: InsertChatMessage): Promise<ChatMessage>;
}

// For now, we'll initialize tokens in the database constructor
async function initializeTokens() {
  try {
    const existingTokens = await db.select().from(tokens);
    if (existingTokens.length > 0) return; // Already initialized

    const tokenData = [
      {
        address: "9SHyEFo7q6Q2mW6sdB1iBKaueA5yDaNDcwUPHg7ppump",
        name: "Wild Stallion",
        currentPrice: 0.27,
        markPrice: 0.27,
        indexPrice: 0.27,
        priceChange24h: -4.5,
        volume24h: 376.5,
        high24h: 0.29,
        low24h: 0.25,
        icon: "horse-head"
      },
      {
        address: "7ZrEEhvrR58wDH2Dzu7kMgfdbHFUmzJ29nqQDDeYpump",
        name: "Sheriff's Badge",
        currentPrice: 119000.00,
        markPrice: 119000.00,
        indexPrice: 119000.00,
        priceChange24h: 1.2,
        volume24h: 12560.8,
        high24h: 121000.00,
        low24h: 117000.00,
        icon: "hat-cowboy"
      },
      {
        address: "38WKXMNi4vufFjdQv26gjQ64CwyRv6sPL9hTPKjnpump",
        name: "Cowboy Boots",
        currentPrice: 3720.00,
        markPrice: 3720.00,
        indexPrice: 3720.00,
        priceChange24h: -1.4,
        volume24h: 6789.3,
        high24h: 3780.00,
        low24h: 3680.00,
        icon: "boot"
      },
      {
        address: "GTCG25kzoGXwgrPwrPujfLME4fCq3oTD6QkBw3yppump",
        name: "Golden Lasso",
        currentPrice: 203.60,
        markPrice: 203.60,
        indexPrice: 203.60,
        priceChange24h: 4.1,
        volume24h: 1976.4,
        high24h: 210.00,
        low24h: 195.00,
        icon: "lasso"
      },
      {
        address: "2WxCAis6bi98jkGzCH1RSXAYcwwuaRHFR3pDEkAUpump",
        name: "Desert Cactus",
        currentPrice: 0.88,
        markPrice: 0.88,
        indexPrice: 0.88,
        priceChange24h: -2.4,
        volume24h: 345.9,
        high24h: 0.92,
        low24h: 0.85,
        icon: "cactus"
      },
      {
        address: "2QLWSLrmtPr3JH1nyYkmzPR6xTcqz2rviRtsg4qipump",
        name: "Outlaw's Bounty",
        currentPrice: 3.52,
        markPrice: 3.52,
        indexPrice: 3.52,
        priceChange24h: -2.6,
        volume24h: 879.2,
        high24h: 3.65,
        low24h: 3.40,
        icon: "sheriff"
      }
    ];

    await db.insert(tokens).values(tokenData);
  } catch (error) {
    console.log('[database] Token initialization skipped, database may not be ready yet');
  }
}

// Initialize tokens when storage is created
initializeTokens();

import { db } from "./db";
import { eq, desc, sql } from "drizzle-orm";

export class DatabaseStorage implements IStorage {
  async getUser(id: number): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user || undefined;
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.username, username));
    return user || undefined;
  }

  async getUserByWalletAddress(walletAddress: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.walletAddress, walletAddress));
    return user || undefined;
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const [user] = await db
      .insert(users)
      .values(insertUser)
      .returning();
    return user;
  }

  async createOrLoginWithWallet(walletAddress: string, walletType: string, displayName?: string, referralCode?: string): Promise<User> {
    // Check if user already exists
    const existingUser = await this.getUserByWalletAddress(walletAddress);
    if (existingUser) {
      return existingUser;
    }

    // Create new user with wallet as primary credential
    let username: string;
    switch (walletType) {
      case 'phantom':
        username = `Cowboy${walletAddress.slice(-4)}`;
        break;
      case 'metamask':
        username = `Sheriff${walletAddress.slice(-4)}`;
        break;
      case 'xumm':
        username = `XRPRanger${walletAddress.slice(-4)}`;
        break;
      default:
        username = `Trader${walletAddress.slice(-4)}`;
    }
    
    // Generate unique referral code for new user
    const userReferralCode = generateReferralCode(walletAddress);
    
    // Check if referring user exists and increment their referral count
    let referredBy = null;
    if (referralCode && validateReferralCode(referralCode)) {
      const referringUser = await this.getUserByReferralCode(referralCode);
      if (referringUser) {
        referredBy = referralCode;
        await this.incrementReferralCount(referringUser.id);
      }
    }
    
    return this.createUser({
      username,
      walletAddress,
      walletType,
      displayName,
      referralCode: userReferralCode,
      referredBy
    });
  }

  async updateUserBalance(id: number, balance: number): Promise<User | undefined> {
    const [user] = await db
      .update(users)
      .set({ balance })
      .where(eq(users.id, id))
      .returning();
    return user || undefined;
  }

  async updateUserDisplayName(userId: number, displayName: string): Promise<User> {
    const [updatedUser] = await db
      .update(users)
      .set({ displayName })
      .where(eq(users.id, userId))
      .returning();
    return updatedUser;
  }

  async getUserByReferralCode(referralCode: string): Promise<User | undefined> {
    const [user] = await db
      .select()
      .from(users)
      .where(eq(users.referralCode, referralCode));
    return user || undefined;
  }

  async incrementReferralCount(userId: number): Promise<User | undefined> {
    const [updatedUser] = await db
      .update(users)
      .set({ 
        totalReferrals: sql`${users.totalReferrals} + 1`
      })
      .where(eq(users.id, userId))
      .returning();
    return updatedUser || undefined;
  }

  async addReferralEarnings(userId: number, amount: number): Promise<User | undefined> {
    const [updatedUser] = await db
      .update(users)
      .set({ 
        referralEarnings: sql`${users.referralEarnings} + ${amount}`
      })
      .where(eq(users.id, userId))
      .returning();
    return updatedUser || undefined;
  }

  // Token operations
  async getToken(id: number): Promise<Token | undefined> {
    const [token] = await db.select().from(tokens).where(eq(tokens.id, id));
    return token || undefined;
  }

  async getTokenByAddress(address: string): Promise<Token | undefined> {
    const [token] = await db.select().from(tokens).where(eq(tokens.address, address));
    return token || undefined;
  }

  async getAllTokens(): Promise<Token[]> {
    return await db.select().from(tokens);
  }

  async createToken(insertToken: InsertToken): Promise<Token> {
    const [token] = await db
      .insert(tokens)
      .values(insertToken)
      .returning();
    return token;
  }

  async updateTokenPrice(id: number, price: number, change24h: number): Promise<Token | undefined> {
    const [token] = await db
      .update(tokens)
      .set({ 
        currentPrice: price, 
        priceChange24h: change24h,
        updatedAt: new Date()
      })
      .where(eq(tokens.id, id))
      .returning();
    return token || undefined;
  }

  // Position operations
  async getPosition(id: number): Promise<Position | undefined> {
    const [position] = await db.select().from(positions).where(eq(positions.id, id));
    return position || undefined;
  }

  async getPositionsByUserId(userId: number): Promise<Position[]> {
    return await db.select().from(positions).where(eq(positions.userId, userId));
  }

  async getOpenPositionsByUserId(userId: number): Promise<Position[]> {
    return await db.select().from(positions).where(eq(positions.userId, userId)).where(eq(positions.isOpen, true));
  }

  async createPosition(insertPosition: InsertPosition): Promise<Position> {
    const [position] = await db
      .insert(positions)
      .values(insertPosition)
      .returning();
    return position;
  }

  async closePosition(id: number, pnl: number): Promise<Position | undefined> {
    const [position] = await db
      .update(positions)
      .set({ 
        isOpen: false, 
        pnl, 
        closedAt: new Date() 
      })
      .where(eq(positions.id, id))
      .returning();
    return position || undefined;
  }

  async updatePositionPnl(id: number, pnl: number): Promise<Position | undefined> {
    const [position] = await db
      .update(positions)
      .set({ pnl })
      .where(eq(positions.id, id))
      .returning();
    return position || undefined;
  }

  // Market activity operations
  async getRecentMarketActivities(limit: number): Promise<MarketActivity[]> {
    return await db.select().from(marketActivities).orderBy(desc(marketActivities.timestamp)).limit(limit);
  }

  async createMarketActivity(insertActivity: InsertMarketActivity): Promise<MarketActivity> {
    const [activity] = await db
      .insert(marketActivities)
      .values(insertActivity)
      .returning();
    return activity;
  }

  // Chat operations
  async getRecentChatMessages(limit: number): Promise<ChatMessage[]> {
    return await db.select().from(chatMessages).orderBy(desc(chatMessages.timestamp)).limit(limit);
  }

  async createChatMessage(insertMessage: InsertChatMessage): Promise<ChatMessage> {
    const [message] = await db
      .insert(chatMessages)
      .values(insertMessage)
      .returning();
    return message;
  }
}

export const storage = new DatabaseStorage();
