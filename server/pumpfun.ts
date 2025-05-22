import axios from 'axios';
import { log } from "./vite";

interface PumpFunTokenData {
  price: number;
  priceChange24h: number;
  volume24h: number;
  high24h: number;
  low24h: number;
}

export async function fetchTokenPriceFromPumpFun(address: string): Promise<PumpFunTokenData | null> {
  try {
    // The URL for Pump Fun's API endpoint for token data
    const url = `https://api.pump.fun/token/${address}`;
    
    const response = await axios.get(url);
    
    if (response.status === 200 && response.data) {
      const tokenData = response.data;
      
      return {
        price: tokenData.price || 0,
        priceChange24h: tokenData.price_change_24h || 0,
        volume24h: tokenData.volume_24h || 0,
        high24h: tokenData.high_24h || 0,
        low24h: tokenData.low_24h || 0
      };
    }
    
    return null;
  } catch (error) {
    log(`Error fetching price for token ${address}: ${error}`, "pumpfun");
    return null;
  }
}

export async function fetchAllTokenPrices(addresses: string[]): Promise<Map<string, PumpFunTokenData>> {
  const tokenPrices = new Map<string, PumpFunTokenData>();
  
  for (const address of addresses) {
    const priceData = await fetchTokenPriceFromPumpFun(address);
    if (priceData) {
      tokenPrices.set(address, priceData);
    }
  }
  
  return tokenPrices;
}