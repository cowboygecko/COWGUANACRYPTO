// Simulated order book for demo purposes
export interface OrderBookEntry {
  price: number;
  size: number;
  total: number;
}

export interface OrderBook {
  bids: OrderBookEntry[];
  asks: OrderBookEntry[];
  spread: number;
  midPrice: number;
}

export class OrderBookGenerator {
  // Generate realistic order book data
  generateOrderBook(currentPrice: number, baseSpread = 0.0002): OrderBook {
    const bids: OrderBookEntry[] = [];
    const asks: OrderBookEntry[] = [];
    
    // Generate bid orders (buy orders below current price)
    let cumulativeSize = 0;
    for (let i = 0; i < 20; i++) {
      const priceOffset = (i + 1) * currentPrice * 0.0001; // 0.01% steps
      const price = currentPrice - priceOffset;
      const size = this.generateOrderSize(i);
      cumulativeSize += size;
      
      bids.push({
        price: parseFloat(price.toFixed(2)),
        size: parseFloat(size.toFixed(4)),
        total: parseFloat(cumulativeSize.toFixed(4))
      });
    }
    
    // Generate ask orders (sell orders above current price)
    cumulativeSize = 0;
    for (let i = 0; i < 20; i++) {
      const priceOffset = (i + 1) * currentPrice * 0.0001; // 0.01% steps
      const price = currentPrice + priceOffset;
      const size = this.generateOrderSize(i);
      cumulativeSize += size;
      
      asks.push({
        price: parseFloat(price.toFixed(2)),
        size: parseFloat(size.toFixed(4)),
        total: parseFloat(cumulativeSize.toFixed(4))
      });
    }
    
    const spread = asks[0].price - bids[0].price;
    const midPrice = (asks[0].price + bids[0].price) / 2;
    
    return {
      bids,
      asks,
      spread: parseFloat(spread.toFixed(2)),
      midPrice: parseFloat(midPrice.toFixed(2))
    };
  }
  
  // Generate realistic order sizes with some randomness
  private generateOrderSize(level: number): number {
    // Larger orders closer to the current price
    const baseSizeMultiplier = 1 / (level + 1);
    const randomFactor = 0.5 + Math.random(); // 0.5 to 1.5
    const size = baseSizeMultiplier * randomFactor * 10; // Base size of 10
    
    return size;
  }
  
  // Generate recent trades
  generateRecentTrades(currentPrice: number, count = 50) {
    const trades = [];
    const now = Date.now();
    
    for (let i = 0; i < count; i++) {
      const timeDelta = i * 1000 * (5 + Math.random() * 10); // 5-15 seconds apart
      const priceVariation = (Math.random() - 0.5) * currentPrice * 0.001; // 0.1% variation
      const price = currentPrice + priceVariation;
      const size = 0.1 + Math.random() * 5; // 0.1 to 5.1
      const side = Math.random() > 0.5 ? 'BUY' : 'SELL';
      
      trades.push({
        id: `trade-${i}`,
        price: parseFloat(price.toFixed(2)),
        size: parseFloat(size.toFixed(4)),
        side,
        timestamp: new Date(now - timeDelta),
        value: parseFloat((price * size).toFixed(2))
      });
    }
    
    return trades;
  }
}

export const orderBookGenerator = new OrderBookGenerator();