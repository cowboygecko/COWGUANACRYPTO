import axios from 'axios';
import { log } from "./vite";

interface CryptoTokenData {
  price: number;
  priceChange24h: number;
  volume24h: number;
  high24h: number;
  low24h: number;
}

// This object defines realistic price simulation parameters for our cowboy-themed tokens
export const TOKEN_CONFIG: Record<string, { 
  id: string,
  name: string,
  basePrice: number,
  volatility: number,
  direction: number,
  volume: number 
}> = {
  "9SHyEFo7q6Q2mW6sdB1iBKaueA5yDaNDcwUPHg7ppump": {
    id: "dogecoin", 
    name: "Wild Stallion",
    basePrice: 0.073,
    volatility: 0.025,  // Higher volatility for meme coins
    direction: 0.3,     // Slight upward bias
    volume: 376.5
  },
  "7ZrEEhvrR58wDH2Dzu7kMgfdbHFUmzJ29nqQDDeYpump": {
    id: "bitcoin",
    name: "Sheriff's Badge",
    basePrice: 26950.00,
    volatility: 0.008,  // Lower volatility for BTC
    direction: 0.1,     // Slight upward bias
    volume: 12560.8
  },
  "38WKXMNi4vufFjdQv26gjQ64CwyRv6sPL9hTPKjnpump": {
    id: "ethereum",
    name: "Cowboy Boots",
    basePrice: 1893.45,
    volatility: 0.012,  // Medium volatility
    direction: 0.2,     // Moderate upward bias
    volume: 6789.3
  },
  "GTCG25kzoGXwgrPwrPujfLME4fCq3oTD6QkBw3yppump": {
    id: "solana",
    name: "Golden Lasso",
    basePrice: 125.76,
    volatility: 0.03,   // Higher volatility
    direction: 0.4,     // Stronger upward bias
    volume: 1976.4
  },
  "2WxCAis6bi98jkGzCH1RSXAYcwwuaRHFR3pDEkAUpump": {
    id: "cardano",
    name: "Desert Cactus",
    basePrice: 0.42,
    volatility: 0.018,  // Medium volatility
    direction: -0.1,    // Slight downward bias
    volume: 345.9
  },
  "2QLWSLrmtPr3JH1nyYkmzPR6xTcqz2rviRtsg4qipump": {
    id: "ripple",
    name: "Outlaw's Bounty",
    basePrice: 0.51,
    volatility: 0.02,   // Medium-high volatility
    direction: 0.2,     // Moderate upward bias
    volume: 879.2
  }
};

// Helper function to get mapped token name
export function getMappedTokenName(address: string): string {
  return TOKEN_CONFIG[address]?.name || "Unknown Token";
}

// Simulate real price movements based on our configuration
export function simulateRealPriceMovement(address: string, currentPrice: number, priceChange24h: number): {
  newPrice: number,
  newPriceChange: number
} {
  const config = TOKEN_CONFIG[address];
  
  if (!config) {
    return {
      newPrice: currentPrice,
      newPriceChange: priceChange24h
    };
  }
  
  // Generate a price movement that's biased in the token's trending direction
  // Random factor between -1 and 1, biased by the direction factor
  const randomDirection = Math.random() * 2 - 1 + config.direction;
  const priceMove = randomDirection * config.volatility;
  
  // Calculate the new price and ensure it doesn't go negative
  const priceChange = currentPrice * priceMove;
  const newPrice = Math.max(currentPrice + priceChange, 0.00001);
  
  // Update 24h change (gradually shifts)
  const changeImpact = priceMove * 100 * 0.2; // 20% impact on 24h change per update
  const newPriceChange = priceChange24h * 0.98 + changeImpact; // Decay old + add new
  
  return {
    newPrice,
    newPriceChange
  };
}

// Generate market activity data for a price movement
export function generateMarketActivity(
  tokenId: number,
  price: number,
  priceChange: number
): { 
  type: string, 
  size: number,
  value: number
} | null {
  // Only generate activity on significant price movements
  // This creates a more realistic feed without spam
  if (Math.abs(priceChange / price) < 0.005) {
    return null; // Too small a movement for market activity
  }
  
  // Direction based on price movement
  const type = priceChange > 0 ? "LONG" : "SHORT";
  
  // Size scales with token price - higher priced tokens have proportionally sized trades
  let baseSize: number;
  if (price < 1) baseSize = 100;           // For cheap tokens ($0-$1)
  else if (price < 10) baseSize = 10;      // For tokens $1-$10
  else if (price < 100) baseSize = 2;      // For tokens $10-$100
  else if (price < 1000) baseSize = 0.5;   // For tokens $100-$1000
  else baseSize = 0.01;                    // For expensive tokens ($1000+)
  
  // Randomize the size a bit
  const size = baseSize * (0.5 + Math.random());
  
  return {
    type,
    size,
    value: size * price
  };
}

// This function is maintained for compatibility but now uses simulation
export async function fetchAllTokenPrices(addresses: string[]): Promise<Map<string, CryptoTokenData>> {
  // This is a stub for compatibility - our simulation happens in the websocket now
  return new Map();
}