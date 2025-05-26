import React from 'react';
import { Trophy, Medal, Star, TrendingUp } from 'lucide-react';
import { ACHIEVEMENT_LEVELS } from '@/lib/constants';

const Leaderboard: React.FC = () => {
  // Mock leaderboard data - in real app this would come from API
  const topTraders = [
    { rank: 1, username: "WildWest_King", profit: 12450, avatar: "🤠", streak: 15, achievement: "LEGEND" },
    { rank: 2, username: "LassoMaster", profit: 8930, avatar: "🐴", streak: 12, achievement: "SHERIFF" },
    { rank: 3, username: "QuickDraw99", profit: 6720, avatar: "🔫", streak: 8, achievement: "SHERIFF" },
    { rank: 4, username: "CactusTrader", profit: 4850, avatar: "🌵", streak: 6, achievement: "GUNSLINGER" },
    { rank: 5, username: "RanchOwner", profit: 3290, avatar: "🏇", streak: 4, achievement: "GUNSLINGER" },
    { rank: 6, username: "SheriffBadge", profit: 2180, avatar: "⭐", streak: 3, achievement: "SHERIFF" },
    { rank: 7, username: "BootsNSpurs", profit: 1650, avatar: "👢", streak: 2, achievement: "SHERIFF" },
    { rank: 8, username: "GoldRusher", profit: 980, avatar: "💰", streak: 1, achievement: "COWBOY" },
  ];

  const getRankIcon = (rank: number) => {
    switch (rank) {
      case 1: return <Trophy className="w-6 h-6 text-yellow-400" />;
      case 2: return <Medal className="w-6 h-6 text-gray-300" />;
      case 3: return <Medal className="w-6 h-6 text-amber-600" />;
      default: return <Star className="w-6 h-6 text-gray-500" />;
    }
  };

  const getAchievementData = (level: keyof typeof ACHIEVEMENT_LEVELS) => {
    return ACHIEVEMENT_LEVELS[level];
  };

  return (
    <div className="w-full max-w-4xl mx-auto px-4 py-8 bg-[#0d0d0d] min-h-screen">
      <div className="text-center mb-8">
        <h1 className="text-4xl font-bold mb-2">🏆 Ranch Leaderboard</h1>
        <p className="text-gray-400">Top cowboys and cowgirls of the wild west</p>
      </div>

      {/* Current Week Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
        <div className="bg-[#111111] rounded-xl p-6 border border-[#222222] text-center">
          <TrendingUp className="w-8 h-8 text-[#00ffa3] mx-auto mb-2" />
          <h3 className="text-xl font-bold mb-1">$847K</h3>
          <p className="text-gray-400 text-sm">Total Volume This Week</p>
        </div>
        <div className="bg-[#111111] rounded-xl p-6 border border-[#222222] text-center">
          <Trophy className="w-8 h-8 text-yellow-400 mx-auto mb-2" />
          <h3 className="text-xl font-bold mb-1">156</h3>
          <p className="text-gray-400 text-sm">Active Traders</p>
        </div>
        <div className="bg-[#111111] rounded-xl p-6 border border-[#222222] text-center">
          <Star className="w-8 h-8 text-[#00ffa3] mx-auto mb-2" />
          <h3 className="text-xl font-bold mb-1">$12.4K</h3>
          <p className="text-gray-400 text-sm">Highest Profit</p>
        </div>
      </div>

      {/* Leaderboard Table */}
      <div className="bg-[#111111] rounded-xl border border-[#222222] overflow-hidden">
        <div className="p-6 border-b border-[#222222]">
          <h2 className="text-2xl font-bold">Top Traders This Week</h2>
        </div>
        
        <div className="divide-y divide-[#222222]">
          {topTraders.map((trader) => {
            const achievement = getAchievementData(trader.achievement as keyof typeof ACHIEVEMENT_LEVELS);
            return (
              <div key={trader.rank} className="p-6 hover:bg-[#0a0a0a] transition-colors">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    <div className="flex items-center space-x-2">
                      {getRankIcon(trader.rank)}
                      <span className="text-2xl font-bold">#{trader.rank}</span>
                    </div>
                    
                    <div className="flex items-center space-x-3">
                      <div className="text-2xl">{trader.avatar}</div>
                      <div>
                        <h3 className="font-bold text-lg">{trader.username}</h3>
                        <div className="flex items-center space-x-2">
                          <span 
                            className="text-xs font-bold px-2 py-1 rounded-full"
                            style={{ backgroundColor: achievement.color + '20', color: achievement.color }}
                          >
                            {achievement.name}
                          </span>
                          <span className="text-xs text-gray-400">
                            🔥 {trader.streak} day streak
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  <div className="text-right">
                    <div className="text-2xl font-bold text-[#00ffa3]">
                      +${trader.profit.toLocaleString()}
                    </div>
                    <div className="text-sm text-gray-400">Total Profit</div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Achievement Levels */}
      <div className="mt-8 bg-[#111111] rounded-xl p-6 border border-[#222222]">
        <h3 className="text-xl font-bold mb-4">🎖️ Achievement Levels</h3>
        <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
          {Object.entries(ACHIEVEMENT_LEVELS).map(([key, level]) => (
            <div key={key} className="text-center p-4 rounded-lg border border-[#333333]">
              <div 
                className="text-lg font-bold mb-1"
                style={{ color: level.color }}
              >
                {level.name}
              </div>
              <div className="text-sm text-gray-400">
                ${level.minProfit}+ profit
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Leaderboard;