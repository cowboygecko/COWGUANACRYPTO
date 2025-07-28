import express from "express";
import { z } from "zod";
import { storage } from "./storage";
import { tradingEngine } from "./trading-engine";
import { orderBookGenerator } from "./order-book";
import { walletLoginSchema } from "@shared/schema";
import { generateReferralCode } from "@shared/utils";

const router = express.Router();

// Middleware to check authentication
const requireAuth = (req: any, res: any, next: any) => {
  if (!req.session?.userId) {
    return res.status(401).json({ message: "Not authenticated" });
  }
  next();
};

// Health check
router.get("/health", (_req, res) => {
  res.json({ status: "ok", timestamp: new Date() });
});

// ===== Authentication Routes =====
router.get("/users/me", requireAuth, async (req: any, res) => {
  try {
    const user = await storage.getUser(req.session.userId);
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }
    res.json(user);
  } catch (error) {
    res.status(500).json({ message: "Error fetching user" });
  }
});

router.post("/users/wallet-auth", async (req: any, res) => {
  try {
    const { walletAddress, walletType, displayName, referralCode } = walletLoginSchema.parse(req.body);
    const user = await storage.createOrLoginWithWallet(walletAddress, walletType, displayName, referralCode);
    req.session.userId = user.id;
    res.json({ user, message: "Authentication successful" });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return res.status(400).json({ message: "Invalid input", errors: error.errors });
    }
    res.status(500).json({ message: "Authentication failed" });
  }
});

router.post("/users/logout", (req: any, res) => {
  req.session.destroy((err: any) => {
    if (err) {
      return res.status(500).json({ message: "Error logging out" });
    }
    res.json({ message: "Logged out successfully" });
  });
});

// ===== Trading Routes =====
router.get("/tokens", async (_req, res) => {
  try {
    const tokens = await storage.getAllTokens();
    res.json(tokens);
  } catch (error) {
    res.status(500).json({ message: "Error fetching tokens" });
  }
});

router.get("/tokens/:id", async (req, res) => {
  try {
    const token = await storage.getToken(parseInt(req.params.id));
    if (!token) {
      return res.status(404).json({ message: "Token not found" });
    }
    res.json(token);
  } catch (error) {
    res.status(500).json({ message: "Error fetching token" });
  }
});

// Get order book for a token
router.get("/orderbook/:tokenId", async (req, res) => {
  try {
    const token = await storage.getToken(parseInt(req.params.tokenId));
    if (!token) {
      return res.status(404).json({ message: "Token not found" });
    }
    
    const orderBook = orderBookGenerator.generateOrderBook(token.currentPrice);
    res.json(orderBook);
  } catch (error) {
    res.status(500).json({ message: "Error generating order book" });
  }
});

// Get recent trades
router.get("/trades/:tokenId", async (req, res) => {
  try {
    const token = await storage.getToken(parseInt(req.params.tokenId));
    if (!token) {
      return res.status(404).json({ message: "Token not found" });
    }
    
    const trades = orderBookGenerator.generateRecentTrades(token.currentPrice);
    res.json(trades);
  } catch (error) {
    res.status(500).json({ message: "Error generating trades" });
  }
});

// Create position
const createPositionSchema = z.object({
  tokenId: z.number(),
  type: z.enum(['LONG', 'SHORT']),
  size: z.number().positive(),
  leverage: z.number().min(1).max(200),
  marginType: z.enum(['isolated', 'cross']).default('isolated'),
  collateralCurrency: z.enum(['SOL', 'XRP', 'USDT']).default('USDT')
});

router.post("/positions", requireAuth, async (req: any, res) => {
  try {
    const data = createPositionSchema.parse(req.body);
    const position = await tradingEngine.createPosition({
      userId: req.session.userId,
      ...data
    });
    res.json(position);
  } catch (error) {
    if (error instanceof z.ZodError) {
      return res.status(400).json({ message: "Invalid input", errors: error.errors });
    }
    res.status(500).json({ message: error instanceof Error ? error.message : "Error creating position" });
  }
});

// Get user positions
router.get("/positions", requireAuth, async (req: any, res) => {
  try {
    const positions = await storage.getUserPositions(req.session.userId);
    res.json(positions);
  } catch (error) {
    res.status(500).json({ message: "Error fetching positions" });
  }
});

// Close position
router.post("/positions/:id/close", requireAuth, async (req: any, res) => {
  try {
    const position = await tradingEngine.closePosition(
      parseInt(req.params.id),
      req.session.userId
    );
    res.json(position);
  } catch (error) {
    res.status(500).json({ message: error instanceof Error ? error.message : "Error closing position" });
  }
});

// Get user trading stats
router.get("/trading/stats", requireAuth, async (req: any, res) => {
  try {
    const stats = await tradingEngine.getUserTradingStats(req.session.userId);
    res.json(stats);
  } catch (error) {
    res.status(500).json({ message: "Error fetching trading stats" });
  }
});

// Market activities
router.get("/market-activities", async (_req, res) => {
  try {
    const activities = await storage.getRecentMarketActivities();
    res.json(activities);
  } catch (error) {
    res.status(500).json({ message: "Error fetching market activities" });
  }
});

// ===== Referral Routes =====
router.get("/referral/stats", requireAuth, async (req: any, res) => {
  try {
    const user = await storage.getUser(req.session.userId);
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }
    
    const referredUsers = await storage.getReferredUsers(user.referralCode);
    
    res.json({
      referralCode: user.referralCode,
      totalReferrals: user.totalReferrals,
      referralEarnings: user.referralEarnings,
      referredUsers: referredUsers.map(u => ({
        username: u.username,
        joinedAt: u.createdAt,
        walletType: u.walletType
      }))
    });
  } catch (error) {
    res.status(500).json({ message: "Error fetching referral stats" });
  }
});

router.get("/referral/validate/:code", async (req, res) => {
  try {
    const referrer = await storage.getUserByReferralCode(req.params.code);
    if (!referrer) {
      return res.json({ valid: false });
    }
    
    res.json({ 
      valid: true,
      referrerUsername: referrer.username,
      referrerDisplayName: referrer.displayName
    });
  } catch (error) {
    res.status(500).json({ message: "Error validating referral code" });
  }
});

// Legacy simple user storage
const users: Record<string, any> = {};

router.post("/save-user", (req, res) => {
  const { wallet, chain, referredBy, myRefCode } = req.body;
  
  if (!wallet) {
    return res.status(400).json({ error: 'No wallet address' });
  }

  if (!users[wallet]) {
    users[wallet] = { 
      chain, 
      refCode: myRefCode, 
      referredBy: referredBy || null, 
      referrals: [], 
      joined: Date.now() 
    };
    
    if (referredBy) {
      const referrer = Object.values(users).find((u: any) => u.refCode === referredBy);
      if (referrer) {
        (referrer as any).referrals.push(wallet);
      }
    }
  }
  
  res.json({ success: true, user: users[wallet] });
});

router.get("/user/:wallet", (req, res) => {
  const user = users[req.params.wallet];
  res.json(user || {});
});

export default router;