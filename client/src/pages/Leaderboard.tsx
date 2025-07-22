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
    <div className="bg-dark min-h-screen">
      {/* Hero Section */}
      <section className="py-12 mb-12 border-b border-[#333333]">
        <div className="text-center">
          <h1 className="text-5xl font-bold mb-4">🏆 Ranch Leaderboard</h1>
          <p className="text-xl text-gray-400">Top cowboys and cowgirls of the wild west</p>
        </div>
      </section>

      {/* Weekly Statistics Section */}
      <section className="py-8 mb-12">
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-white mb-2">Weekly Statistics</h2>
          <p className="text-gray-400">Current week trading performance</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-[#111111] rounded-xl p-8 border border-[#222222] text-center">
            <TrendingUp className="w-10 h-10 text-[#00ffa3] mx-auto mb-4" />
            <h3 className="text-2xl font-bold mb-2">$847K</h3>
            <p className="text-gray-400">Total Volume This Week</p>
          </div>
          <div className="bg-[#111111] rounded-xl p-8 border border-[#222222] text-center">
            <Trophy className="w-10 h-10 text-yellow-400 mx-auto mb-4" />
            <h3 className="text-2xl font-bold mb-2">156</h3>
            <p className="text-gray-400">Active Traders</p>
          </div>
          <div className="bg-[#111111] rounded-xl p-8 border border-[#222222] text-center">
            <Star className="w-10 h-10 text-[#00ffa3] mx-auto mb-4" />
            <h3 className="text-2xl font-bold mb-2">$12.4K</h3>
            <p className="text-gray-400">Highest Profit</p>
          </div>
        </div>
      </section>

      {/* Top Traders Section */}
      <section className="py-8 border-t border-[#333333]">
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-white mb-2">Top Traders This Week</h2>
          <p className="text-gray-400">Leading performers in the trading arena</p>
        </div>
        
        <div className="bg-[#111111] rounded-xl border border-[#222222] overflow-hidden">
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
      </section>

      {/* Achievement Levels Section */}
      <section className="py-8 border-t border-[#333333]">
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-white mb-2">Achievement Levels</h2>
          <p className="text-gray-400">Progress through the ranks from rookie to legend</p>
        </div>
        
        <div className="bg-[#111111] rounded-xl border border-[#222222] p-8">
          <div className="grid grid-cols-1 md:grid-cols-5 gap-6">
            {Object.entries(ACHIEVEMENT_LEVELS).map(([key, level]) => (
              <div key={key} className="text-center p-6 rounded-lg border border-[#333333]">
                <div 
                  className="text-xl font-bold mb-2"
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
      </section>
    </div>
  );
};

export default Leaderboard;