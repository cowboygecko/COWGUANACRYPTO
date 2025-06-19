import React, { useState, useEffect } from 'react';
import { Trophy, Star, Target, Zap, Crown, Award } from 'lucide-react';

interface Achievement {
  id: string;
  title: string;
  description: string;
  icon: React.ReactNode;
  progress: number;
  maxProgress: number;
  unlocked: boolean;
  rarity: 'common' | 'rare' | 'epic' | 'legendary';
  reward: string;
}

const TradingAchievements: React.FC = () => {
  const [achievements, setAchievements] = useState<Achievement[]>([]);
  const [newUnlock, setNewUnlock] = useState<Achievement | null>(null);

  useEffect(() => {
    const initialAchievements: Achievement[] = [
      {
        id: 'first_trade',
        title: 'First Draw',
        description: 'Make your first trade',
        icon: <Target className="w-5 h-5" />,
        progress: 1,
        maxProgress: 1,
        unlocked: true,
        rarity: 'common',
        reward: '+50 XP'
      },
      {
        id: 'profit_maker',
        title: 'Profit Maker',
        description: 'Make $1000 in profits',
        icon: <Star className="w-5 h-5" />,
        progress: 847,
        maxProgress: 1000,
        unlocked: false,
        rarity: 'rare',
        reward: '+200 XP, Cowboy Hat NFT'
      },
      {
        id: 'quick_draw',
        title: 'Quick Draw',
        description: 'Execute 10 trades in under 1 minute',
        icon: <Zap className="w-5 h-5" />,
        progress: 7,
        maxProgress: 10,
        unlocked: false,
        rarity: 'epic',
        reward: '+500 XP, Speed Trader Badge'
      },
      {
        id: 'sheriff',
        title: 'Sheriff of Profits',
        description: 'Maintain 80% win rate over 50 trades',
        icon: <Crown className="w-5 h-5" />,
        progress: 34,
        maxProgress: 50,
        unlocked: false,
        rarity: 'legendary',
        reward: '+1000 XP, Legendary Sheriff Star'
      },
      {
        id: 'wild_streak',
        title: 'Wild Streak',
        description: 'Win 10 trades in a row',
        icon: <Trophy className="w-5 h-5" />,
        progress: 6,
        maxProgress: 10,
        unlocked: false,
        rarity: 'epic',
        reward: '+300 XP, Streak Master Title'
      },
      {
        id: 'high_roller',
        title: 'High Roller',
        description: 'Place a trade worth $10,000+',
        icon: <Award className="w-5 h-5" />,
        progress: 0,
        maxProgress: 1,
        unlocked: false,
        rarity: 'rare',
        reward: '+150 XP, High Roller Badge'
      }
    ];

    setAchievements(initialAchievements);

    // Simulate achievement progress
    const progressInterval = setInterval(() => {
      setAchievements(prev => prev.map(achievement => {
        if (achievement.unlocked) return achievement;
        
        if (Math.random() > 0.9) {
          const newProgress = Math.min(achievement.progress + 1, achievement.maxProgress);
          const wasJustUnlocked = newProgress === achievement.maxProgress && achievement.progress < achievement.maxProgress;
          
          if (wasJustUnlocked) {
            const unlockedAchievement = { ...achievement, progress: newProgress, unlocked: true };
            setNewUnlock(unlockedAchievement);
            setTimeout(() => setNewUnlock(null), 5000);
            return unlockedAchievement;
          }
          
          return { ...achievement, progress: newProgress };
        }
        
        return achievement;
      }));
    }, 3000);

    return () => clearInterval(progressInterval);
  }, []);

  const getRarityColor = (rarity: Achievement['rarity']) => {
    switch (rarity) {
      case 'common': return 'text-gray-400 border-gray-400';
      case 'rare': return 'text-blue-400 border-blue-400';
      case 'epic': return 'text-purple-400 border-purple-400';
      case 'legendary': return 'text-yellow-400 border-yellow-400';
    }
  };

  const getRarityBg = (rarity: Achievement['rarity']) => {
    switch (rarity) {
      case 'common': return 'bg-gray-400/10';
      case 'rare': return 'bg-blue-400/10';
      case 'epic': return 'bg-purple-400/10';
      case 'legendary': return 'bg-yellow-400/10';
    }
  };

  return (
    <>
      <div className="bg-[#111111] rounded-xl p-6 border border-[#222222]">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-bold text-[#00ffa3] flex items-center">
            <Trophy className="w-5 h-5 mr-2 animate-pulse" />
            Achievements
          </h3>
          <div className="text-xs text-gray-400">
            {achievements.filter(a => a.unlocked).length}/{achievements.length} unlocked
          </div>
        </div>

        <div className="space-y-3">
          {achievements.map((achievement) => (
            <div 
              key={achievement.id}
              className={`p-3 rounded-lg border-2 transition-all duration-300 ${
                achievement.unlocked 
                  ? `${getRarityColor(achievement.rarity)} ${getRarityBg(achievement.rarity)}` 
                  : 'border-[#333333] bg-[#0a0a0a]'
              }`}
            >
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center space-x-3">
                  <div className={achievement.unlocked ? getRarityColor(achievement.rarity).split(' ')[0] : 'text-gray-600'}>
                    {achievement.icon}
                  </div>
                  <div>
                    <div className={`font-bold ${achievement.unlocked ? 'text-white' : 'text-gray-400'}`}>
                      {achievement.title}
                    </div>
                    <div className="text-xs text-gray-500">
                      {achievement.description}
                    </div>
                  </div>
                </div>
                <div className={`text-xs px-2 py-1 rounded ${getRarityColor(achievement.rarity)} ${getRarityBg(achievement.rarity)}`}>
                  {achievement.rarity.toUpperCase()}
                </div>
              </div>

              <div className="flex items-center justify-between">
                <div className="flex-1 mr-4">
                  <div className="w-full bg-gray-700 rounded-full h-2">
                    <div 
                      className={`h-2 rounded-full transition-all duration-500 ${
                        achievement.unlocked ? 'bg-[#00ffa3]' : 'bg-gray-500'
                      }`}
                      style={{ width: `${(achievement.progress / achievement.maxProgress) * 100}%` }}
                    ></div>
                  </div>
                  <div className="text-xs text-gray-400 mt-1">
                    {achievement.progress}/{achievement.maxProgress}
                  </div>
                </div>
                <div className="text-xs text-gray-400">
                  {achievement.reward}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Achievement Unlock Notification */}
      {newUnlock && (
        <div className="fixed top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-black/95 border-2 border-[#00ffa3] rounded-xl p-6 z-50 animate-in zoom-in duration-500">
          <div className="text-center">
            <div className="text-4xl mb-4">🏆</div>
            <div className="text-xl font-bold text-[#00ffa3] mb-2">
              Achievement Unlocked!
            </div>
            <div className="text-lg font-bold text-white mb-2">
              {newUnlock.title}
            </div>
            <div className="text-sm text-gray-400 mb-4">
              {newUnlock.description}
            </div>
            <div className="text-sm text-[#00ffa3] font-bold">
              Reward: {newUnlock.reward}
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default TradingAchievements;