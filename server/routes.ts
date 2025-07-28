import express, { type Express, Request, Response } from "express";
import { createServer, type Server } from "http";
import { z } from "zod";
import { storage } from "./storage";
import { insertUserSchema, insertPositionSchema, insertTokenSchema, walletLoginSchema } from "@shared/schema";
import { generateReferralCode, validateReferralCode } from "@shared/utils";
import { setupWebSocketServer } from "./websocket";

// Simple type for requests with session
interface SessionRequest extends Request {
  session: any;
}

export async function registerRoutes(app: Express): Promise<Server> {
  const httpServer = createServer(app);

  // Set up WebSocket server for chat and real-time updates
  setupWebSocketServer(httpServer);

  // API routes
  const apiRouter = express.Router();
  
  // Health check
  apiRouter.get("/health", (_req, res) => {
    res.json({ status: "ok" });
  });

  // ===== USER ROUTES =====
  // Get current user
  apiRouter.get("/users/me", async (req: SessionRequest, res: Response) => {
    if (!req.session?.userId) {
      return res.status(401).json({ message: "Not authenticated" });
    }

    const user = await storage.getUser(req.session.userId);
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    res.json(user);
  });

  // Wallet-based authentication (login or register)
  apiRouter.post("/users/wallet-auth", async (req: SessionRequest, res: Response) => {
    try {
      const { walletAddress, walletType, displayName, referralCode } = walletLoginSchema.parse(req.body);
      
      // Create or login user with wallet
      const user = await storage.createOrLoginWithWallet(walletAddress, walletType, displayName, referralCode);
      
      // Set session
      req.session.userId = user.id;
      
      res.json({ 
        user, 
        message: user.createdAt.getTime() > Date.now() - 1000 ? "Account created successfully" : "Welcome back!"
      });
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ message: "Invalid input", errors: error.errors });
      }
      res.status(500).json({ message: "Error with wallet authentication" });
    }
  });

  // Legacy login (for backwards compatibility)
  apiRouter.post("/users/login", async (req: SessionRequest, res: Response) => {
    try {
      const { username } = req.body;
      
      if (!username) {
        return res.status(400).json({ message: "Username required" });
      }

      const user = await storage.getUserByUsername(username);
      if (!user) {
        return res.status(401).json({ message: "User not found" });
      }

      // Set session
      req.session.userId = user.id;
      
      res.json(user);
    } catch (error) {
      res.status(500).json({ message: "Error logging in" });
    }
  });

  // Logout
  apiRouter.post("/users/logout", (req: SessionRequest, res: Response) => {
    req.session.destroy((err: any) => {
      if (err) {
        return res.status(500).json({ message: "Error logging out" });
      }
      res.json({ message: "Logged out successfully" });
    });
  });

  // Connect wallet
  apiRouter.post("/users/connect-wallet", async (req: SessionRequest, res: Response) => {
    if (!req.session?.userId) {
      return res.status(401).json({ message: "Not authenticated" });
    }

    try {
      const { walletAddress } = req.body;
      
      if (!walletAddress) {
        return res.status(400).json({ message: "Wallet address required" });
      }

      const user = await storage.getUser(req.session.userId);
      if (!user) {
        return res.status(404).json({ message: "User not found" });
      }

      // Update user wallet address (this is mainly for legacy support)
      // In wallet-based auth, the wallet address is already the primary credential
      
      res.json(user);
    } catch (error) {
      res.status(500).json({ message: "Error connecting wallet" });
    }
  });

  // ===== TOKEN ROUTES =====
  // Get all tokens
  apiRouter.get("/tokens", async (_req, res) => {
    try {
      const tokens = await storage.getAllTokens();
      res.json(tokens);
    } catch (error) {
      res.status(500).json({ message: "Error fetching tokens" });
    }
  });

  // Get token by address
  apiRouter.get("/tokens/:address", async (req, res) => {
    try {
      const { address } = req.params;
      const token = await storage.getTokenByAddress(address);
      
      if (!token) {
        return res.status(404).json({ message: "Token not found" });
      }
      
      res.json(token);
    } catch (error) {
      res.status(500).json({ message: "Error fetching token" });
    }
  });

  // ===== POSITION ROUTES =====
  // Get user positions
  apiRouter.get("/positions", async (req: SessionRequest, res: Response) => {
    if (!req.session?.userId) {
      return res.status(401).json({ message: "Not authenticated" });
    }

    try {
      const positions = await storage.getPositionsByUserId(req.session.userId);
      res.json(positions);
    } catch (error) {
      res.status(500).json({ message: "Error fetching positions" });
    }
  });

  // Get open positions
  apiRouter.get("/positions/open", async (req: SessionRequest, res: Response) => {
    if (!req.session?.userId) {
      return res.status(401).json({ message: "Not authenticated" });
    }

    try {
      const positions = await storage.getOpenPositionsByUserId(req.session.userId);
      res.json(positions);
    } catch (error) {
      res.status(500).json({ message: "Error fetching open positions" });
    }
  });

  // Create position
  apiRouter.post("/positions", async (req: SessionRequest, res: Response) => {
    if (!req.session?.userId) {
      return res.status(401).json({ message: "Not authenticated" });
    }

    try {
      const positionData = insertPositionSchema.parse({
        ...req.body,
        userId: req.session.userId
      });
      
      const newPosition = await storage.createPosition(positionData);
      
      // Create market activity for this position
      await storage.createMarketActivity({
        tokenId: positionData.tokenId,
        type: positionData.type,
        price: positionData.entryPrice,
        size: positionData.size,
        value: positionData.size * positionData.entryPrice
      });
      
      res.status(201).json(newPosition);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ message: "Invalid input", errors: error.errors });
      }
      res.status(500).json({ message: "Error creating position" });
    }
  });

  // Close position
  apiRouter.post("/positions/:id/close", async (req: SessionRequest, res: Response) => {
    if (!req.session?.userId) {
      return res.status(401).json({ message: "Not authenticated" });
    }

    try {
      const { id } = req.params;
      const { closePrice } = req.body;
      
      if (!closePrice) {
        return res.status(400).json({ message: "Close price required" });
      }

      const position = await storage.getPosition(Number(id));
      
      if (!position) {
        return res.status(404).json({ message: "Position not found" });
      }
      
      if (position.userId !== req.session.userId) {
        return res.status(403).json({ message: "Not authorized" });
      }
      
      if (!position.isOpen) {
        return res.status(400).json({ message: "Position already closed" });
      }

      // Calculate PNL
      let pnl = 0;
      if (position.type === "LONG") {
        pnl = position.size * (closePrice - position.entryPrice);
      } else {
        pnl = position.size * (position.entryPrice - closePrice);
      }

      // Close position
      const closedPosition = await storage.closePosition(position.id, pnl);
      
      res.json(closedPosition);
    } catch (error) {
      res.status(500).json({ message: "Error closing position" });
    }
  });

  // ===== MARKET ACTIVITY ROUTES =====
  // Get recent market activities
  apiRouter.get("/market-activities", async (_req, res) => {
    try {
      const activities = await storage.getRecentMarketActivities(50);
      res.json(activities);
    } catch (error) {
      res.status(500).json({ message: "Error fetching market activities" });
    }
  });

  // ===== USERNAME MANAGEMENT ROUTES =====
  // Save username for a wallet
  apiRouter.post("/save-username", async (req: SessionRequest, res: Response) => {
    try {
      const { wallet, username } = req.body;
      
      if (!wallet || !username) {
        return res.status(400).json({ message: 'Wallet address and username are required' });
      }

      // Update the user's display name in the database
      const user = await storage.getUserByWalletAddress(wallet);
      if (!user) {
        return res.status(404).json({ message: 'User not found' });
      }

      await storage.updateUserDisplayName(user.id, username);
      res.json({ status: 'saved', message: 'Username updated successfully' });
    } catch (error) {
      console.error('Failed to save username:', error);
      res.status(500).json({ message: 'Failed to save username' });
    }
  });

  // Get user by wallet address
  apiRouter.get("/get-user/:wallet", async (req: Request, res: Response) => {
    try {
      const { wallet } = req.params;
      
      if (!wallet) {
        return res.status(400).json({ message: 'Wallet address is required' });
      }

      const user = await storage.getUserByWalletAddress(wallet);
      res.json({ 
        username: user?.displayName || user?.username || null,
        walletType: user?.walletType || null,
        userId: user?.id || null,
        referralCode: user?.referralCode || null,
        totalReferrals: user?.totalReferrals || 0,
        referralEarnings: user?.referralEarnings || 0
      });
    } catch (error) {
      console.error('Failed to get user:', error);
      res.status(500).json({ message: 'Failed to get user' });
    }
  });

  // ===== REFERRAL SYSTEM ROUTES =====
  // Get user's referral statistics
  apiRouter.get("/referral/stats", async (req: SessionRequest, res: Response) => {
    if (!req.session?.userId) {
      return res.status(401).json({ message: "Not authenticated" });
    }

    try {
      const user = await storage.getUser(req.session.userId);
      if (!user) {
        return res.status(404).json({ message: "User not found" });
      }

      res.json({
        referralCode: user.referralCode,
        totalReferrals: user.totalReferrals,
        referralEarnings: user.referralEarnings,
        referredBy: user.referredBy
      });
    } catch (error) {
      console.error('Failed to get referral stats:', error);
      res.status(500).json({ message: 'Failed to get referral statistics' });
    }
  });

  // Validate referral code
  apiRouter.get("/referral/validate/:code", async (req: Request, res: Response) => {
    try {
      const { code } = req.params;
      
      if (!code) {
        return res.status(400).json({ message: 'Referral code is required' });
      }

      const user = await storage.getUserByReferralCode(code);
      res.json({ 
        valid: !!user,
        referrerUsername: user?.displayName || user?.username || null
      });
    } catch (error) {
      console.error('Failed to validate referral code:', error);
      res.status(500).json({ message: 'Failed to validate referral code' });
    }
  });

  // Generate new referral code for wallet (utility endpoint)
  apiRouter.post("/referral/generate", async (req: Request, res: Response) => {
    try {
      const { wallet } = req.body;
      
      if (!wallet) {
        return res.status(400).json({ message: 'Wallet address is required' });
      }

      const referralCode = generateReferralCode(wallet);
      res.json({ referralCode });
    } catch (error) {
      console.error('Failed to generate referral code:', error);
      res.status(500).json({ message: 'Failed to generate referral code' });
    }
  });

  // In-memory user storage (matching user's server.js example)
  const users: Record<string, any> = {};

  // Save user with referral (matching user's enhanced server.js structure)
  apiRouter.post("/save-user", (req: Request, res: Response) => {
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

  // Get user by wallet (lightweight version)
  apiRouter.get("/user/:wallet", (req: Request, res: Response) => {
    const user = users[req.params.wallet];
    res.json(user || {});
  });

  // Enhanced save-user with database persistence option
  apiRouter.post("/save-user-db", async (req: Request, res: Response) => {
    try {
      const { wallet, referredBy, myRefCode } = req.body;
      
      if (!wallet) {
        return res.status(400).json({ message: 'Wallet address is required' });
      }

      // Determine wallet type from address format
      let walletType = 'phantom';
      if (wallet.startsWith('0x')) {
        walletType = 'metamask';
      } else if (wallet.startsWith('r') && wallet.length === 34) {
        walletType = 'xumm';
      }

      // Create or login user with referral tracking in database
      const user = await storage.createOrLoginWithWallet(wallet, walletType, undefined, referredBy);
      
      res.json({ 
        success: true,
        user: {
          id: user.id,
          wallet: user.walletAddress,
          referralCode: user.referralCode,
          referredBy: user.referredBy
        },
        message: 'User saved successfully with referral tracking in database'
      });
    } catch (error) {
      console.error('Failed to save user:', error);
      res.status(500).json({ message: 'Failed to save user' });
    }
  });

  // Binance price proxy endpoint to avoid CORS
  apiRouter.get("/binance/price", async (req: Request, res: Response) => {
    try {
      const { symbol, type } = req.query;
      
      if (!symbol || typeof symbol !== 'string') {
        return res.status(400).json({ message: "Symbol is required" });
      }
      
      const endpoint = type === 'perp'
        ? `https://fapi.binance.com/fapi/v1/ticker/price?symbol=${symbol}`
        : `https://api.binance.com/api/v3/ticker/price?symbol=${symbol}`;
      
      const response = await fetch(endpoint);
      const data = await response.json();
      
      res.json(data);
    } catch (error) {
      console.error("Error fetching Binance price:", error);
      res.status(500).json({ message: "Failed to fetch price from Binance" });
    }
  });

  // Register API routes with prefix
  app.use("/api", apiRouter);

  return httpServer;
}
