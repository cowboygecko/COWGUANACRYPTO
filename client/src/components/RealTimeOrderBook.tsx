import React, { useState, useEffect } from 'react';
import { ArrowUp, ArrowDown, DollarSign } from 'lucide-react';

interface OrderBookEntry {
  price: number;
  size: number;
  total: number;
  side: 'buy' | 'sell';
}

const RealTimeOrderBook: React.FC = () => {
  const [buyOrders, setBuyOrders] = useState<OrderBookEntry[]>([]);
  const [sellOrders, setSellOrders] = useState<OrderBookEntry[]>([]);
  const [spread, setSpread] = useState(0);
  const [lastTrade, setLastTrade] = useState({ price: 0, size: 0, side: 'buy' as 'buy' | 'sell' });

  useEffect(() => {
    const generateOrderBook = () => {
      const basePrice = 1000 + Math.random() * 500;
      
      const buys: OrderBookEntry[] = [];
      const sells: OrderBookEntry[] = [];
      
      let total = 0;
      for (let i = 0; i < 10; i++) {
        const size = Math.random() * 50 + 10;
        total += size;
        buys.push({
          price: basePrice - (i + 1) * (Math.random() * 5 + 1),
          size,
          total,
          side: 'buy'
        });
      }
      
      total = 0;
      for (let i = 0; i < 10; i++) {
        const size = Math.random() * 50 + 10;
        total += size;
        sells.push({
          price: basePrice + (i + 1) * (Math.random() * 5 + 1),
          size,
          total,
          side: 'sell'
        });
      }
      
      setBuyOrders(buys);
      setSellOrders(sells.reverse());
      setSpread(sells[0]?.price - buys[0]?.price || 0);
      
      // Generate random trade
      if (Math.random() > 0.7) {
        setLastTrade({
          price: basePrice + (Math.random() - 0.5) * 10,
          size: Math.random() * 20 + 5,
          side: Math.random() > 0.5 ? 'buy' : 'sell'
        });
      }
    };

    generateOrderBook();
    const interval = setInterval(generateOrderBook, 1500);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="bg-[#111111] rounded-xl p-6 border border-[#222222]">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-bold text-[#00ffa3] flex items-center">
          <DollarSign className="w-5 h-5 mr-2 animate-pulse" />
          Order Book
        </h3>
        <div className="text-xs text-gray-400">
          Spread: ${spread.toFixed(2)}
        </div>
      </div>

      <div className="grid grid-cols-3 gap-4 text-xs font-bold text-gray-400 mb-2">
        <div>Price</div>
        <div>Size</div>
        <div>Total</div>
      </div>

      {/* Sell Orders */}
      <div className="space-y-1 mb-4">
        {sellOrders.slice(0, 8).map((order, index) => (
          <div 
            key={`sell-${index}`} 
            className="grid grid-cols-3 gap-4 text-xs py-1 px-2 bg-red-500/10 hover:bg-red-500/20 transition-colors"
          >
            <div className="text-red-400 font-mono">${order.price.toFixed(2)}</div>
            <div className="text-gray-300">{order.size.toFixed(1)}</div>
            <div className="text-gray-400">{order.total.toFixed(1)}</div>
          </div>
        ))}
      </div>

      {/* Last Trade */}
      <div className={`text-center py-2 px-4 rounded-lg mb-4 ${
        lastTrade.side === 'buy' ? 'bg-green-500/20 text-green-400' : 'bg-red-500/20 text-red-400'
      }`}>
        <div className="flex items-center justify-center space-x-2">
          {lastTrade.side === 'buy' ? 
            <ArrowUp className="w-4 h-4" /> : 
            <ArrowDown className="w-4 h-4" />
          }
          <span className="font-mono font-bold">
            ${lastTrade.price.toFixed(2)}
          </span>
          <span className="text-xs">
            ({lastTrade.size.toFixed(1)})
          </span>
        </div>
      </div>

      {/* Buy Orders */}
      <div className="space-y-1">
        {buyOrders.slice(0, 8).map((order, index) => (
          <div 
            key={`buy-${index}`} 
            className="grid grid-cols-3 gap-4 text-xs py-1 px-2 bg-green-500/10 hover:bg-green-500/20 transition-colors"
          >
            <div className="text-green-400 font-mono">${order.price.toFixed(2)}</div>
            <div className="text-gray-300">{order.size.toFixed(1)}</div>
            <div className="text-gray-400">{order.total.toFixed(1)}</div>
          </div>
        ))}
      </div>

      <div className="mt-4 pt-4 border-t border-[#333333]">
        <div className="flex justify-between text-xs text-gray-400">
          <span>Market Depth</span>
          <span className="text-[#00ffa3]">Deep Liquidity</span>
        </div>
      </div>
    </div>
  );
};

export default RealTimeOrderBook;