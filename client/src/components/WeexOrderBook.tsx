import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';

interface OrderBookEntry {
  price: number;
  size: number;
  total: number;
}

interface WeexOrderBookProps {
  symbol?: string;
}

const WeexOrderBook: React.FC<WeexOrderBookProps> = ({ symbol = 'SOL/USDT' }) => {
  const [spread, setSpread] = useState(0.05);
  const [lastPrice, setLastPrice] = useState(198.92);

  // Mock order book data - in real implementation this would come from WebSocket
  const generateMockData = (basePrice: number, isBids: boolean): OrderBookEntry[] => {
    const orders: OrderBookEntry[] = [];
    let runningTotal = 0;
    
    for (let i = 0; i < 15; i++) {
      const priceOffset = (i + 1) * (isBids ? -0.01 : 0.01);
      const price = basePrice + priceOffset;
      const size = Math.random() * 50 + 10;
      runningTotal += size;
      
      orders.push({
        price: parseFloat(price.toFixed(2)),
        size: parseFloat(size.toFixed(2)),
        total: parseFloat(runningTotal.toFixed(2))
      });
    }
    
    return orders;
  };

  const [bids, setBids] = useState<OrderBookEntry[]>(() => generateMockData(lastPrice, true));
  const [asks, setAsks] = useState<OrderBookEntry[]>(() => generateMockData(lastPrice, false));

  useEffect(() => {
    const interval = setInterval(() => {
      // Update prices slightly to simulate real market movement
      const newPrice = lastPrice + (Math.random() - 0.5) * 0.2;
      setLastPrice(newPrice);
      setBids(generateMockData(newPrice, true));
      setAsks(generateMockData(newPrice, false));
      setSpread(Math.abs(asks[0]?.price - bids[0]?.price) || 0.05);
    }, 2000);

    return () => clearInterval(interval);
  }, [lastPrice, asks, bids]);

  const maxTotal = Math.max(
    Math.max(...bids.map(b => b.total)),
    Math.max(...asks.map(a => a.total))
  );

  return (
    <Card className="bg-card border border-border">
      <CardHeader className="p-3 pb-2">
        <div className="flex items-center justify-between">
          <CardTitle className="text-base">Order Book</CardTitle>
          <div className="flex items-center space-x-2">
            <Badge variant="outline" className="text-xs">
              {symbol}
            </Badge>
            <Badge variant="secondary" className="text-xs">
              Spread: ${spread.toFixed(2)}
            </Badge>
          </div>
        </div>
      </CardHeader>
      
      <CardContent className="p-0">
        {/* Header */}
        <div className="grid grid-cols-3 px-3 py-2 text-xs text-muted-foreground border-b border-border">
          <div>Price (USDT)</div>
          <div className="text-right">Size (SOL)</div>
          <div className="text-right">Total</div>
        </div>

        {/* Asks (Sell Orders) */}
        <div className="max-h-48 overflow-y-auto">
          {asks.reverse().map((ask, index) => (
            <div 
              key={`ask-${index}`}
              className="relative grid grid-cols-3 px-3 py-1 text-xs hover:bg-muted/30 cursor-pointer group"
            >
              <div
                className="absolute inset-0 bg-red-500/10"
                style={{ width: `${(ask.total / maxTotal) * 100}%` }}
              />
              <div className="relative text-red-400 font-mono">
                {ask.price.toFixed(2)}
              </div>
              <div className="relative text-right font-mono">
                {ask.size.toFixed(2)}
              </div>
              <div className="relative text-right font-mono text-muted-foreground">
                {ask.total.toFixed(2)}
              </div>
            </div>
          ))}
        </div>

        {/* Spread Indicator */}
        <div className="px-3 py-2 bg-muted/20 border-y border-border">
          <div className="text-center">
            <div className="text-lg font-bold text-[#00ffa3]">
              ${lastPrice.toFixed(2)}
            </div>
            <div className="text-xs text-muted-foreground">
              Spread: ${spread.toFixed(2)} ({((spread / lastPrice) * 100).toFixed(3)}%)
            </div>
          </div>
        </div>

        {/* Bids (Buy Orders) */}
        <div className="max-h-48 overflow-y-auto">
          {bids.map((bid, index) => (
            <div 
              key={`bid-${index}`}
              className="relative grid grid-cols-3 px-3 py-1 text-xs hover:bg-muted/30 cursor-pointer group"
            >
              <div
                className="absolute inset-0 bg-green-500/10"
                style={{ width: `${(bid.total / maxTotal) * 100}%` }}
              />
              <div className="relative text-[#00ffa3] font-mono">
                {bid.price.toFixed(2)}
              </div>
              <div className="relative text-right font-mono">
                {bid.size.toFixed(2)}
              </div>
              <div className="relative text-right font-mono text-muted-foreground">
                {bid.total.toFixed(2)}
              </div>
            </div>
          ))}
        </div>

        {/* Market Summary */}
        <div className="p-3 bg-muted/10 border-t border-border">
          <div className="grid grid-cols-2 gap-4 text-xs">
            <div>
              <div className="text-muted-foreground">Bid Volume:</div>
              <div className="font-bold text-[#00ffa3]">
                {bids.reduce((sum, bid) => sum + bid.size, 0).toFixed(2)} SOL
              </div>
            </div>
            <div>
              <div className="text-muted-foreground">Ask Volume:</div>
              <div className="font-bold text-red-400">
                {asks.reduce((sum, ask) => sum + ask.size, 0).toFixed(2)} SOL
              </div>
            </div>
          </div>
          
          <div className="mt-2">
            <div className="flex justify-between text-xs text-muted-foreground mb-1">
              <span>Market Depth</span>
              <span>
                {(bids.reduce((sum, bid) => sum + bid.size, 0) / 
                  (bids.reduce((sum, bid) => sum + bid.size, 0) + asks.reduce((sum, ask) => sum + ask.size, 0)) * 100).toFixed(1)}% Bids
              </span>
            </div>
            <Progress 
              value={bids.reduce((sum, bid) => sum + bid.size, 0) / 
                     (bids.reduce((sum, bid) => sum + bid.size, 0) + asks.reduce((sum, ask) => sum + ask.size, 0)) * 100} 
              className="h-2"
            />
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default WeexOrderBook;