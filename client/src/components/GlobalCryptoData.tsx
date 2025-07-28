import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';

const GlobalCryptoData: React.FC = () => {
  const globalStats = [
    { label: "Total Market Cap", value: "$2.47T", change: "+3.2%" },
    { label: "24h Volume", value: "$127.8B", change: "+12.5%" },
    { label: "Active Cryptocurrencies", value: "13,847", change: "+2.1%" },
    { label: "DeFi TVL", value: "$47.2B", change: "+8.7%" }
  ];

  const topGainers = [
    { name: "Solana", symbol: "SOL", price: "$187.45", change: "+15.3%" },
    { name: "Avalanche", symbol: "AVAX", price: "$35.67", change: "+12.8%" },
    { name: "Polygon", symbol: "MATIC", price: "$0.89", change: "+11.2%" },
    { name: "Chainlink", symbol: "LINK", price: "$14.23", change: "+9.8%" }
  ];

  const topLosers = [
    { name: "Terra Classic", symbol: "LUNC", price: "$0.000089", change: "-8.2%" },
    { name: "Celsius", symbol: "CEL", price: "$0.34", change: "-6.5%" },
    { name: "Internet Computer", symbol: "ICP", price: "$12.45", change: "-5.9%" },
    { name: "Filecoin", symbol: "FIL", price: "$6.78", change: "-4.8%" }
  ];

  return (
    <Card className="bg-gradient-to-br from-indigo-900/40 to-purple-900/40 border-2 border-indigo-400/70 shadow-2xl shadow-indigo-500/30">
      <CardHeader>
        <div className="text-center">
          <Badge className="bg-indigo-600 text-white px-4 py-2 text-lg font-bold mb-4">
            🌍 GLOBAL CRYPTO DATA 🌍
          </Badge>
          <CardTitle className="text-3xl font-bold text-indigo-200 mb-2">
            Real-Time Market Overview
          </CardTitle>
          <p className="text-indigo-100">
            Complete picture of the cryptocurrency ecosystem
          </p>
        </div>
      </CardHeader>
      
      <CardContent className="space-y-6">
        {/* Global Market Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {globalStats.map((stat, index) => (
            <div
              key={index}
              className="bg-indigo-800/30 border border-indigo-400/50 rounded-lg p-4 text-center"
            >
              <div className="text-indigo-200 text-2xl font-bold">{stat.value}</div>
              <div className="text-indigo-300 text-sm mb-2">{stat.label}</div>
              <div className={`text-sm font-bold ${stat.change.startsWith('+') ? 'text-green-400' : 'text-red-400'}`}>
                {stat.change}
              </div>
            </div>
          ))}
        </div>

        {/* Market Dominance */}
        <div className="bg-indigo-800/30 border border-indigo-400/50 rounded-xl p-6">
          <h3 className="text-indigo-200 font-bold text-xl mb-4 text-center">
            📊 Market Dominance
          </h3>
          <div className="space-y-3">
            <div className="flex justify-between items-center">
              <span className="text-indigo-200">Bitcoin (BTC)</span>
              <span className="text-orange-400 font-bold">52.3%</span>
            </div>
            <Progress value={52.3} className="h-2" />
            
            <div className="flex justify-between items-center">
              <span className="text-indigo-200">Ethereum (ETH)</span>
              <span className="text-blue-400 font-bold">17.8%</span>
            </div>
            <Progress value={17.8} className="h-2" />
            
            <div className="flex justify-between items-center">
              <span className="text-indigo-200">Others</span>
              <span className="text-gray-400 font-bold">29.9%</span>
            </div>
            <Progress value={29.9} className="h-2" />
          </div>
        </div>

        {/* Top Gainers & Losers */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Top Gainers */}
          <div>
            <h3 className="text-green-400 font-bold text-xl mb-4 flex items-center gap-2">
              🚀 Top Gainers (24h)
            </h3>
            <div className="space-y-3">
              {topGainers.map((token, index) => (
                <div
                  key={index}
                  className="bg-green-800/20 border border-green-400/50 rounded-lg p-3 flex justify-between items-center"
                >
                  <div>
                    <div className="text-white font-bold">{token.symbol}</div>
                    <div className="text-gray-300 text-sm">{token.name}</div>
                  </div>
                  <div className="text-right">
                    <div className="text-white font-bold">{token.price}</div>
                    <div className="text-green-400 font-bold">{token.change}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Top Losers */}
          <div>
            <h3 className="text-red-400 font-bold text-xl mb-4 flex items-center gap-2">
              📉 Top Losers (24h)
            </h3>
            <div className="space-y-3">
              {topLosers.map((token, index) => (
                <div
                  key={index}
                  className="bg-red-800/20 border border-red-400/50 rounded-lg p-3 flex justify-between items-center"
                >
                  <div>
                    <div className="text-white font-bold">{token.symbol}</div>
                    <div className="text-gray-300 text-sm">{token.name}</div>
                  </div>
                  <div className="text-right">
                    <div className="text-white font-bold">{token.price}</div>
                    <div className="text-red-400 font-bold">{token.change}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Market Health Indicators */}
        <div className="bg-gradient-to-r from-indigo-600/20 to-purple-600/20 border border-indigo-400/50 rounded-xl p-6">
          <h3 className="text-indigo-200 font-bold text-xl mb-4 text-center">
            💊 Market Health Indicators
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
            <div>
              <div className="text-green-400 text-2xl font-bold">Healthy</div>
              <div className="text-green-300 text-sm">Market Structure</div>
            </div>
            <div>
              <div className="text-yellow-400 text-2xl font-bold">Moderate</div>
              <div className="text-yellow-300 text-sm">Volatility</div>
            </div>
            <div>
              <div className="text-green-400 text-2xl font-bold">Strong</div>
              <div className="text-green-300 text-sm">Volume Flow</div>
            </div>
            <div>
              <div className="text-green-400 text-2xl font-bold">Bullish</div>
              <div className="text-green-300 text-sm">Momentum</div>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default GlobalCryptoData;