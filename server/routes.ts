import express, { type Express, Request, Response } from "express";
import { createServer, type Server } from "http";
import { z } from "zod";
import { storage } from "./storage";
import { insertUserSchema, insertPositionSchema, insertTokenSchema } from "@shared/schema";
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

    // Don't send the password
    const { password, ...safeUser } = user;
    res.json(safeUser);
  });

  // Register user
  apiRouter.post("/users/register", async (req: SessionRequest, res: Response) => {
    try {
      const userData = insertUserSchema.parse(req.body);
      
      // Check if username is already taken
      const existingUser = await storage.getUserByUsername(userData.username);
      if (existingUser) {
        return res.status(400).json({ message: "Username already taken" });
      }

      // Create user
      const newUser = await storage.createUser(userData);
      
      // Don't send the password
      const { password, ...safeUser } = newUser;
      
      // Set session
      req.session.userId = newUser.id;
      
      res.status(201).json(safeUser);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ message: "Invalid input", errors: error.errors });
      }
      res.status(500).json({ message: "Error creating user" });
    }
  });

  // Login
  apiRouter.post("/users/login", async (req: SessionRequest, res: Response) => {
    try {
      const { username, password } = req.body;
      
      if (!username || !password) {
        return res.status(400).json({ message: "Username and password required" });
      }

      const user = await storage.getUserByUsername(username);
      if (!user || user.password !== password) {
        return res.status(401).json({ message: "Invalid credentials" });
      }

      // Set session
      req.session.userId = user.id;
      
      // Don't send the password
      const { password: _, ...safeUser } = user;
      
      res.json(safeUser);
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

      // Update user
      user.walletAddress = walletAddress;
      
      // Don't send the password
      const { password, ...safeUser } = user;
      
      res.json(safeUser);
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

  // Register API routes with prefix
  app.use("/api", apiRouter);

  return httpServer;
}
