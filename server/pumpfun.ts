import axios from 'axios';
import { log } from "./vite";

interface CryptoTokenData {
  price: number;
  priceChange24h: number;
  volume24h: number;
  high24h: number;
  low24h: number;
}

// This mapping connects our custom cowboy-themed token addresses to actual popular tokens
// We have to do this to get real price movements since our custom tokens don't exist on exchanges
const TOKEN_MAPPING: Record<string, { id: string, name: string }> = {
  "9SHyEFo7q6Q2mW6sdB1iBKaueA5yDaNDcwUPHg7ppump": { id: "dogecoin", name: "Wild Stallion" },
  "7ZrEEhvrR58wDH2Dzu7kMgfdbHFUmzJ29nqQDDeYpump": { id: "bitcoin", name: "Sheriff's Badge" },
  "38WKXMNi4vufFjdQv26gjQ64CwyRv6sPL9hTPKjnpump": { id: "ethereum", name: "Cowboy Boots" },
  "GTCG25kzoGXwgrPwrPujfLME4fCq3oTD6QkBw3yppump": { id: "solana", name: "Golden Lasso" },
  "2WxCAis6bi98jkGzCH1RSXAYcwwuaRHFR3pDEkAUpump": { id: "cardano", name: "Desert Cactus" },
  "2QLWSLrmtPr3JH1nyYkmzPR6xTcqz2rviRtsg4qipump": { id: "ripple", name: "Outlaw's Bounty" }
};

// We'll fetch from CoinGecko for reliable crypto data
const API_BASE_URL = "https://api.coingecko.com/api/v3";

// Function to fetch detailed price information for a single token
export async function fetchRealTokenPrice(address: string): Promise<CryptoTokenData | null> {
  try {
    // Map our custom token address to a real crypto token ID
    const mappedToken = TOKEN_MAPPING[address];
    
    if (!mappedToken) {
      log(`No mapping found for token ${address}`, "pumpfun");
      return null;
    }
    
    // Use CoinGecko to get real price data
    const url = `${API_BASE_URL}/coins/${mappedToken.id}?localization=false&tickers=false&community_data=false&developer_data=false`;
    
    log(`Fetching price data for ${mappedToken.name} (${mappedToken.id})`, "pumpfun");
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
    log(`Error fetching price for token ${address}: ${error}`, "pumpfun");
    return null;
  }
}

// Helper function to get mapped token name
export function getMappedTokenName(address: string): string {
  return TOKEN_MAPPING[address]?.name || "Unknown Token";
}

// Function to fetch prices for all our tokens at once (more efficient)
export async function fetchAllTokenPrices(addresses: string[]): Promise<Map<string, CryptoTokenData>> {
  const tokenPrices = new Map<string, CryptoTokenData>();
  
  // Get list of CoinGecko IDs to fetch
  const tokenIds = addresses
    .filter(addr => TOKEN_MAPPING[addr])
    .map(addr => TOKEN_MAPPING[addr].id)
    .join(',');
  
  try {
    // Use CoinGecko's markets endpoint to get basic data for multiple coins in one request
    const url = `${API_BASE_URL}/coins/markets?vs_currency=usd&ids=${tokenIds}&price_change_percentage=24h`;
    
    log(`Fetching prices for multiple tokens: ${tokenIds}`, "pumpfun");
    const response = await axios.get(url);
    
    if (response.status === 200 && Array.isArray(response.data)) {
      // Process each token in the response
      for (const tokenData of response.data) {
        // Find our custom address that maps to this token
        const ourAddress = Object.keys(TOKEN_MAPPING).find(
          addr => TOKEN_MAPPING[addr].id === tokenData.id
        );
        
        if (ourAddress) {
          tokenPrices.set(ourAddress, {
            price: tokenData.current_price || 0,
            priceChange24h: tokenData.price_change_percentage_24h || 0,
            volume24h: tokenData.total_volume || 0,
            high24h: tokenData.high_24h || 0,
            low24h: tokenData.low_24h || 0
          });
        }
      }
    }
  } catch (error) {
    log(`Error fetching multiple token prices: ${error}`, "pumpfun");
    
    // Fallback: fetch tokens one by one if batch request fails
    for (const address of addresses) {
      const priceData = await fetchRealTokenPrice(address);
      if (priceData) {
        tokenPrices.set(address, priceData);
      }
    }
  }
  
  return tokenPrices;
}