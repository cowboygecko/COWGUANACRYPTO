import { type Express } from "express";
import { createServer, type Server } from "http";
import { setupWebSocketServer } from "./websocket";

export async function registerRoutes(app: Express): Promise<Server> {
  const httpServer = createServer(app);

  // Set up WebSocket server for chat and real-time updates
  setupWebSocketServer(httpServer);

  // Import API routes
  const apiRoutes = await import("./api-routes");
  
  // Register API routes
  app.use("/api", apiRoutes.default);

  return httpServer;
}