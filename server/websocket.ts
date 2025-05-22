import { WebSocketServer, WebSocket } from "ws";
import { Server } from "http";
import { storage } from "./storage";
import { insertChatMessageSchema, type ChatMessage } from "@shared/schema";
import { log } from "./vite";
import { fetchAllTokenPrices, fetchTokenPriceFromPumpFun } from "./pumpfun";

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
  // Update prices with actual data from Pump Fun every 10 seconds
  setInterval(async () => {
    try {
      const tokens = await storage.getAllTokens();
      
      // Create array of token addresses
      const tokenAddresses = tokens.map(token => token.address);
      
      // Fetch all token prices from Pump Fun
      const tokenPrices = await fetchAllTokenPrices(tokenAddresses);
      
      // Significant price change threshold (1%)
      const significantChangePct = 0.01;
      
      for (const token of tokens) {
        // Get real price data for this token
        const priceData = tokenPrices.get(token.address);
        
        if (priceData) {
          // Calculate the price change from our current stored price
          const priceChange = priceData.price - token.currentPrice;
          const changePct = Math.abs(priceChange / token.currentPrice);
          
          // Update token price in storage with real data
          await storage.updateTokenPrice(
            token.id, 
            priceData.price, 
            priceData.priceChange24h
          );
          
          // Create a market activity for significant price changes
          if (changePct > significantChangePct) {
            const type = priceChange > 0 ? "LONG" : "SHORT";
            // Random size between 0.5 and 5.5 SOL for the activity
            const size = Math.random() * 5 + 0.5;
            
            await storage.createMarketActivity({
              tokenId: token.id,
              type,
              price: priceData.price,
              size,
              value: size * priceData.price
            });
          }
        } else {
          // If we couldn't get real data, perform a small random movement
          // as a fallback to keep the platform interactive
          log(`No real price data for ${token.address}, using fallback`, "websocket");
          
          // Small random price movement between -1% and +1%
          const priceChange = token.currentPrice * (Math.random() * 0.02 - 0.01);
          const newPrice = token.currentPrice + priceChange;
          
          // Update 24h change
          const newChange = token.priceChange24h + (priceChange / token.currentPrice * 100) * 0.1;
          
          // Update token price in storage
          await storage.updateTokenPrice(token.id, newPrice, newChange);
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
  }, 10000); // Every 10 seconds to avoid rate limiting
}
