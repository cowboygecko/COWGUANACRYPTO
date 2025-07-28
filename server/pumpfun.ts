import axios from 'axios';
import { log } from "./vite";

interface CryptoTokenData {
  price: number;
  priceChange24h: number;
  volume24h: number;
  high24h: number;
  low24h: number;
}

// This mapping connects our custom token addresses to real cryptocurrencies
export const TOKEN_CONFIG: Record<string, { 
  id: string,
  name: string,
  coingeckoId: string
}> = {
  "9SHyEFo7q6Q2mW6sdB1iBKaueA5yDaNDcwUPHg7ppump": {
    id: "dogecoin", 
    name: "Wild Stallion",
    coingeckoId: "dogecoin"
  },
  "7ZrEEhvrR58wDH2Dzu7kMgfdbHFUmzJ29nqQDDeYpump": {
    id: "bitcoin",
    name: "Sheriff's Badge",
    coingeckoId: "bitcoin"
  },
  "38WKXMNi4vufFjdQv26gjQ64CwyRv6sPL9hTPKjnpump": {
    id: "ethereum",
    name: "Cowboy Boots",
    coingeckoId: "ethereum"
  },
  "GTCG25kzoGXwgrPwrPujfLME4fCq3oTD6QkBw3yppump": {
    id: "solana",
    name: "Golden Lasso",
    coingeckoId: "solana"
  },
  "2WxCAis6bi98jkGzCH1RSXAYcwwuaRHFR3pDEkAUpump": {
    id: "ripple",
    name: "Desert Cactus", 
    coingeckoId: "ripple"
  },
  "2QLWSLrmtPr3JH1nyYkmzPR6xTcqz2rviRtsg4qipump": {
    id: "cardano",
    name: "Outlaw's Bounty",
    coingeckoId: "cardano"
  },
  "XRP-LEDGER-TOKEN-ADDRESS-PLACEHOLDER": {
    id: "ripple",
    name: "XRP Ledger Token",
    coingeckoId: "ripple"
  }
};

// API configuration
const COINGECKO_API_URL = "https://api.coingecko.com/api/v3";
const BACKUP_API_URL = "https://api.coincap.io/v2";

// Helper function to get mapped token name
export function getMappedTokenName(address: string): string {
  return TOKEN_CONFIG[address]?.name || "Unknown Token";
}

// Get real market data for a token from CoinGecko API
export async function fetchRealTokenPrice(address: string): Promise<CryptoTokenData | null> {
  const tokenConfig = TOKEN_CONFIG[address];
  if (!tokenConfig) {
    log(`No configuration found for token ${address}`, "crypto");
    return null;
  }

  try {
    // Use simple price endpoint for individual tokens
    const url = `${COINGECKO_API_URL}/simple/price?ids=${tokenConfig.coingeckoId}&vs_currencies=usd&include_24hr_change=true&include_24hr_vol=true`;
    log(`Fetching real price data for ${tokenConfig.name} (${tokenConfig.coingeckoId})`, "crypto");
    
    const response = await axios.get(url);
    
    if (response.status === 200 && response.data) {
      const data = response.data[tokenConfig.coingeckoId];
      
      if (data) {
        return {
          price: data.usd || 0,
          priceChange24h: data.usd_24h_change || 0,
          volume24h: data.usd_24h_vol || 0,
          high24h: data.usd * 1.05, // Estimate high as 5% above current
          low24h: data.usd * 0.95   // Estimate low as 5% below current
        };
      }
    }
    
    return null;
  } catch (error) {
    log(`Error fetching CoinGecko price for ${address}: ${error}`, "crypto");
    
    // Try backup API if CoinGecko fails
    try {
      // Different API format for backup
      const backupUrl = `${BACKUP_API_URL}/assets/${tokenConfig.id}`;
      const backupResponse = await axios.get(backupUrl);
      
      if (backupResponse.status === 200 && backupResponse.data && backupResponse.data.data) {
        const data = backupResponse.data.data;
        
        return {
          price: parseFloat(data.priceUsd) || 0,
          priceChange24h: parseFloat(data.changePercent24Hr) || 0,
          volume24h: parseFloat(data.volumeUsd24Hr) || 0,
          high24h: parseFloat(data.priceUsd) * 1.01, // Estimate if not available
          low24h: parseFloat(data.priceUsd) * 0.99   // Estimate if not available
        };
      }
      
      return null;
    } catch (backupError) {
      log(`Backup API also failed for ${address}: ${backupError}`, "crypto");
      return null;
    }
  }
}

// Generate market activity data for a price change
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
  if (Math.abs(priceChange / price) < 0.001) {
    return null; // Too small a movement for market activity
  }
  
  // Direction based on price movement
  const type = priceChange > 0 ? "LONG" : "SHORT";
  
  // Size scales with token price for realism
  let baseSize: number;
  if (price < 1) baseSize = 100;         // For cheap tokens ($0-$1)
  else if (price < 10) baseSize = 10;    // For tokens $1-$10
  else if (price < 100) baseSize = 2;    // For tokens $10-$100
  else if (price < 1000) baseSize = 0.5; // For tokens $100-$1000
  else baseSize = 0.01;                  // For expensive tokens ($1000+)
  
  // Randomize the size a bit
  const size = baseSize * (0.5 + Math.random());
  
  return {
    type,
    size,
    value: size * price
  };
}

// Fetch all token prices in one batch
export async function fetchAllTokenPrices(addresses: string[]): Promise<Map<string, CryptoTokenData>> {
  const tokenPrices = new Map<string, CryptoTokenData>();
  
  // Get unique CoinGecko IDs to fetch
  const uniqueIds = new Set<string>();
  const idToAddresses = new Map<string, string[]>();
  
  for (const addr of addresses) {
    if (TOKEN_CONFIG[addr]) {
      const id = TOKEN_CONFIG[addr].coingeckoId;
      uniqueIds.add(id);
      if (!idToAddresses.has(id)) {
        idToAddresses.set(id, []);
      }
      idToAddresses.get(id)!.push(addr);
    }
  }
  
  const coingeckoIds = Array.from(uniqueIds).join(',');
  
  try {
    // Use simple price endpoint which is more reliable
    const url = `${COINGECKO_API_URL}/simple/price?ids=${coingeckoIds}&vs_currencies=usd&include_24hr_change=true&include_24hr_vol=true`;
    log(`Fetching batch price data for: ${coingeckoIds}`, "crypto");
    
    const response = await axios.get(url, {
      timeout: 5000,
      headers: {
        'Accept': 'application/json'
      }
    });
    
    if (response.status === 200 && response.data) {
      // Process each coin's data
      for (const [coinId, data] of Object.entries(response.data) as [string, any][]) {
        const addresses = idToAddresses.get(coinId) || [];
        
        for (const address of addresses) {
          tokenPrices.set(address, {
            price: data.usd || 0,
            priceChange24h: data.usd_24h_change || 0,
            volume24h: data.usd_24h_vol || 0,
            high24h: data.usd * 1.05, // Estimate high as 5% above current
            low24h: data.usd * 0.95   // Estimate low as 5% below current
          });
        }
      }
    }
  } catch (error: any) {
    log(`Error fetching batch prices: ${error.message}`, "crypto");
    
    // If batch fails, try alternative approach with timeout
    try {
      const fallbackUrl = `${COINGECKO_API_URL}/coins/markets?vs_currency=usd&ids=${coingeckoIds}&price_change_percentage=24h`;
      const fallbackResponse = await axios.get(fallbackUrl, { timeout: 5000 });
      
      if (fallbackResponse.status === 200 && Array.isArray(fallbackResponse.data)) {
        for (const coinData of fallbackResponse.data) {
          const addresses = idToAddresses.get(coinData.id) || [];
          
          for (const address of addresses) {
            tokenPrices.set(address, {
              price: coinData.current_price || 0,
              priceChange24h: coinData.price_change_percentage_24h || 0,
              volume24h: coinData.total_volume || 0,
              high24h: coinData.high_24h || coinData.current_price * 1.05,
              low24h: coinData.low_24h || coinData.current_price * 0.95
            });
          }
        }
      }
    } catch (fallbackError) {
      log(`Fallback API also failed: ${fallbackError}`, "crypto");
    }
  }
  
  return tokenPrices;
}