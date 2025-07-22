import React, { useState } from 'react';
import { Gift, Copy, Check, Calendar, Star, Users } from 'lucide-react';
import { DAILY_CHALLENGES, REFERRAL_REWARDS } from '@/lib/constants';
import { useToast } from '@/hooks/use-toast';

const Rewards: React.FC = () => {
  const { toast } = useToast();
  const [copiedReferral, setCopiedReferral] = useState(false);
  
  // Mock user data - in real app this would come from API
  const userReferralCode = "COWBOY4830";
  const userStats = {
    totalEarned: 245,
    referrals: 12,
    challengesCompleted: 18,
    currentStreak: 5
  };

  // Mock daily challenges progress
  const [challenges, setChallenges] = useState(
    DAILY_CHALLENGES.map(challenge => ({
      ...challenge,
      completed: Math.random() > 0.6 // Random completion for demo
    }))
  );

  const copyReferralCode = async () => {
    try {
      await navigator.clipboard.writeText(`https://cowguana.com/ref/${userReferralCode}`);
      setCopiedReferral(true);
      toast({
        title: "Referral Link Copied!",
        description: "Share this link to earn rewards when friends join Cowguana"
      });
      setTimeout(() => setCopiedReferral(false), 2000);
    } catch (err) {
      toast({
        title: "Copy Failed",
        description: "Please copy the link manually",
        variant: "destructive"
      });
    }
  };

  const claimChallenge = (challengeId: number) => {
    setChallenges(prev => prev.map(challenge => 
      challenge.id === challengeId 
        ? { ...challenge, completed: true }
        : challenge
    ));
    
    const challenge = challenges.find(c => c.id === challengeId);
    if (challenge) {
      toast({
        title: "Challenge Completed! 🎉",
        description: `You earned $${challenge.reward} for "${challenge.title}"`
      });
    }
  };

  const completedChallenges = challenges.filter(c => c.completed).length;
  const totalRewards = challenges.filter(c => c.completed).reduce((sum, c) => sum + c.reward, 0);

  return (
    <div className="bg-dark min-h-screen">
      {/* Hero Section */}
      <section className="py-12 mb-12 border-b border-[#333333]">
        <div className="text-center">
          <h1 className="text-5xl font-bold mb-4">🎁 Cowboy Rewards</h1>
          <p className="text-xl text-gray-400">Earn rewards through trading, challenges, and referrals</p>
        </div>
      </section>

      {/* Stats Overview Section */}
      <section className="py-8 mb-12">
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-white mb-2">Your Rewards Summary</h2>
          <p className="text-gray-400">Track your earnings and progress</p>
        </div>
        
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          <div className="bg-[#111111] rounded-xl p-6 border border-[#222222] text-center">
            <div className="text-2xl font-bold text-[#00ffa3]">${userStats.totalEarned}</div>
            <div className="text-sm text-gray-400">Total Earned</div>
          </div>
          <div className="bg-[#111111] rounded-xl p-6 border border-[#222222] text-center">
            <div className="text-2xl font-bold text-blue-400">{userStats.referrals}</div>
            <div className="text-sm text-gray-400">Referrals</div>
          </div>
          <div className="bg-[#111111] rounded-xl p-6 border border-[#222222] text-center">
            <div className="text-2xl font-bold text-yellow-400">{userStats.challengesCompleted}</div>
            <div className="text-sm text-gray-400">Challenges</div>
          </div>
          <div className="bg-[#111111] rounded-xl p-6 border border-[#222222] text-center">
            <div className="text-2xl font-bold text-orange-400">{userStats.currentStreak}</div>
            <div className="text-sm text-gray-400">Day Streak</div>
          </div>
        </div>
      </section>

      {/* Challenges and Referrals Section */}
      <section className="py-8 border-t border-[#333333]">
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-white mb-2">Earn More Rewards</h2>
          <p className="text-gray-400">Complete challenges and refer friends</p>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Daily Challenges */}
        <div className="bg-[#111111] rounded-xl border border-[#222222] overflow-hidden">
          <div className="p-6 border-b border-[#222222]">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-bold flex items-center">
                <Calendar className="w-5 h-5 mr-2" />
                Daily Challenges
              </h2>
              <span className="text-sm text-gray-400">
                {completedChallenges}/{challenges.length} completed
              </span>
            </div>
          </div>
          
          <div className="p-6 space-y-4">
            {challenges.map((challenge) => (
              <div key={challenge.id} className={`p-4 rounded-lg border ${
                challenge.completed 
                  ? 'border-[#00ffa3] bg-[#00ffa3]/10' 
                  : 'border-[#333333] hover:border-[#555555]'
              } transition-colors`}>
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <span className="text-2xl">{challenge.icon}</span>
                    <div>
                      <h3 className="font-bold">{challenge.title}</h3>
                      <p className="text-sm text-gray-400">{challenge.description}</p>
                    </div>
                  </div>
                  
                  <div className="text-right">
                    {challenge.completed ? (
                      <div className="flex items-center text-[#00ffa3]">
                        <Check className="w-5 h-5 mr-1" />
                        <span className="font-bold">${challenge.reward}</span>
                      </div>
                    ) : (
                      <button 
                        onClick={() => claimChallenge(challenge.id)}
                        className="bg-[#00ffa3] text-black px-4 py-2 rounded-lg font-bold hover:bg-[#00cc88] transition-colors"
                      >
                        ${challenge.reward}
                      </button>
                    )}
                  </div>
                </div>
              </div>
            ))}
            
            <div className="mt-6 p-4 bg-[#0a0a0a] rounded-lg border border-[#333333]">
              <div className="flex items-center justify-between">
                <span className="font-bold">Today's Progress</span>
                <span className="text-[#00ffa3] font-bold">${totalRewards} earned</span>
              </div>
            </div>
          </div>
        </div>

        {/* Referral Program */}
        <div className="bg-[#111111] rounded-xl border border-[#222222] overflow-hidden">
          <div className="p-6 border-b border-[#222222]">
            <h2 className="text-xl font-bold flex items-center">
              <Users className="w-5 h-5 mr-2" />
              Referral Program
            </h2>
          </div>
          
          <div className="p-6 space-y-6">
            {/* Referral Link */}
            <div>
              <h3 className="font-bold mb-2">Your Referral Link</h3>
              <div className="flex items-center space-x-2">
                <input 
                  type="text" 
                  value={`https://cowguana.com/ref/${userReferralCode}`}
                  readOnly
                  className="flex-1 bg-[#0a0a0a] border border-[#333333] rounded-lg px-3 py-2 text-sm"
                />
                <button 
                  onClick={copyReferralCode}
                  className="bg-[#00ffa3] text-black p-2 rounded-lg hover:bg-[#00cc88] transition-colors"
                >
                  {copiedReferral ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                </button>
              </div>
            </div>

            {/* Referral Rewards */}
            <div className="space-y-3">
              <h3 className="font-bold">Reward Structure</h3>
              
              <div className="p-3 bg-[#0a0a0a] rounded-lg border border-[#333333]">
                <div className="flex items-center justify-between">
                  <span className="text-sm">Friend Signs Up</span>
                  <span className="font-bold text-[#00ffa3]">+${REFERRAL_REWARDS.SIGNUP_BONUS}</span>
                </div>
              </div>
              
              <div className="p-3 bg-[#0a0a0a] rounded-lg border border-[#333333]">
                <div className="flex items-center justify-between">
                  <span className="text-sm">Trading Commission</span>
                  <span className="font-bold text-[#00ffa3]">{REFERRAL_REWARDS.TRADING_COMMISSION * 100}%</span>
                </div>
              </div>
              
              <div className="p-3 bg-[#0a0a0a] rounded-lg border border-[#333333]">
                <div className="flex items-center justify-between">
                  <span className="text-sm">Monthly Bonus</span>
                  <span className="font-bold text-[#00ffa3]">+${REFERRAL_REWARDS.MONTHLY_BONUS}</span>
                </div>
              </div>
            </div>

            {/* Referral Stats */}
            <div>
              <h3 className="font-bold mb-2">Your Referrals</h3>
              <div className="grid grid-cols-2 gap-4">
                <div className="p-3 bg-[#0a0a0a] rounded-lg border border-[#333333] text-center">
                  <div className="text-xl font-bold text-blue-400">{userStats.referrals}</div>
                  <div className="text-xs text-gray-400">Total Referrals</div>
                </div>
                <div className="p-3 bg-[#0a0a0a] rounded-lg border border-[#333333] text-center">
                  <div className="text-xl font-bold text-[#00ffa3]">
                    ${Math.floor(userStats.referrals * REFERRAL_REWARDS.SIGNUP_BONUS * 1.5)}
                  </div>
                  <div className="text-xs text-gray-400">Earned</div>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-r from-[#00ffa3]/20 to-blue-500/20 p-4 rounded-lg border border-[#00ffa3]/30">
              <div className="flex items-center">
                <Star className="w-5 h-5 text-[#00ffa3] mr-2" />
                <span className="text-sm font-bold">
                  Invite 5 friends to unlock VIP rewards!
                </span>
              </div>
            </div>
          </div>
        </div>
        </div>
      </section>
    </div>
  );
};

export default Rewards;