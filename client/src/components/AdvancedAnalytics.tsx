import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';

const AdvancedAnalytics: React.FC = () => {
  const metrics = [
    { label: "Fear & Greed Index", value: 72, color: "text-green-400", bg: "bg-green-500/20" },
    { label: "Market Dominance BTC", value: 54.2, color: "text-orange-400", bg: "bg-orange-500/20" },
    { label: "DeFi TVL", value: "$47.2B", color: "text-blue-400", bg: "bg-blue-500/20" },
    { label: "Active Addresses", value: "1.2M", color: "text-purple-400", bg: "bg-purple-500/20" }
  ];

  const topMovers = [
    { symbol: "SOL", change: 15.3, price: 187.45 },
    { symbol: "AVAX", change: 12.8, price: 35.67 },
    { symbol: "LINK", change: -8.2, price: 14.23 },
    { symbol: "UNI", change: -5.4, price: 7.89 }
  ];

  return (
    <Card className="bg-gradient-to-br from-purple-900/40 to-blue-900/40 border-2 border-purple-400/70 shadow-2xl shadow-purple-500/30">
      <CardHeader>
        <CardTitle className="text-purple-200 text-2xl font-bold flex items-center gap-3">
          <span className="text-3xl">📊</span>
          Advanced Market Analytics
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Key Metrics */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {metrics.map((metric, index) => (
            <div key={index} className={`${metric.bg} border border-purple-400/50 rounded-lg p-4 text-center`}>
              <div className={`text-2xl font-bold ${metric.color}`}>
                {typeof metric.value === 'number' ? metric.value : metric.value}
              </div>
              <div className="text-purple-200 text-sm">{metric.label}</div>
              {typeof metric.value === 'number' && (
                <Progress value={metric.value} className="mt-2 h-1" />
              )}
            </div>
          ))}
        </div>

        {/* Top Movers */}
        <div>
          <h3 className="text-purple-200 font-bold text-lg mb-3">24h Top Movers</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {topMovers.map((token, index) => (
              <div key={index} className="bg-purple-800/30 border border-purple-400/50 rounded-lg p-3">
                <div className="text-white font-bold">{token.symbol}</div>
                <div className="text-gray-300 text-sm">${token.price}</div>
                <div className={`text-sm font-bold ${token.change >= 0 ? 'text-green-400' : 'text-red-400'}`}>
                  {token.change >= 0 ? '+' : ''}{token.change}%
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Market Sentiment */}
        <div className="bg-gradient-to-r from-purple-600/20 to-blue-600/20 border border-purple-400/50 rounded-xl p-4">
          <h3 className="text-purple-200 font-bold text-lg mb-3">Live Market Sentiment</h3>
          <div className="flex justify-between items-center">
            <div className="text-center">
              <div className="text-green-400 text-2xl font-bold">68%</div>
              <div className="text-green-300 text-sm">Bullish</div>
            </div>
            <div className="text-center">
              <div className="text-gray-400 text-2xl font-bold">20%</div>
              <div className="text-gray-300 text-sm">Neutral</div>
            </div>
            <div className="text-center">
              <div className="text-red-400 text-2xl font-bold">12%</div>
              <div className="text-red-300 text-sm">Bearish</div>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default AdvancedAnalytics;