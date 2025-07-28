import { Card } from "@/components/ui/card";
import { Globe, TrendingUp, TrendingDown, DollarSign, Users, Activity, Zap } from "lucide-react";
import { PieChart, Pie, Cell, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";

export function GlobalCryptoData() {
  // Global market data
  const globalStats = {
    totalMarketCap: 4532789123456,
    total24hVolume: 187654321098,
    btcDominance: 52.3,
    ethDominance: 16.8,
    totalCryptos: 23498,
    totalExchanges: 742,
    fearGreedIndex: 75,
    altcoinSeason: 68,
  };

  // Market dominance data
  const dominanceData = [
    { name: "Bitcoin", value: 52.3, color: "#f7931a" },
    { name: "Ethereum", value: 16.8, color: "#627eea" },
    { name: "Stablecoins", value: 8.2, color: "#26a17b" },
    { name: "BNB", value: 3.4, color: "#f3ba2f" },
    { name: "Solana", value: 2.8, color: "#00d4ff" },
    { name: "Others", value: 16.5, color: "#9ca3af" },
  ];

  // Top gainers/losers
  const topMovers = {
    gainers: [
      { symbol: "PEPE", change: 156.8, price: 0.00002341 },
      { symbol: "BONK", change: 98.4, price: 0.00003876 },
      { symbol: "WIF", change: 87.2, price: 3.45 },
      { symbol: "FLOKI", change: 76.5, price: 0.0002145 },
      { symbol: "SHIB", change: 65.3, price: 0.00002987 },
    ],
    losers: [
      { symbol: "LUNA2", change: -45.6, price: 0.98 },
      { symbol: "FTT", change: -38.2, price: 2.34 },
      { symbol: "CRO", change: -28.9, price: 0.087 },
      { symbol: "ALGO", change: -24.5, price: 0.234 },
      { symbol: "SAND", change: -22.1, price: 0.567 },
    ],
  };

  // Market sentiment indicators
  const sentimentData = [
    { metric: "Fear & Greed", value: globalStats.fearGreedIndex, color: "#10b981" },
    { metric: "Altcoin Season", value: globalStats.altcoinSeason, color: "#f59e0b" },
    { metric: "Market Strength", value: 82, color: "#3b82f6" },
    { metric: "Volatility Index", value: 35, color: "#ef4444" },
  ];

  return (
    <div className="space-y-6">
      {/* Global Market Overview */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="p-6 bg-gradient-to-br from-blue-900/20 to-purple-900/20 border-blue-700">
          <div className="flex items-center justify-between mb-2">
            <h3 className="text-sm font-medium text-gray-400">Total Market Cap</h3>
            <Globe className="w-5 h-5 text-blue-500" />
          </div>
          <div className="text-2xl font-bold text-white">
            ${(globalStats.totalMarketCap / 1e12).toFixed(2)}T
          </div>
          <div className="text-xs text-green-500 mt-1">+5.8% (24h)</div>
        </Card>

        <Card className="p-6 bg-gradient-to-br from-green-900/20 to-emerald-900/20 border-green-700">
          <div className="flex items-center justify-between mb-2">
            <h3 className="text-sm font-medium text-gray-400">24h Volume</h3>
            <Activity className="w-5 h-5 text-green-500" />
          </div>
          <div className="text-2xl font-bold text-white">
            ${(globalStats.total24hVolume / 1e9).toFixed(1)}B
          </div>
          <div className="text-xs text-green-500 mt-1">+12.3% (24h)</div>
        </Card>

        <Card className="p-6 bg-gradient-to-br from-orange-900/20 to-amber-900/20 border-orange-700">
          <div className="flex items-center justify-between mb-2">
            <h3 className="text-sm font-medium text-gray-400">Total Cryptos</h3>
            <DollarSign className="w-5 h-5 text-orange-500" />
          </div>
          <div className="text-2xl font-bold text-white">
            {globalStats.totalCryptos.toLocaleString()}
          </div>
          <div className="text-xs text-gray-500 mt-1">{globalStats.totalExchanges} exchanges</div>
        </Card>

        <Card className="p-6 bg-gradient-to-br from-purple-900/20 to-pink-900/20 border-purple-700">
          <div className="flex items-center justify-between mb-2">
            <h3 className="text-sm font-medium text-gray-400">Fear & Greed</h3>
            <Zap className="w-5 h-5 text-yellow-500" />
          </div>
          <div className="text-2xl font-bold text-green-500">
            {globalStats.fearGreedIndex}
          </div>
          <div className="text-xs text-gray-500 mt-1">Extreme Greed</div>
        </Card>
      </div>

      {/* Market Dominance Chart */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="p-6 bg-gray-950 border-gray-800">
          <h3 className="text-lg font-bold text-white mb-4">Market Dominance</h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={dominanceData}
                cx="50%"
                cy="50%"
                innerRadius={80}
                outerRadius={120}
                paddingAngle={2}
                dataKey="value"
              >
                {dominanceData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip formatter={(value: any) => `${value}%`} />
            </PieChart>
          </ResponsiveContainer>
          <div className="grid grid-cols-2 gap-2 mt-4">
            {dominanceData.map((item) => (
              <div key={item.name} className="flex items-center justify-between text-sm">
                <div className="flex items-center">
                  <div className="w-3 h-3 rounded-full mr-2" style={{ backgroundColor: item.color }} />
                  <span className="text-gray-400">{item.name}</span>
                </div>
                <span className="text-white font-semibold">{item.value}%</span>
              </div>
            ))}
          </div>
        </Card>

        {/* Market Sentiment */}
        <Card className="p-6 bg-gray-950 border-gray-800">
          <h3 className="text-lg font-bold text-white mb-4">Market Sentiment</h3>
          <div className="space-y-4">
            {sentimentData.map((item) => (
              <div key={item.metric}>
                <div className="flex justify-between mb-2">
                  <span className="text-sm text-gray-400">{item.metric}</span>
                  <span className="text-sm font-semibold text-white">{item.value}/100</span>
                </div>
                <div className="w-full bg-gray-800 rounded-full h-2">
                  <div 
                    className="h-2 rounded-full transition-all duration-500"
                    style={{ width: `${item.value}%`, backgroundColor: item.color }}
                  />
                </div>
              </div>
            ))}
          </div>
          <div className="mt-6 p-4 bg-gray-900 rounded-lg">
            <h4 className="text-sm font-semibold text-amber-400 mb-2">Market Analysis</h4>
            <p className="text-sm text-gray-300">
              The market is showing strong bullish sentiment with extreme greed levels. 
              Bitcoin dominance is holding above 50%, indicating institutional interest. 
              Consider taking profits on leveraged positions.
            </p>
          </div>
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
            {topMovers.gainers.map((token, index) => (
              <div key={token.symbol} className="flex items-center justify-between p-3 bg-gray-900 rounded-lg hover:bg-gray-800 transition-colors">
                <div className="flex items-center">
                  <div className="text-lg font-bold text-gray-400 mr-3">#{index + 1}</div>
                  <div>
                    <div className="font-semibold text-white">{token.symbol}</div>
                    <div className="text-xs text-gray-400">${token.price.toFixed(8)}</div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-green-500 font-bold text-lg">+{token.change}%</div>
                  <div className="text-xs text-gray-400">🔥 Hot</div>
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
            {topMovers.losers.map((token, index) => (
              <div key={token.symbol} className="flex items-center justify-between p-3 bg-gray-900 rounded-lg hover:bg-gray-800 transition-colors">
                <div className="flex items-center">
                  <div className="text-lg font-bold text-gray-400 mr-3">#{index + 1}</div>
                  <div>
                    <div className="font-semibold text-white">{token.symbol}</div>
                    <div className="text-xs text-gray-400">${token.price.toFixed(8)}</div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-red-500 font-bold text-lg">{token.change}%</div>
                  <div className="text-xs text-gray-400">❄️ Cold</div>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* Market Health Indicators */}
      <Card className="p-6 bg-gradient-to-r from-gray-900 to-gray-950 border-gray-800">
        <h3 className="text-lg font-bold text-white mb-4">Market Health Indicators</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="text-center p-4 bg-gray-800/50 rounded-lg">
            <div className="text-3xl mb-2">🟢</div>
            <div className="text-sm text-gray-400">Network Status</div>
            <div className="text-white font-semibold">Healthy</div>
          </div>
          <div className="text-center p-4 bg-gray-800/50 rounded-lg">
            <div className="text-3xl mb-2">⚡</div>
            <div className="text-sm text-gray-400">Gas Fees</div>
            <div className="text-white font-semibold">Low</div>
          </div>
          <div className="text-center p-4 bg-gray-800/50 rounded-lg">
            <div className="text-3xl mb-2">🔥</div>
            <div className="text-sm text-gray-400">DeFi TVL</div>
            <div className="text-white font-semibold">$156B</div>
          </div>
          <div className="text-center p-4 bg-gray-800/50 rounded-lg">
            <div className="text-3xl mb-2">🚀</div>
            <div className="text-sm text-gray-400">NFT Volume</div>
            <div className="text-white font-semibold">$2.3B</div>
          </div>
        </div>
      </Card>
    </div>
  );
}