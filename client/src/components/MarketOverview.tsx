import { useQuery } from "@tanstack/react-query";
import { Card } from "@/components/ui/card";
import { TrendingUp, TrendingDown, Activity, BarChart3, Users, Zap } from "lucide-react";

export function MarketOverview() {
  const { data: tokens } = useQuery({
    queryKey: ["/api/tokens"],
    refetchInterval: 10000,
  });

  const { data: marketActivities } = useQuery({
    queryKey: ["/api/market-activities"],
    refetchInterval: 5000,
  });

  // Calculate market statistics
  const marketStats = tokens ? {
    totalMarketCap: tokens.reduce((sum: number, t: any) => sum + (t.currentPrice * 1000000), 0), // Simulated market cap
    totalVolume24h: tokens.reduce((sum: number, t: any) => sum + t.volume24h, 0),
    totalOpenInterest: tokens.reduce((sum: number, t: any) => sum + t.openInterest, 0),
    dominantToken: tokens.reduce((max: any, t: any) => t.volume24h > (max?.volume24h || 0) ? t : max, null),
    gainers: tokens.filter((t: any) => t.priceChange24h > 0).sort((a: any, b: any) => b.priceChange24h - a.priceChange24h).slice(0, 3),
    losers: tokens.filter((t: any) => t.priceChange24h < 0).sort((a: any, b: any) => a.priceChange24h - b.priceChange24h).slice(0, 3),
  } : null;

  return (
    <div className="space-y-6">
      {/* Global Market Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="p-6 bg-gradient-to-br from-gray-900 to-gray-950 border-gray-800">
          <div className="flex items-center justify-between mb-2">
            <h3 className="text-sm font-medium text-gray-400">Total Market Cap</h3>
            <BarChart3 className="w-5 h-5 text-amber-500" />
          </div>
          <div className="text-2xl font-bold text-white">
            ${marketStats?.totalMarketCap.toLocaleString()}
          </div>
          <p className="text-xs text-gray-500 mt-1">Across all listed tokens</p>
        </Card>

        <Card className="p-6 bg-gradient-to-br from-gray-900 to-gray-950 border-gray-800">
          <div className="flex items-center justify-between mb-2">
            <h3 className="text-sm font-medium text-gray-400">24h Volume</h3>
            <Activity className="w-5 h-5 text-green-500" />
          </div>
          <div className="text-2xl font-bold text-white">
            ${marketStats?.totalVolume24h.toLocaleString()}
          </div>
          <p className="text-xs text-gray-500 mt-1">Total trading volume</p>
        </Card>

        <Card className="p-6 bg-gradient-to-br from-gray-900 to-gray-950 border-gray-800">
          <div className="flex items-center justify-between mb-2">
            <h3 className="text-sm font-medium text-gray-400">Open Interest</h3>
            <Zap className="w-5 h-5 text-purple-500" />
          </div>
          <div className="text-2xl font-bold text-white">
            ${marketStats?.totalOpenInterest.toLocaleString()}
          </div>
          <p className="text-xs text-gray-500 mt-1">Active derivative positions</p>
        </Card>

        <Card className="p-6 bg-gradient-to-br from-gray-900 to-gray-950 border-gray-800">
          <div className="flex items-center justify-between mb-2">
            <h3 className="text-sm font-medium text-gray-400">Active Traders</h3>
            <Users className="w-5 h-5 text-blue-500" />
          </div>
          <div className="text-2xl font-bold text-white">
            {marketActivities?.length || 0}
          </div>
          <p className="text-xs text-gray-500 mt-1">In the last 24 hours</p>
        </Card>
      </div>

      {/* Top Gainers and Losers */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Top Gainers */}
        <Card className="p-6 bg-gray-950 border-gray-800">
          <h3 className="text-lg font-bold text-white mb-4 flex items-center">
            <TrendingUp className="w-5 h-5 text-green-500 mr-2" />
            Top Gainers (24h)
          </h3>
          <div className="space-y-3">
            {marketStats?.gainers.map((token: any, index: number) => (
              <div key={token.id} className="flex items-center justify-between p-3 bg-gray-900 rounded-lg">
                <div className="flex items-center">
                  <div className="text-lg font-bold text-gray-400 mr-3">#{index + 1}</div>
                  <div>
                    <div className="font-semibold text-white">{token.symbol}</div>
                    <div className="text-xs text-gray-400">{token.name}</div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-white">${token.currentPrice.toFixed(2)}</div>
                  <div className="text-green-500 font-semibold">
                    +{token.priceChange24h.toFixed(2)}%
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Card>

        {/* Top Losers */}
        <Card className="p-6 bg-gray-950 border-gray-800">
          <h3 className="text-lg font-bold text-white mb-4 flex items-center">
            <TrendingDown className="w-5 h-5 text-red-500 mr-2" />
            Top Losers (24h)
          </h3>
          <div className="space-y-3">
            {marketStats?.losers.map((token: any, index: number) => (
              <div key={token.id} className="flex items-center justify-between p-3 bg-gray-900 rounded-lg">
                <div className="flex items-center">
                  <div className="text-lg font-bold text-gray-400 mr-3">#{index + 1}</div>
                  <div>
                    <div className="font-semibold text-white">{token.symbol}</div>
                    <div className="text-xs text-gray-400">{token.name}</div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-white">${token.currentPrice.toFixed(2)}</div>
                  <div className="text-red-500 font-semibold">
                    {token.priceChange24h.toFixed(2)}%
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* Recent Market Activity */}
      <Card className="p-6 bg-gray-950 border-gray-800">
        <h3 className="text-lg font-bold text-white mb-4">Recent Market Activity</h3>
        <div className="space-y-2 max-h-96 overflow-y-auto">
          {marketActivities?.slice(0, 20).map((activity: any) => {
            const token = tokens?.find((t: any) => t.id === activity.tokenId);
            return (
              <div key={activity.id} className="flex items-center justify-between p-3 bg-gray-900 rounded-lg hover:bg-gray-800 transition-colors">
                <div className="flex items-center space-x-3">
                  <div className={`w-2 h-2 rounded-full ${
                    activity.type === "LONG" ? "bg-green-500" : 
                    activity.type === "SHORT" ? "bg-red-500" : 
                    "bg-yellow-500"
                  }`} />
                  <div>
                    <div className="text-sm text-white">
                      {activity.type === "LIQUIDATION" ? "Liquidation" : `${activity.type} Position`}
                    </div>
                    <div className="text-xs text-gray-400">
                      {token?.symbol} • {new Date(activity.timestamp).toLocaleTimeString()}
                    </div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-sm text-white">${activity.value.toFixed(2)}</div>
                  <div className="text-xs text-gray-400">
                    {activity.size.toFixed(4)} @ ${activity.price.toFixed(2)}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </Card>
    </div>
  );
}