import React, { useState, useEffect } from 'react';
import { TrendingUp, TrendingDown, Users, DollarSign, Zap } from 'lucide-react';

interface LiveTrade {
  id: string;
  username: string;
  action: 'LONG' | 'SHORT' | 'CLOSE';
  token: string;
  amount: number;
  price: number;
  profit?: number;
  timestamp: Date;
  avatar: string;
}

const LiveTradingFeed: React.FC = () => {
  const [trades, setTrades] = useState<LiveTrade[]>([]);
  const [activeTraders, setActiveTraders] = useState(0);

  const tokenNames = ['Wild Stallion', 'Sheriff\'s Badge', 'Cowboy Boots', 'Golden Lasso', 'Desert Cactus', 'Outlaw\'s Bounty'];
  const cowboyNames = ['QuickDraw', 'LoneRanger', 'CactusKid', 'SilverBullet', 'WildWest', 'GoldRush', 'Maverick', 'Outlaw', 'Sheriff', 'Desperado'];
  const avatars = ['🤠', '🐴', '🔫', '⭐', '🌵', '💰', '🏇', '👢', '🐎', '🎯'];

  const generateRandomTrade = (): LiveTrade => {
    const actions: LiveTrade['action'][] = ['LONG', 'SHORT', 'CLOSE'];
    const action = actions[Math.floor(Math.random() * actions.length)];
    
    return {
      id: Date.now().toString() + Math.random(),
      username: cowboyNames[Math.floor(Math.random() * cowboyNames.length)] + Math.floor(Math.random() * 1000),
      action,
      token: tokenNames[Math.floor(Math.random() * tokenNames.length)],
      amount: Math.floor(Math.random() * 10000) + 100,
      price: Math.random() * 1000 + 50,
      profit: action === 'CLOSE' ? (Math.random() - 0.5) * 500 : undefined,
      timestamp: new Date(),
      avatar: avatars[Math.floor(Math.random() * avatars.length)]
    };
  };

  useEffect(() => {
    // Generate initial trades
    const initialTrades = Array.from({ length: 5 }, generateRandomTrade);
    setTrades(initialTrades);
    setActiveTraders(Math.floor(Math.random() * 50) + 100);

    // Add new trades every 3-8 seconds
    const interval = setInterval(() => {
      const newTrade = generateRandomTrade();
      setTrades(prev => [newTrade, ...prev.slice(0, 19)]); // Keep only last 20 trades
      
      // Update active traders count
      setActiveTraders(prev => prev + (Math.random() > 0.5 ? 1 : -1));
    }, Math.random() * 5000 + 3000);

    return () => clearInterval(interval);
  }, []);

  const getActionColor = (action: LiveTrade['action']) => {
    switch (action) {
      case 'LONG': return 'text-green-400';
      case 'SHORT': return 'text-red-400';
      case 'CLOSE': return 'text-blue-400';
    }
  };

  const getActionIcon = (action: LiveTrade['action']) => {
    switch (action) {
      case 'LONG': return <TrendingUp className="w-4 h-4" />;
      case 'SHORT': return <TrendingDown className="w-4 h-4" />;
      case 'CLOSE': return <DollarSign className="w-4 h-4" />;
    }
  };

  return (
    <div className="bg-[#111111] rounded-xl p-6 border border-[#222222]">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-bold flex items-center">
          <Zap className="w-5 h-5 mr-2 text-[#00ffa3] animate-pulse" />
          Live Trading Feed
        </h3>
        <div className="flex items-center text-sm text-gray-400">
          <Users className="w-4 h-4 mr-1" />
          {activeTraders} active
        </div>
      </div>

      <div className="space-y-3 max-h-96 overflow-y-auto">
        {trades.map((trade) => (
          <div 
            key={trade.id} 
            className="flex items-center justify-between p-3 bg-[#0a0a0a] rounded-lg border border-[#333333] hover:border-[#00ffa3]/30 transition-all duration-300 animate-in slide-in-from-right"
          >
            <div className="flex items-center space-x-3">
              <span className="text-lg">{trade.avatar}</span>
              <div>
                <div className="flex items-center space-x-2">
                  <span className="font-bold text-sm">{trade.username}</span>
                  <div className={`flex items-center space-x-1 ${getActionColor(trade.action)}`}>
                    {getActionIcon(trade.action)}
                    <span className="text-xs font-bold">{trade.action}</span>
                  </div>
                </div>
                <div className="text-xs text-gray-400">
                  <span className="font-semibold">{trade.token}</span> • ${trade.amount.toLocaleString()}
                </div>
              </div>
            </div>
            
            <div className="text-right">
              <div className="text-sm font-bold">
                ${trade.price.toFixed(2)}
              </div>
              {trade.profit !== undefined && (
                <div className={`text-xs ${trade.profit >= 0 ? 'text-green-400' : 'text-red-400'}`}>
                  {trade.profit >= 0 ? '+' : ''}${trade.profit.toFixed(2)}
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

      <div className="mt-4 p-3 bg-gradient-to-r from-[#00ffa3]/10 to-blue-500/10 rounded-lg border border-[#00ffa3]/20">
        <div className="text-center">
          <div className="text-sm font-bold text-[#00ffa3]">
            Join the action! Start trading now
          </div>
          <div className="text-xs text-gray-400 mt-1">
            Over $2.3M traded in the last 24 hours
          </div>
        </div>
      </div>
    </div>
  );
};

export default LiveTradingFeed;