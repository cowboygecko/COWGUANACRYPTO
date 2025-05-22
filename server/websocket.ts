import { WebSocketServer, WebSocket } from "ws";
import { Server } from "http";
import { storage } from "./storage";
import { insertChatMessageSchema, type ChatMessage } from "@shared/schema";
import { log } from "./vite";
import { simulateRealPriceMovement, generateMarketActivity } from "./pumpfun";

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
  // Update prices with realistic movements every 2 seconds for more exciting trading
  setInterval(async () => {
    try {
      // Get all current tokens
      const tokens = await storage.getAllTokens();
      let activityCreated = false;
      
      // Process each token independently for price updates
      for (const token of tokens) {
        // Use our advanced price simulation for realistic movements
        const { newPrice, newPriceChange } = simulateRealPriceMovement(
          token.address,
          token.currentPrice,
          token.priceChange24h
        );
        
        // Calculate actual price change amount for activity generation
        const priceChange = newPrice - token.currentPrice;
        
        // Update token price in storage - this makes it persistent
        await storage.updateTokenPrice(token.id, newPrice, newPriceChange);
        
        // Generate market activity based on the price movement
        const activity = generateMarketActivity(token.id, newPrice, priceChange);
        
        // Only create activities for significant price movements to avoid spam
        if (activity) {
          await storage.createMarketActivity({
            tokenId: token.id,
            type: activity.type,
            price: newPrice,
            size: activity.size,
            value: activity.value
          });
          activityCreated = true;
        }
      }
      
      // Only fetch updated tokens once after all updates are processed
      const updatedTokens = await storage.getAllTokens();
      
      // Always broadcast token updates so users see live prices
      broadcastMessage(wss, {
        type: "token_update",
        payload: updatedTokens
      });
      
      // Only fetch and broadcast activities if something changed
      // This reduces unnecessary database queries
      if (activityCreated) {
        const activities = await storage.getRecentMarketActivities(20);
        broadcastMessage(wss, {
          type: "market_activity_update",
          payload: activities
        });
      }
      
      // Log successful price update (once every 10 updates to reduce spam)
      if (Math.random() < 0.1) {
        log(`Successfully updated prices for ${tokens.length} tokens`, "websocket");
      }
      
    } catch (error) {
      log(`Error updating prices: ${error}`, "websocket");
    }
  }, 2000); // Every 2 seconds for more dynamic and exciting trading experience
}
