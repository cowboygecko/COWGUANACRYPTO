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
    id: "cardano",
    name: "Desert Cactus",
    coingeckoId: "cardano"
  },
  "2QLWSLrmtPr3JH1nyYkmzPR6xTcqz2rviRtsg4qipump": {
    id: "ripple",
    name: "Outlaw's Bounty",
    coingeckoId: "ripple"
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
    // Try CoinGecko first
    const url = `${COINGECKO_API_URL}/coins/${tokenConfig.coingeckoId}?localization=false&tickers=false&community_data=false&developer_data=false&sparkline=false`;
    log(`Fetching real price data for ${tokenConfig.name} (${tokenConfig.coingeckoId})`, "crypto");
    
    const response = await axios.get(url);
    
    if (response.status === 200 && response.data && response.data.market_data) {
      const marketData = response.data.market_data;
      
      return {
        price: marketData.current_price?.usd || 0,
        priceChange24h: marketData.price_change_percentage_24h || 0,
        volume24h: marketData.total_volume?.usd || 0,
        high24h: marketData.high_24h?.usd || 0,
        low24h: marketData.low_24h?.usd || 0
      };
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
  const coingeckoIds = addresses
    .filter(addr => TOKEN_CONFIG[addr])
    .map(addr => TOKEN_CONFIG[addr].coingeckoId)
    .join(',');
  
  try {
    // Fetch all tokens in one API call
    const url = `${COINGECKO_API_URL}/coins/markets?vs_currency=usd&ids=${coingeckoIds}&price_change_percentage=24h`;
    log(`Fetching batch price data for: ${coingeckoIds}`, "crypto");
    
    const response = await axios.get(url);
    
    if (response.status === 200 && Array.isArray(response.data)) {
      // Map each response item to our address space
      for (const coinData of response.data) {
        // Find the token address for this coin
        const tokenAddress = Object.keys(TOKEN_CONFIG).find(
          addr => TOKEN_CONFIG[addr].coingeckoId === coinData.id
        );
        
        if (tokenAddress) {
          tokenPrices.set(tokenAddress, {
            price: coinData.current_price || 0,
            priceChange24h: coinData.price_change_percentage_24h || 0,
            volume24h: coinData.total_volume || 0,
            high24h: coinData.high_24h || 0,
            low24h: coinData.low_24h || 0
          });
        }
      }
    }
  } catch (error) {
    log(`Error fetching batch prices: ${error}`, "crypto");
    
    // If batch fails, try fetching tokens individually as fallback
    for (const address of addresses) {
      try {
        const priceData = await fetchRealTokenPrice(address);
        if (priceData) {
          tokenPrices.set(address, priceData);
        }
      } catch (err) {
        log(`Failed to fetch individual price for ${address}`, "crypto");
      }
    }
  }
  
  return tokenPrices;
}