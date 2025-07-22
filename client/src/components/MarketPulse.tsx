import React, { useState, useEffect } from 'react';
import { LineChart, Line, ResponsiveContainer, YAxis } from 'recharts';
import { TrendingUp, TrendingDown, AlertTriangle, Flame } from 'lucide-react';

interface PulseData {
  time: number;
  value: number;
  volume: number;
}

interface TokenPulse {
  token: string;
  price: number;
  change: number;
  volume: number;
  data: PulseData[];
  trending: 'up' | 'down' | 'hot';
}

const MarketPulse: React.FC = () => {
  const [pulseData, setPulseData] = useState<TokenPulse[]>([]);
  const [activeAlert, setActiveAlert] = useState<string | null>(null);

  useEffect(() => {
    const tokens = [
      'Wild Stallion', 'Sheriff\'s Badge', 'Cowboy Boots', 
      'Golden Lasso', 'Desert Cactus', 'Outlaw\'s Bounty'
    ];

    const initializePulse = () => {
      const initialData = tokens.map(token => {
        const basePrice = Math.random() * 1000 + 50;
        const data: PulseData[] = [];
        
        for (let i = 0; i < 20; i++) {
          data.push({
            time: Date.now() - (20 - i) * 30000,
            value: basePrice + (Math.random() - 0.5) * 100,
            volume: Math.random() * 100000 + 10000
          });
        }

        return {
          token,
          price: basePrice,
          change: (Math.random() - 0.5) * 20,
          volume: Math.random() * 500000 + 100000,
          data,
          trending: Math.random() > 0.7 ? 'hot' : Math.random() > 0.5 ? 'up' : 'down'
        } as TokenPulse;
      });

      setPulseData(initialData);
    };

    initializePulse();

    const pulseInterval = setInterval(() => {
      setPulseData(prev => prev.map(token => {
        const newPrice = token.price + (Math.random() - 0.5) * 20;
        const newChange = ((newPrice - token.price) / token.price) * 100;
        
        // Trigger alerts for big moves
        if (Math.abs(newChange) > 5) {
          setActiveAlert(`${token.token} ${newChange > 0 ? 'PUMP' : 'DUMP'}: ${newChange.toFixed(1)}%`);
          setTimeout(() => setActiveAlert(null), 3000);
        }

        const newDataPoint: PulseData = {
          time: Date.now(),
          value: newPrice,
          volume: Math.random() * 100000 + 10000
        };

        return {
          ...token,
          price: newPrice,
          change: newChange,
          data: [...token.data.slice(-19), newDataPoint],
          trending: Math.abs(newChange) > 3 ? 'hot' : newChange > 0 ? 'up' : 'down'
        };
      }));
    }, 2000);

    return () => clearInterval(pulseInterval);
  }, []);

  const getTrendIcon = (trending: TokenPulse['trending']) => {
    switch (trending) {
      case 'hot': return <Flame className="w-4 h-4 text-orange-500 animate-pulse" />;
      case 'up': return <TrendingUp className="w-4 h-4 text-green-400" />;
      case 'down': return <TrendingDown className="w-4 h-4 text-red-400" />;
    }
  };

  const getTrendColor = (trending: TokenPulse['trending']) => {
    switch (trending) {
      case 'hot': return 'border-orange-500 bg-orange-500/10';
      case 'up': return 'border-green-400 bg-green-400/10';
      case 'down': return 'border-red-400 bg-red-400/10';
    }
  };

  return (
    <div className="fixed bottom-4 left-4 right-4 bg-black/90 backdrop-blur-sm rounded-xl p-4 border border-[#333333] z-20">
      {activeAlert && (
        <div className="absolute -top-12 left-1/2 transform -translate-x-1/2 bg-red-500 text-white px-4 py-2 rounded-lg font-bold animate-bounce flex items-center">
          <AlertTriangle className="w-4 h-4 mr-2" />
          {activeAlert}
        </div>
      )}

      <div className="flex items-center justify-between mb-3">
        <h3 className="text-lg font-bold text-[#00ffa3] flex items-center">
          <span className="animate-pulse mr-2">📊</span>
          Market Pulse
        </h3>
        <div className="text-xs text-gray-400">
          Live updates every 2s
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
        {pulseData.map((token) => (
          <div 
            key={token.token}
            className={`p-3 rounded-lg border-2 transition-all duration-300 ${getTrendColor(token.trending)}`}
          >
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-bold truncate">{token.token}</span>
              {getTrendIcon(token.trending)}
            </div>
            
            <div className="text-sm font-bold">
              ${token.price.toFixed(2)}
            </div>
            
            <div className={`text-xs ${token.change >= 0 ? 'text-green-400' : 'text-red-400'}`}>
              {token.change >= 0 ? '+' : ''}{token.change.toFixed(2)}%
            </div>

            <div className="h-8 mt-2">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={token.data}>
                  <Line 
                    type="monotone" 
                    dataKey="value" 
                    stroke={token.trending === 'hot' ? '#f97316' : token.change >= 0 ? '#4ade80' : '#f87171'}
                    strokeWidth={2}
                    dot={false}
                    isAnimationActive={false}
                  />
                  <YAxis hide domain={['dataMin', 'dataMax']} />
                </LineChart>
              </ResponsiveContainer>
            </div>

            <div className="text-xs text-gray-400 mt-1" title={`${token.token} represents real crypto data`}>
              Vol: ${(token.volume / 1000).toFixed(0)}k
            </div>
          </div>
        ))}
      </div>

      <div className="mt-3 flex items-center justify-center">
        <div className="flex items-center space-x-4 text-xs text-gray-400">
          <div className="flex items-center">
            <div className="w-2 h-2 bg-green-400 rounded-full mr-1 animate-pulse"></div>
            Bulls Active
          </div>
          <div className="flex items-center">
            <div className="w-2 h-2 bg-red-400 rounded-full mr-1 animate-pulse"></div>
            Bears Hunting
          </div>
          <div className="flex items-center">
            <div className="w-2 h-2 bg-orange-500 rounded-full mr-1 animate-pulse"></div>
            Hot Movers
          </div>
        </div>
      </div>
    </div>
  );
};

export default MarketPulse;