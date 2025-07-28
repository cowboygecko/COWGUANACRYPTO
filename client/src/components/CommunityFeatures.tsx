import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';

const CommunityFeatures: React.FC = () => {
  const topTraders = [
    { name: "CryptoKing", profit: "+2,847%", followers: "12.5K", rank: 1 },
    { name: "DiamondHands", profit: "+1,923%", followers: "8.9K", rank: 2 },
    { name: "MoonShot", profit: "+1,654%", followers: "7.2K", rank: 3 },
    { name: "HODLer", profit: "+1,432%", followers: "6.1K", rank: 4 }
  ];

  const recentSignals = [
    { trader: "CryptoKing", signal: "LONG SOL", confidence: 95, time: "2m ago" },
    { trader: "DiamondHands", signal: "SHORT BTC", confidence: 87, time: "5m ago" },
    { trader: "MoonShot", signal: "LONG ETH", confidence: 92, time: "8m ago" }
  ];

  return (
    <Card className="bg-gradient-to-br from-cyan-900/40 to-blue-900/40 border-2 border-cyan-400/70 shadow-2xl shadow-cyan-500/30">
      <CardHeader>
        <div className="text-center">
          <Badge className="bg-cyan-600 text-white px-4 py-2 text-lg font-bold mb-4">
            👥 COMMUNITY POWERED 👥
          </Badge>
          <CardTitle className="text-3xl font-bold text-cyan-200 mb-2">
            Learn from the Best Traders
          </CardTitle>
          <p className="text-cyan-100">
            Follow, copy, and learn from top performers in real-time
          </p>
        </div>
      </CardHeader>
      
      <CardContent className="space-y-6">
        {/* Leaderboard */}
        <div>
          <h3 className="text-cyan-200 font-bold text-xl mb-4 flex items-center gap-2">
            🏆 Top Traders This Month
          </h3>
          <div className="space-y-3">
            {topTraders.map((trader, index) => (
              <div
                key={index}
                className="bg-cyan-800/30 border border-cyan-400/50 rounded-lg p-4 flex items-center justify-between hover:bg-cyan-700/30 transition-all"
              >
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-gradient-to-r from-cyan-400 to-blue-400 rounded-full flex items-center justify-center text-white font-bold">
                    {trader.rank}
                  </div>
                  <Avatar className="w-10 h-10">
                    <AvatarFallback className="bg-cyan-600 text-white">
                      {trader.name[0]}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <div className="text-cyan-200 font-bold">{trader.name}</div>
                    <div className="text-cyan-300 text-sm">{trader.followers} followers</div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-green-400 font-bold text-lg">{trader.profit}</div>
                  <Button size="sm" className="bg-cyan-600 hover:bg-cyan-500 text-white mt-1">
                    Follow
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Live Signals */}
        <div>
          <h3 className="text-cyan-200 font-bold text-xl mb-4 flex items-center gap-2">
            📡 Live Trading Signals
          </h3>
          <div className="space-y-3">
            {recentSignals.map((signal, index) => (
              <div
                key={index}
                className="bg-cyan-800/30 border border-cyan-400/50 rounded-lg p-4 flex items-center justify-between"
              >
                <div className="flex items-center gap-3">
                  <Avatar className="w-8 h-8">
                    <AvatarFallback className="bg-cyan-600 text-white text-xs">
                      {signal.trader[0]}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <div className="text-cyan-200 font-bold">{signal.trader}</div>
                    <div className="text-cyan-300 text-sm">{signal.time}</div>
                  </div>
                </div>
                <div className="text-center">
                  <div className="text-white font-bold">{signal.signal}</div>
                  <div className="text-green-400 text-sm">{signal.confidence}% confidence</div>
                </div>
                <Button size="sm" className="bg-green-600 hover:bg-green-500 text-white">
                  Copy
                </Button>
              </div>
            ))}
          </div>
        </div>

        {/* Community Stats */}
        <div className="bg-gradient-to-r from-cyan-600/20 to-blue-600/20 border border-cyan-400/50 rounded-xl p-6">
          <h3 className="text-cyan-200 font-bold text-xl mb-4 text-center">
            🌟 Community Impact
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
            <div>
              <div className="text-cyan-400 text-2xl font-bold">50K+</div>
              <div className="text-cyan-300 text-sm">Active Traders</div>
            </div>
            <div>
              <div className="text-cyan-400 text-2xl font-bold">$2.1B</div>
              <div className="text-cyan-300 text-sm">Community Volume</div>
            </div>
            <div>
              <div className="text-cyan-400 text-2xl font-bold">87%</div>
              <div className="text-cyan-300 text-sm">Win Rate</div>
            </div>
            <div>
              <div className="text-cyan-400 text-2xl font-bold">24/7</div>
              <div className="text-cyan-300 text-sm">Support</div>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default CommunityFeatures;