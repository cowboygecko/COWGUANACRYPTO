import React, { useState, useEffect } from 'react';
import { TrendingUp, TrendingDown, Activity } from 'lucide-react';

interface HeatmapCell {
  token: string;
  price: number;
  change: number;
  volume: number;
  size: number;
  color: string;
}

const TradingHeatmap: React.FC = () => {
  const [heatmapData, setHeatmapData] = useState<HeatmapCell[]>([]);
  const [hoveredCell, setHoveredCell] = useState<HeatmapCell | null>(null);

  useEffect(() => {
    const tokens = [
      'Wild Stallion', 'Sheriff Badge', 'Cowboy Boots', 'Golden Lasso', 
      'Desert Cactus', 'Outlaw Bounty', 'Silver Spurs', 'Mustang Creek',
      'Thunder Valley', 'Copper Canyon', 'Ghost Town', 'Prairie Wind'
    ];

    const generateHeatmap = () => {
      return tokens.map(token => {
        const change = (Math.random() - 0.5) * 30;
        const volume = Math.random() * 1000000 + 100000;
        
        let color = '#333333';
        if (change > 10) color = '#ff4444';
        else if (change > 5) color = '#ff8844';
        else if (change > 0) color = '#44ff44';
        else if (change > -5) color = '#44ff88';
        else if (change > -10) color = '#ffaa44';
        else color = '#ff6644';

        return {
          token,
          price: Math.random() * 1000 + 50,
          change,
          volume,
          size: Math.max(volume / 50000, 20),
          color
        };
      });
    };

    setHeatmapData(generateHeatmap());

    const interval = setInterval(() => {
      setHeatmapData(generateHeatmap());
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="bg-[#111111] rounded-xl p-6 border border-[#222222] relative">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-bold text-[#00ffa3] flex items-center">
          <Activity className="w-5 h-5 mr-2 animate-pulse" />
          Market Heatmap
        </h3>
        <div className="flex items-center space-x-4 text-xs">
          <div className="flex items-center">
            <div className="w-3 h-3 bg-green-400 rounded mr-1"></div>
            Bulls
          </div>
          <div className="flex items-center">
            <div className="w-3 h-3 bg-red-400 rounded mr-1"></div>
            Bears
          </div>
        </div>
      </div>

      <div className="grid grid-cols-4 gap-2 mb-4">
        {heatmapData.map((cell, index) => (
          <div
            key={index}
            className="relative cursor-pointer transition-all duration-300 hover:scale-105"
            style={{
              backgroundColor: cell.color,
              height: `${Math.max(cell.size, 40)}px`,
              minHeight: '40px'
            }}
            onMouseEnter={() => setHoveredCell(cell)}
            onMouseLeave={() => setHoveredCell(null)}
          >
            <div className="p-2 h-full flex flex-col justify-between">
              <div className="text-xs font-bold text-white truncate">
                {cell.token.split(' ')[0]}
              </div>
              <div className="flex items-center justify-between">
                <span className="text-xs text-white">
                  {cell.change >= 0 ? '+' : ''}{cell.change.toFixed(1)}%
                </span>
                {cell.change >= 0 ? 
                  <TrendingUp className="w-3 h-3 text-white" /> : 
                  <TrendingDown className="w-3 h-3 text-white" />
                }
              </div>
            </div>
          </div>
        ))}
      </div>

      {hoveredCell && (
        <div className="absolute bottom-4 left-4 right-4 bg-black/90 p-3 rounded-lg border border-[#00ffa3]/30">
          <div className="text-sm font-bold text-[#00ffa3]">{hoveredCell.token}</div>
          <div className="text-xs text-gray-400 mb-1">
            Western-themed crypto token
          </div>
          <div className="text-xs text-gray-300 mt-1">
            Price: ${hoveredCell.price.toFixed(2)} | 
            Change: {hoveredCell.change >= 0 ? '+' : ''}{hoveredCell.change.toFixed(2)}% | 
            Volume: ${(hoveredCell.volume / 1000).toFixed(0)}k
          </div>
        </div>
      )}
    </div>
  );
};

export default TradingHeatmap;