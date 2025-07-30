import { WebSocketServer, WebSocket } from "ws";
import { Server } from "http";
import { storage } from "./storage";
import { insertChatMessageSchema, type ChatMessage } from "@shared/schema";
import { log } from "./vite";
import { fetchAllTokenPrices, fetchRealTokenPrice, generateMarketActivity } from "./pumpfun";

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
            
          case "enhanced_chat_message":
            // Handle enhanced chat messages for the new integrated chat system
            if (data.payload.username && data.payload.message) {
              log(`Enhanced chat message from ${data.payload.username}: ${data.payload.message}`, "websocket");
              
              // Broadcast to all connected clients
              wss.clients.forEach((client) => {
                if (client !== ws && client.readyState === WebSocket.OPEN) {
                  client.send(JSON.stringify({
                    type: "enhanced_chat_message",
                    username: data.payload.username,
                    message: data.payload.message,
                    timestamp: new Date().toISOString()
                  }));
                }
              });
            }
            break;
            
          case "typing":
            // Broadcast typing indicator to all other clients
            if (data.username) {
              wss.clients.forEach((client) => {
                if (client !== ws && client.readyState === WebSocket.OPEN) {
                  client.send(JSON.stringify({
                    type: "typing",
                    username: data.username
                  }));
                }
              });
            }
            break;
            
          case "stop_typing":
            // Broadcast stop typing to all other clients
            if (data.username) {
              wss.clients.forEach((client) => {
                if (client !== ws && client.readyState === WebSocket.OPEN) {
                  client.send(JSON.stringify({
                    type: "stop_typing",
                    username: data.username
                  }));
                }
              });
            }
            break;
            
          case "get_online_users":
            // Send current online users count
            ws.send(JSON.stringify({
              type: "online_count",
              count: wss.clients.size
            }));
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
  // Update with real crypto prices every 10 seconds for accuracy
  setInterval(async () => {
    try {
      // Get all current tokens
      const tokens = await storage.getAllTokens();
      if (tokens.length === 0) return;
      
      // Get all token addresses
      const tokenAddresses = tokens.map(token => token.address);
      
      // Fetch real prices for all tokens in one batch API call
      const realPriceData = await fetchAllTokenPrices(tokenAddresses);
      let activityCreated = false;
      
      // Process price updates for each token
      for (const token of tokens) {
        // Get the real price data from our API call
        const realData = realPriceData.get(token.address);
        
        // If we got real data for this token, update it
        if (realData && realData.price > 0) {
          // Calculate the price change since our last stored price
          const priceChange = realData.price - token.currentPrice;
          
          // Update the token with real market data
          await storage.updateTokenPrice(
            token.id, 
            realData.price, 
            realData.priceChange24h
          );
          
          // Generate market activity for significant price changes
          if (Math.abs(priceChange) > 0) {
            const activity = generateMarketActivity(token.id, realData.price, priceChange);
            
            if (activity) {
              await storage.createMarketActivity({
                tokenId: token.id,
                type: activity.type,
                price: realData.price,
                size: activity.size,
                value: activity.value
              });
              activityCreated = true;
            }
          }
          
          // Log successful updates occasionally
          if (Math.random() < 0.2) {
            log(`Updated ${token.name} price to $${realData.price.toFixed(2)} (${realData.priceChange24h > 0 ? '+' : ''}${realData.priceChange24h.toFixed(2)}%)`, "crypto");
          }
        } else {
          // If we couldn't get real data, try individual fetch as fallback
          try {
            const singleTokenData = await fetchRealTokenPrice(token.address);
            
            if (singleTokenData && singleTokenData.price > 0) {
              const priceChange = singleTokenData.price - token.currentPrice;
              
              // Update with individual token data
              await storage.updateTokenPrice(
                token.id,
                singleTokenData.price,
                singleTokenData.priceChange24h
              );
              
              // Generate activity for significant movement
              const activity = generateMarketActivity(token.id, singleTokenData.price, priceChange);
              
              if (activity) {
                await storage.createMarketActivity({
                  tokenId: token.id,
                  type: activity.type,
                  price: singleTokenData.price,
                  size: activity.size,
                  value: activity.value
                });
                activityCreated = true;
              }
            }
          } catch (singleError) {
            log(`Failed to get price for individual token ${token.name}`, "crypto");
          }
        }
      }
      
      // Get updated tokens and broadcast to all clients
      const updatedTokens = await storage.getAllTokens();
      broadcastMessage(wss, {
        type: "token_update",
        payload: updatedTokens
      });
      
      // Broadcast market activities if any were created
      if (activityCreated) {
        const activities = await storage.getRecentMarketActivities(20);
        broadcastMessage(wss, {
          type: "market_activity_update",
          payload: activities
        });
      }
      
      // Log successful update (occasionally)
      if (Math.random() < 0.1) {
        log(`Successfully updated prices for ${tokens.length} tokens with real market data`, "websocket");
      }
      
    } catch (error) {
      log(`Error updating prices: ${error}`, "websocket");
    }
  }, 30000); // Every 30 seconds to respect API rate limits
}
