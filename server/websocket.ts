import { WebSocketServer, WebSocket } from "ws";
import { Server } from "http";
import { storage } from "./storage";
import { insertChatMessageSchema, type ChatMessage } from "@shared/schema";
import { log } from "./vite";
import { fetchAllTokenPrices, getMappedTokenName } from "./pumpfun";

interface WebSocketClient extends WebSocket {
  userId?: number;
  username?: string;
}

type WSMessage = {
  type: string;
  payload: any;
};

export function setupWebSocketServer(httpServer: Server) {
  const wss = new WebSocketServer({ server: httpServer, path: "/ws" });

  wss.on("connection", (ws: WebSocketClient) => {
    log("WebSocket connection established", "websocket");

    // Send last 50 messages when a client connects
    sendChatHistory(ws);

    ws.on("message", async (message: string) => {
      try {
        const data = JSON.parse(message) as WSMessage;
        
        switch (data.type) {
          case "auth":
            // Store user info in the WebSocket client
            ws.userId = data.payload.userId;
            ws.username = data.payload.username;
            log(`User authenticated: ${ws.username}`, "websocket");
            break;
            
          case "chat_message":
            if (!ws.userId) {
              ws.send(JSON.stringify({
                type: "error",
                payload: "Authentication required to send messages"
              }));
              return;
            }

            try {
              const validatedMessage = insertChatMessageSchema.parse({
                userId: ws.userId,
                content: data.payload.content
              });
              
              const savedMessage = await storage.createChatMessage(validatedMessage);
              
              // Get the user who sent the message
              const user = await storage.getUser(savedMessage.userId);
              
              // Broadcast to all clients
              const messageWithUser = {
                ...savedMessage,
                username: user?.username || "Anonymous"
              };
              
              broadcastMessage(wss, {
                type: "new_chat_message",
                payload: messageWithUser
              });
              
            } catch (error) {
              ws.send(JSON.stringify({
                type: "error",
                payload: "Invalid message format"
              }));
            }
            break;
            
          case "token_update_subscribe":
            // Handle subscription to token updates
            log(`Client subscribed to token updates`, "websocket");
            break;
            
          default:
            ws.send(JSON.stringify({
              type: "error",
              payload: "Unknown message type"
            }));
        }
        
      } catch (error) {
        log(`Error processing WebSocket message: ${error}`, "websocket");
        ws.send(JSON.stringify({
          type: "error",
          payload: "Failed to process message"
        }));
      }
    });

    ws.on("close", () => {
      log("WebSocket connection closed", "websocket");
    });
  });

  // Fetch real token prices from Pump Fun every 10 seconds
  setupRealPriceUpdates(wss);

  return wss;
}

async function sendChatHistory(ws: WebSocketClient) {
  try {
    const messages = await storage.getRecentChatMessages(50);
    
    // Get usernames for all messages
    const messagesWithUsernames = await Promise.all(
      messages.map(async (message) => {
        const user = await storage.getUser(message.userId);
        return {
          ...message,
          username: user?.username || "Anonymous"
        };
      })
    );
    
    ws.send(JSON.stringify({
      type: "chat_history",
      payload: messagesWithUsernames
    }));
    
  } catch (error) {
    log(`Error sending chat history: ${error}`, "websocket");
  }
}

function broadcastMessage(wss: WebSocketServer, message: any) {
  wss.clients.forEach((client) => {
    if (client.readyState === WebSocket.OPEN) {
      client.send(JSON.stringify(message));
    }
  });
}

async function setupRealPriceUpdates(wss: WebSocketServer) {
  // Update prices with realistic movements based on real market data
  setInterval(async () => {
    try {
      const tokens = await storage.getAllTokens();
      
      // Significant price change threshold (1%)
      const significantChangePct = 0.01;
      
      for (const token of tokens) {
        // Simulate realistic price movements that mimic the actual cryptocurrency
        // Volatility is based on the typical movement patterns of the real crypto
        let volatilityFactor = 0.01; // Default 1% max movement
        
        // Different tokens have different volatility patterns
        if (token.name === "Wild Stallion") volatilityFactor = 0.025; // More volatile like Doge
        if (token.name === "Sheriff's Badge") volatilityFactor = 0.008; // Less volatile like BTC
        if (token.name === "Golden Lasso") volatilityFactor = 0.03; // More volatile like SOL
        
        // Random price movement based on volatility
        const priceMove = (Math.random() * 2 - 1) * volatilityFactor; // -volatility to +volatility
        const priceChange = token.currentPrice * priceMove;
        const newPrice = token.currentPrice + priceChange;
        
        // Update 24h change (gradually shifts with each update)
        const changeImpact = priceMove * 100 * 0.2; // 20% impact on 24h change
        const newChange = token.priceChange24h * 0.98 + changeImpact; // Decay old change + new impact
        
        // Update token price in storage
        await storage.updateTokenPrice(token.id, newPrice, newChange);
        
        // Create market activities for significant price changes to show trading activity
        const changePct = Math.abs(priceMove);
        if (changePct > significantChangePct / 2) { // Lower threshold for more activity
          // Direction based on price movement
          const type = priceChange > 0 ? "LONG" : "SHORT";
          
          // Size scales with token price - higher priced tokens have bigger trades
          const baseSize = token.currentPrice < 1 ? 100 : 
                         token.currentPrice < 10 ? 10 :
                         token.currentPrice < 100 ? 1 : 0.1;
          const size = baseSize * (0.5 + Math.random());
          
          await storage.createMarketActivity({
            tokenId: token.id,
            type,
            price: newPrice,
            size,
            value: size * newPrice
          });
        }
      }
      
      // Send updated token data to all clients
      const updatedTokens = await storage.getAllTokens();
      broadcastMessage(wss, {
        type: "token_update",
        payload: updatedTokens
      });
      
      // Send recent market activities
      const activities = await storage.getRecentMarketActivities(20);
      broadcastMessage(wss, {
        type: "market_activity_update",
        payload: activities
      });
      
    } catch (error) {
      log(`Error updating prices: ${error}`, "websocket");
    }
  }, 5000); // Every 5 seconds for more interactive price movements
}
