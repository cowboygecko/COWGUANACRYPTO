import React, { useState, useEffect } from 'react';
import { Activity, Users, TrendingUp, Zap, Target, DollarSign } from 'lucide-react';

interface HUDStats {
  onlineTraders: number;
  activePositions: number;
  volume24h: number;
  biggestWin: number;
  hotStreak: number;
  marketSentiment: 'bullish' | 'bearish' | 'neutral';
}

const ActiveTraderHUD: React.FC = () => {
  const [stats, setStats] = useState<HUDStats>({
    onlineTraders: 247,
    activePositions: 1834,
    volume24h: 2340000,
    biggestWin: 15420,
    hotStreak: 7,
    marketSentiment: 'bullish'
  });

  const [flashingStats, setFlashingStats] = useState<Set<string>>(new Set());

  useEffect(() => {
    const interval = setInterval(() => {
      setStats(prev => {
        const newStats = { ...prev };
        const flashingKeys = new Set<string>();

        // Randomly update stats
        if (Math.random() > 0.7) {
          newStats.onlineTraders += Math.floor(Math.random() * 20) - 10;
          newStats.onlineTraders = Math.max(100, Math.min(500, newStats.onlineTraders));
          flashingKeys.add('onlineTraders');
        }

        if (Math.random() > 0.8) {
          newStats.activePositions += Math.floor(Math.random() * 100) - 50;
          newStats.activePositions = Math.max(1000, Math.min(3000, newStats.activePositions));
          flashingKeys.add('activePositions');
        }

        if (Math.random() > 0.9) {
          newStats.volume24h += Math.floor(Math.random() * 100000) - 50000;
          newStats.volume24h = Math.max(1000000, Math.min(5000000, newStats.volume24h));
          flashingKeys.add('volume24h');
        }

        if (Math.random() > 0.85) {
          newStats.biggestWin = Math.floor(Math.random() * 50000) + 5000;
          flashingKeys.add('biggestWin');
        }

        if (Math.random() > 0.9) {
          newStats.hotStreak = Math.floor(Math.random() * 15) + 1;
          flashingKeys.add('hotStreak');
        }

        // Update market sentiment
        const sentiments: HUDStats['marketSentiment'][] = ['bullish', 'bearish', 'neutral'];
        if (Math.random() > 0.95) {
          newStats.marketSentiment = sentiments[Math.floor(Math.random() * sentiments.length)];
          flashingKeys.add('marketSentiment');
        }

        setFlashingStats(flashingKeys);
        
        // Clear flashing after animation
        setTimeout(() => setFlashingStats(new Set()), 1000);

        return newStats;
      });
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  const getSentimentColor = (sentiment: HUDStats['marketSentiment']) => {
    switch (sentiment) {
      case 'bullish': return 'text-green-400';
      case 'bearish': return 'text-red-400';
      case 'neutral': return 'text-yellow-400';
    }
  };

  const getSentimentIcon = (sentiment: HUDStats['marketSentiment']) => {
    switch (sentiment) {
      case 'bullish': return '🐂';
      case 'bearish': return '🐻';
      case 'neutral': return '🦎';
    }
  };

  return (
    <div className="fixed top-4 right-4 bg-black/80 backdrop-blur-sm rounded-xl p-4 border border-[#333333] z-30 min-w-80">
      <div className="flex items-center justify-between mb-3">
        <h3 className="text-lg font-bold text-[#00ffa3] flex items-center">
          <Activity className="w-5 h-5 mr-2 animate-pulse" />
          Ranch Command Center
        </h3>
        <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div className={`bg-[#111111] rounded-lg p-3 border border-[#222222] transition-all duration-500 ${
          flashingStats.has('onlineTraders') ? 'border-[#00ffa3] bg-[#00ffa3]/10' : ''
        }`}>
          <div className="flex items-center justify-between">
            <Users className="w-4 h-4 text-blue-400" />
            <span className="text-xl font-bold">{stats.onlineTraders}</span>
          </div>
          <div className="text-xs text-gray-400 mt-1">Online Cowboys</div>
        </div>

        <div className={`bg-[#111111] rounded-lg p-3 border border-[#222222] transition-all duration-500 ${
          flashingStats.has('activePositions') ? 'border-[#00ffa3] bg-[#00ffa3]/10' : ''
        }`}>
          <div className="flex items-center justify-between">
            <Target className="w-4 h-4 text-purple-400" />
            <span className="text-xl font-bold">{stats.activePositions.toLocaleString()}</span>
          </div>
          <div className="text-xs text-gray-400 mt-1">Active Positions</div>
        </div>

        <div className={`bg-[#111111] rounded-lg p-3 border border-[#222222] transition-all duration-500 ${
          flashingStats.has('volume24h') ? 'border-[#00ffa3] bg-[#00ffa3]/10' : ''
        }`}>
          <div className="flex items-center justify-between">
            <DollarSign className="w-4 h-4 text-green-400" />
            <span className="text-xl font-bold">${(stats.volume24h / 1000000).toFixed(1)}M</span>
          </div>
          <div className="text-xs text-gray-400 mt-1">24h Volume</div>
        </div>

        <div className={`bg-[#111111] rounded-lg p-3 border border-[#222222] transition-all duration-500 ${
          flashingStats.has('biggestWin') ? 'border-[#00ffa3] bg-[#00ffa3]/10' : ''
        }`}>
          <div className="flex items-center justify-between">
            <TrendingUp className="w-4 h-4 text-yellow-400" />
            <span className="text-xl font-bold">${stats.biggestWin.toLocaleString()}</span>
          </div>
          <div className="text-xs text-gray-400 mt-1">Biggest Win</div>
        </div>
      </div>

      <div className="mt-3 flex items-center justify-between">
        <div className={`flex items-center space-x-2 transition-all duration-500 ${
          flashingStats.has('marketSentiment') ? 'scale-110' : ''
        }`}>
          <span className="text-lg">{getSentimentIcon(stats.marketSentiment)}</span>
          <span className={`text-sm font-bold ${getSentimentColor(stats.marketSentiment)}`}>
            Market {stats.marketSentiment.toUpperCase()}
          </span>
        </div>

        <div className={`flex items-center space-x-2 transition-all duration-500 ${
          flashingStats.has('hotStreak') ? 'scale-110' : ''
        }`}>
          <Zap className="w-4 h-4 text-orange-400" />
          <span className="text-sm font-bold text-orange-400">
            {stats.hotStreak} Win Streak
          </span>
        </div>
      </div>

      <div className="mt-3 p-2 bg-gradient-to-r from-[#00ffa3]/20 to-blue-500/20 rounded-lg border border-[#00ffa3]/30">
        <div className="text-center text-xs text-[#00ffa3] font-bold animate-pulse">
          🤠 YEEHAW! Trading action is HOT! 🔥
        </div>
      </div>
    </div>
  );
};

export default ActiveTraderHUD;