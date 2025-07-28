import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Progress } from '@/components/ui/progress';

const SpotTradingAdvanced: React.FC = () => {
  const [selectedPair, setSelectedPair] = useState('BTC/USDT');

  const marketStats = [
    { label: "24h Volume", value: "$2.1B", change: "+12.5%" },
    { label: "Market Cap", value: "$1.2T", change: "+3.2%" },
    { label: "Circulating Supply", value: "19.5M BTC", change: "0%" },
    { label: "All Time High", value: "$69,000", change: "-8.3%" }
  ];

  const spotOrders = [
    { id: 1, pair: "BTC/USDT", side: "BUY", type: "LIMIT", price: "62,500", amount: "0.5", filled: "20%", status: "OPEN" },
    { id: 2, pair: "ETH/USDT", side: "SELL", type: "MARKET", price: "3,412", amount: "2.0", filled: "100%", status: "FILLED" },
    { id: 3, pair: "SOL/USDT", side: "BUY", type: "LIMIT", price: "185", amount: "10", filled: "0%", status: "OPEN" }
  ];

  const tradingPairs = [
    { category: "USDT Markets", pairs: ["BTC/USDT", "ETH/USDT", "SOL/USDT", "XRP/USDT", "ADA/USDT", "AVAX/USDT"] },
    { category: "BTC Markets", pairs: ["ETH/BTC", "SOL/BTC", "XRP/BTC", "ADA/BTC", "LINK/BTC", "DOT/BTC"] },
    { category: "ETH Markets", pairs: ["SOL/ETH", "XRP/ETH", "LINK/ETH", "UNI/ETH", "AAVE/ETH", "SNX/ETH"] }
  ];

  const advancedOrderTypes = [
    { name: "Stop-Limit", description: "Trigger a limit order at a specific price", icon: "🎯" },
    { name: "OCO (One-Cancels-Other)", description: "Place two orders, one cancels the other", icon: "🔄" },
    { name: "Trailing Stop", description: "Dynamic stop that follows the market", icon: "📈" },
    { name: "Iceberg", description: "Hide large orders by splitting them", icon: "🧊" }
  ];

  return (
    <Card className="bg-gradient-to-br from-teal-900/40 to-cyan-900/40 border-2 border-teal-400/70 shadow-2xl shadow-teal-500/30">
      <CardHeader>
        <div className="text-center">
          <Badge className="bg-teal-600 text-white px-4 py-2 text-lg font-bold mb-4">
            🏪 ADVANCED SPOT EXCHANGE 🏪
          </Badge>
          <CardTitle className="text-3xl font-bold text-teal-200 mb-2">
            Professional Spot Trading Terminal
          </CardTitle>
          <p className="text-teal-100">
            Trade 500+ spot pairs with advanced order types and analytics
          </p>
        </div>
      </CardHeader>
      
      <CardContent className="space-y-6">
        {/* Market Statistics */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {marketStats.map((stat, index) => (
            <div
              key={index}
              className="bg-teal-800/30 border border-teal-400/50 rounded-lg p-4 text-center"
            >
              <div className="text-teal-200 text-2xl font-bold">{stat.value}</div>
              <div className="text-teal-300 text-sm mb-1">{stat.label}</div>
              <div className={`text-xs font-bold ${stat.change.startsWith('+') ? 'text-green-400' : stat.change === '0%' ? 'text-gray-400' : 'text-red-400'}`}>
                {stat.change}
              </div>
            </div>
          ))}
        </div>

        {/* Trading Pairs Selection */}
        <div>
          <h3 className="text-teal-200 font-bold text-xl mb-4">Trading Pairs</h3>
          <Tabs defaultValue="USDT Markets" className="w-full">
            <TabsList className="grid grid-cols-3 w-full mb-4">
              {tradingPairs.map((category) => (
                <TabsTrigger key={category.category} value={category.category}>
                  {category.category}
                </TabsTrigger>
              ))}
            </TabsList>
            {tradingPairs.map((category) => (
              <TabsContent key={category.category} value={category.category}>
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-2">
                  {category.pairs.map((pair) => (
                    <Button
                      key={pair}
                      variant={selectedPair === pair ? "default" : "outline"}
                      onClick={() => setSelectedPair(pair)}
                      className="bg-teal-700/50 hover:bg-teal-600/50 border-teal-400/50"
                    >
                      {pair}
                    </Button>
                  ))}
                </div>
              </TabsContent>
            ))}
          </Tabs>
        </div>

        {/* Advanced Order Types */}
        <div>
          <h3 className="text-teal-200 font-bold text-xl mb-4">Advanced Order Types</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {advancedOrderTypes.map((order, index) => (
              <div
                key={index}
                className="bg-teal-800/30 border border-teal-400/50 rounded-lg p-4 hover:bg-teal-700/30 transition-all cursor-pointer"
              >
                <div className="text-3xl mb-2 text-center">{order.icon}</div>
                <h4 className="text-teal-200 font-bold mb-1">{order.name}</h4>
                <p className="text-teal-300 text-sm">{order.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Open Orders */}
        <div>
          <h3 className="text-teal-200 font-bold text-xl mb-4">Open Spot Orders</h3>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="text-teal-300 text-sm">
                  <th className="text-left p-2">Pair</th>
                  <th className="text-left p-2">Side</th>
                  <th className="text-left p-2">Type</th>
                  <th className="text-left p-2">Price</th>
                  <th className="text-left p-2">Amount</th>
                  <th className="text-left p-2">Filled</th>
                  <th className="text-left p-2">Status</th>
                  <th className="text-left p-2">Action</th>
                </tr>
              </thead>
              <tbody>
                {spotOrders.map((order) => (
                  <tr key={order.id} className="border-t border-teal-400/20">
                    <td className="p-2 text-white">{order.pair}</td>
                    <td className="p-2">
                      <Badge className={order.side === 'BUY' ? 'bg-green-600' : 'bg-red-600'}>
                        {order.side}
                      </Badge>
                    </td>
                    <td className="p-2 text-teal-200">{order.type}</td>
                    <td className="p-2 text-white">${order.price}</td>
                    <td className="p-2 text-white">{order.amount}</td>
                    <td className="p-2">
                      <div className="flex items-center gap-2">
                        <Progress value={parseInt(order.filled)} className="w-16 h-2" />
                        <span className="text-teal-300 text-sm">{order.filled}</span>
                      </div>
                    </td>
                    <td className="p-2">
                      <Badge variant={order.status === 'FILLED' ? 'default' : 'outline'}>
                        {order.status}
                      </Badge>
                    </td>
                    <td className="p-2">
                      {order.status === 'OPEN' && (
                        <Button size="sm" variant="destructive" className="text-xs">
                          Cancel
                        </Button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Spot Trading Benefits */}
        <div className="bg-gradient-to-r from-teal-600/20 to-cyan-600/20 border border-teal-400/50 rounded-xl p-6">
          <h3 className="text-teal-200 font-bold text-xl mb-4 text-center">
            💎 Why Choose Our Spot Exchange?
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="text-center">
              <div className="text-teal-400 text-3xl font-bold">500+</div>
              <div className="text-teal-300">Trading Pairs</div>
              <div className="text-teal-200 text-sm mt-1">Most diverse selection</div>
            </div>
            <div className="text-center">
              <div className="text-teal-400 text-3xl font-bold">0.075%</div>
              <div className="text-teal-300">Maker Fee</div>
              <div className="text-teal-200 text-sm mt-1">Industry lowest fees</div>
            </div>
            <div className="text-center">
              <div className="text-teal-400 text-3xl font-bold">$50M+</div>
              <div className="text-teal-300">Daily Volume</div>
              <div className="text-teal-200 text-sm mt-1">Deep liquidity pools</div>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default SpotTradingAdvanced;