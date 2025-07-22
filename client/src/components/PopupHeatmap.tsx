import React, { useState } from 'react';
import { X, TrendingUp, Eye, EyeOff } from 'lucide-react';

interface PopupHeatmapProps {
  position?: 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right';
}

const PopupHeatmap: React.FC<PopupHeatmapProps> = ({ position = 'bottom-left' }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);
  const [hoveredCell, setHoveredCell] = useState<any>(null);

  const heatmapData = [
    { token: 'Wild Stallion', price: 0.26, change: -2.82, volume: 45000 },
    { token: "Sheriff's Badge", price: 97832, change: 1.24, volume: 120000 },
    { token: 'Cowboy Boots', price: 3726, change: -0.80, volume: 89000 },
    { token: 'Golden Lasso', price: 202, change: 8.65, volume: 67000 },
    { token: 'Desert Cactus', price: 0.89, change: 2.06, volume: 34000 },
    { token: "Outlaw's Bounty", price: 3.50, change: 0.37, volume: 55000 }
  ];

  const getPositionClasses = () => {
    switch (position) {
      case 'top-left':
        return 'top-4 left-4';
      case 'top-right':
        return 'top-4 right-4';
      case 'bottom-left':
        return 'bottom-4 left-4';
      case 'bottom-right':
        return 'bottom-4 right-4';
      default:
        return 'bottom-4 left-4';
    }
  };

  const getCellColor = (change: number) => {
    if (change > 5) return 'bg-green-500/80';
    if (change > 0) return 'bg-green-500/40';
    if (change > -5) return 'bg-red-500/40';
    return 'bg-red-500/80';
  };

  if (!isOpen) {
    return (
      <div className={`fixed ${getPositionClasses()} z-30`}>
        <button
          onClick={() => setIsOpen(true)}
          className="bg-black/80 border border-[#333333] rounded-lg p-3 hover:border-[#00ffa3]/50 transition-colors group"
          title="Open Market Heatmap"
        >
          <TrendingUp className="w-5 h-5 text-gray-400 group-hover:text-[#00ffa3]" />
        </button>
      </div>
    );
  }

  if (isMinimized) {
    return (
      <div className={`fixed ${getPositionClasses()} z-30`}>
        <button
          onClick={() => setIsMinimized(false)}
          className="bg-black/80 border border-[#333333] rounded-lg p-2 hover:border-[#00ffa3]/50 transition-colors"
          title="Expand Market Heatmap"
        >
          <Eye className="w-4 h-4 text-gray-400" />
        </button>
      </div>
    );
  }

  return (
    <div className={`fixed ${getPositionClasses()} z-30 w-80 max-w-[90vw]`}>
      <div className="bg-black/95 backdrop-blur-sm border border-[#333333] rounded-xl overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between p-3 bg-[#111111] border-b border-[#333333]">
          <div className="flex items-center">
            <TrendingUp className="w-4 h-4 mr-2 text-[#00ffa3]" />
            <h3 className="font-bold text-[#00ffa3] text-sm">Market Heatmap</h3>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={() => setIsMinimized(true)}
              className="text-gray-400 hover:text-white transition-colors"
              title="Minimize"
            >
              <EyeOff className="w-4 h-4" />
            </button>
            <button
              onClick={() => setIsOpen(false)}
              className="text-gray-400 hover:text-white transition-colors"
              title="Close"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Content */}
        <div className="p-4">
          <div className="grid grid-cols-3 gap-2 mb-4">
            {heatmapData.map((token, index) => (
              <div
                key={index}
                className={`relative h-16 rounded-lg ${getCellColor(token.change)} border border-white/10 cursor-pointer transition-all hover:scale-105 hover:border-[#00ffa3]/50`}
                onMouseEnter={() => setHoveredCell(token)}
                onMouseLeave={() => setHoveredCell(null)}
              >
                <div className="absolute inset-0 flex flex-col justify-center items-center text-center p-1">
                  <div className="text-xs font-bold text-white truncate w-full">
                    {token.token.split(' ')[0]}
                  </div>
                  <div className="text-xs text-white/80">
                    {token.change >= 0 ? '+' : ''}{token.change.toFixed(1)}%
                  </div>
                </div>
              </div>
            ))}
          </div>

          {hoveredCell && (
            <div className="bg-[#0a0a0a] p-3 rounded-lg border border-[#333333]">
              <div className="text-sm font-bold text-[#00ffa3]">{hoveredCell.token}</div>
              <div className="text-xs text-gray-400 mb-2">
                Western-themed crypto token
              </div>
              <div className="text-xs text-gray-300">
                Price: ${hoveredCell.price.toFixed(2)} | 
                Change: {hoveredCell.change >= 0 ? '+' : ''}{hoveredCell.change.toFixed(2)}% | 
                Volume: ${(hoveredCell.volume / 1000).toFixed(0)}k
              </div>
            </div>
          )}

          <div className="mt-3 text-xs text-gray-400 text-center">
            Hover over cells for details • Green = gains, Red = losses
          </div>
        </div>
      </div>
    </div>
  );
};

export default PopupHeatmap;