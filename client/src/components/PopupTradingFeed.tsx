import React, { useState } from 'react';
import { X, Activity, Eye, EyeOff } from 'lucide-react';

interface PopupTradingFeedProps {
  position?: 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right';
}

const PopupTradingFeed: React.FC<PopupTradingFeedProps> = ({ position = 'bottom-right' }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);

  // Mock trading feed data
  const [trades] = useState([
    { id: 1, user: 'CowboyJoe', action: 'BUY', token: 'Wild Stallion', amount: 1250, time: '2m ago', avatar: '🤠' },
    { id: 2, user: 'DesertRider', action: 'SELL', token: "Sheriff's Badge", amount: 850, time: '3m ago', avatar: '🏜️' },
    { id: 3, user: 'LassoMaster', action: 'BUY', token: 'Golden Lasso', amount: 2100, time: '5m ago', avatar: '🪢' },
    { id: 4, user: 'CactusKing', action: 'SHORT', token: 'Desert Cactus', amount: 950, time: '7m ago', avatar: '🌵' },
    { id: 5, user: 'OutlawTrader', action: 'LONG', token: "Outlaw's Bounty", amount: 1750, time: '8m ago', avatar: '💰' }
  ]);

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
        return 'bottom-4 right-4';
    }
  };

  const getActionColor = (action: string) => {
    switch (action) {
      case 'BUY':
      case 'LONG':
        return 'text-green-400';
      case 'SELL':
      case 'SHORT':
        return 'text-red-400';
      default:
        return 'text-gray-400';
    }
  };

  const getActionIcon = (action: string) => {
    switch (action) {
      case 'BUY':
      case 'LONG':
        return '📈';
      case 'SELL':
      case 'SHORT':
        return '📉';
      default:
        return '📊';
    }
  };

  if (!isOpen) {
    return (
      <div className={`fixed ${getPositionClasses()} z-30`}>
        <button
          onClick={() => setIsOpen(true)}
          className="bg-black/80 border border-[#333333] rounded-lg p-3 hover:border-[#00ffa3]/50 transition-colors group"
          title="Open Live Trading Feed"
        >
          <Activity className="w-5 h-5 text-gray-400 group-hover:text-[#00ffa3]" />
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
          title="Expand Live Trading Feed"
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
            <Activity className="w-4 h-4 mr-2 text-[#00ffa3]" />
            <h3 className="font-bold text-[#00ffa3] text-sm">Live Trading Feed</h3>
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
        <div className="p-3 max-h-96 overflow-y-auto">
          <div className="space-y-3">
            {trades.map((trade) => (
              <div key={trade.id} className="bg-[#0a0a0a] rounded-lg p-3 border border-[#222222] hover:border-[#333333] transition-colors">
                <div className="flex items-center justify-between">
                  <div className="flex items-center">
                    <div className="w-8 h-8 bg-gradient-to-r from-[#8B4513] to-[#D2691E] rounded-full flex items-center justify-center mr-3">
                      <span className="text-xs">{trade.avatar}</span>
                    </div>
                    <div>
                      <div className="text-sm font-bold text-white">{trade.user}</div>
                      <div className="text-xs text-gray-400">
                        <span className="font-semibold">{trade.token}</span> • ${trade.amount.toLocaleString()}
                      </div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className={`text-sm font-bold flex items-center gap-1 ${getActionColor(trade.action)}`}>
                      {getActionIcon(trade.action)}
                      <span className="text-xs font-bold">{trade.action}</span>
                    </div>
                    <div className="text-xs text-gray-400">{trade.time}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-3 text-xs text-gray-400 text-center">
            Live updates from fellow cowboys • Real trading activity
          </div>
        </div>
      </div>
    </div>
  );
};

export default PopupTradingFeed;