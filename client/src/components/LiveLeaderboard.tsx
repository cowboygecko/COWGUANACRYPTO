import { useState, useEffect } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Trophy, Medal, Crown, Star, TrendingUp, Users, Zap, Timer } from "lucide-react";
import { Badge } from "@/components/ui/badge";

interface Trader {
  rank: number;
  username: string;
  pnl: number;
  winRate: number;
  trades: number;
  badge?: string;
  streak?: number;
}

export function LiveLeaderboard() {
  const [timeFrame, setTimeFrame] = useState<"daily" | "weekly" | "monthly">("daily");
  const [leaderboard, setLeaderboard] = useState<Trader[]>([]);

  // Simulated leaderboard data
  useEffect(() => {
    const generateLeaderboard = () => {
      const traders: Trader[] = [
        { rank: 1, username: "CryptoKing_BTC", pnl: 458932, winRate: 78.5, trades: 342, badge: "👑", streak: 15 },
        { rank: 2, username: "WhaleMaster99", pnl: 385621, winRate: 72.3, trades: 289, badge: "🐋", streak: 12 },
        { rank: 3, username: "SolanaSniper", pnl: 312456, winRate: 81.2, trades: 156, badge: "🎯", streak: 18 },
        { rank: 4, username: "ETHWarrior", pnl: 298765, winRate: 69.8, trades: 423, badge: "⚔️" },
        { rank: 5, username: "DeFiDegen", pnl: 276543, winRate: 75.4, trades: 198, badge: "🔥", streak: 8 },
        { rank: 6, username: "MoonBoyLegend", pnl: 234567, winRate: 66.7, trades: 567, badge: "🚀" },
        { rank: 7, username: "RiskManager", pnl: 198432, winRate: 83.9, trades: 89, badge: "🛡️", streak: 22 },
        { rank: 8, username: "CowboyTrader", pnl: 178654, winRate: 71.2, trades: 234, badge: "🤠" },
        { rank: 9, username: "XRPGeneral", pnl: 156789, winRate: 68.5, trades: 321, badge: "⭐" },
        { rank: 10, username: "DiamondHands", pnl: 145678, winRate: 77.3, trades: 145, badge: "💎", streak: 10 },
      ];

      // Add some randomness to simulate live updates
      return traders.map(trader => ({
        ...trader,
        pnl: trader.pnl + Math.floor(Math.random() * 10000 - 5000),
        winRate: Math.max(50, Math.min(100, trader.winRate + (Math.random() * 2 - 1))),
      }));
    };

    setLeaderboard(generateLeaderboard());
    const interval = setInterval(() => {
      setLeaderboard(generateLeaderboard());
    }, 5000);

    return () => clearInterval(interval);
  }, [timeFrame]);

  const getRankIcon = (rank: number) => {
    switch (rank) {
      case 1:
        return <Crown className="w-6 h-6 text-yellow-500" />;
      case 2:
        return <Medal className="w-6 h-6 text-gray-400" />;
      case 3:
        return <Medal className="w-6 h-6 text-orange-600" />;
      default:
        return <span className="w-6 h-6 text-center font-bold text-gray-500">#{rank}</span>;
    }
  };

  return (
    <Card className="p-6 bg-gradient-to-br from-gray-900 to-gray-950 border-amber-600/50">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-white flex items-center">
          <Trophy className="w-8 h-8 mr-3 text-amber-500" />
          Live Leaderboard
        </h2>
        <div className="flex gap-2">
          {(["daily", "weekly", "monthly"] as const).map((tf) => (
            <Button
              key={tf}
              variant={timeFrame === tf ? "default" : "outline"}
              size="sm"
              onClick={() => setTimeFrame(tf)}
              className={timeFrame === tf ? "bg-amber-600 hover:bg-amber-700" : ""}
            >
              {tf.charAt(0).toUpperCase() + tf.slice(1)}
            </Button>
          ))}
        </div>
      </div>

      {/* Top 3 Spotlight */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        {leaderboard.slice(0, 3).map((trader) => (
          <div
            key={trader.rank}
            className={`p-4 rounded-lg border ${
              trader.rank === 1
                ? "bg-gradient-to-br from-yellow-900/20 to-amber-900/20 border-yellow-600"
                : trader.rank === 2
                ? "bg-gradient-to-br from-gray-800/50 to-gray-900/50 border-gray-600"
                : "bg-gradient-to-br from-orange-900/20 to-amber-900/20 border-orange-700"
            }`}
          >
            <div className="flex items-center justify-between mb-2">
              {getRankIcon(trader.rank)}
              <span className="text-2xl">{trader.badge}</span>
            </div>
            <h3 className="font-bold text-white mb-1">{trader.username}</h3>
            <div className="text-2xl font-bold text-green-500 mb-2">
              +${trader.pnl.toLocaleString()}
            </div>
            <div className="flex items-center justify-between text-sm">
              <span className="text-gray-400">Win Rate</span>
              <span className="text-white font-semibold">{trader.winRate.toFixed(1)}%</span>
            </div>
            {trader.streak && (
              <Badge className="mt-2 bg-red-600/20 text-red-400 border-red-600">
                🔥 {trader.streak} Day Streak
              </Badge>
            )}
          </div>
        ))}
      </div>

      {/* Rest of Leaderboard */}
      <div className="space-y-2">
        {leaderboard.slice(3).map((trader) => (
          <div
            key={trader.rank}
            className="flex items-center justify-between p-3 bg-gray-900/50 rounded-lg hover:bg-gray-800/50 transition-colors"
          >
            <div className="flex items-center gap-4">
              <div className="w-8 text-center font-bold text-gray-500">#{trader.rank}</div>
              <div className="flex items-center gap-2">
                <span className="text-xl">{trader.badge}</span>
                <span className="font-semibold text-white">{trader.username}</span>
                {trader.streak && trader.streak > 5 && (
                  <Badge variant="outline" className="text-xs">
                    <Zap className="w-3 h-3 mr-1" />
                    {trader.streak}
                  </Badge>
                )}
              </div>
            </div>
            <div className="flex items-center gap-6">
              <div className="text-right">
                <div className="text-green-500 font-bold">+${trader.pnl.toLocaleString()}</div>
                <div className="text-xs text-gray-500">{trader.trades} trades</div>
              </div>
              <div className="text-right">
                <div className="text-white font-semibold">{trader.winRate.toFixed(1)}%</div>
                <div className="text-xs text-gray-500">Win Rate</div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Competition Info */}
      <div className="mt-6 p-4 bg-gradient-to-r from-amber-900/20 to-orange-900/20 rounded-lg border border-amber-700/50">
        <div className="flex items-center justify-between">
          <div>
            <h4 className="font-bold text-amber-400 flex items-center">
              <Star className="w-4 h-4 mr-2" />
              {timeFrame === "daily" ? "Daily" : timeFrame === "weekly" ? "Weekly" : "Monthly"} Competition
            </h4>
            <p className="text-sm text-gray-300 mt-1">
              Top 10 traders win exclusive NFTs and trading fee discounts!
            </p>
          </div>
          <div className="text-right">
            <div className="flex items-center text-amber-400">
              <Timer className="w-4 h-4 mr-1" />
              <span className="font-semibold">12:34:56</span>
            </div>
            <div className="text-xs text-gray-400">Time Remaining</div>
          </div>
        </div>
      </div>

      {/* Join Competition Button */}
      <Button className="w-full mt-4 bg-gradient-to-r from-amber-600 to-orange-600 hover:from-amber-700 hover:to-orange-700">
        <Users className="w-4 h-4 mr-2" />
        Join Competition & Win Prizes
      </Button>
    </Card>
  );
}