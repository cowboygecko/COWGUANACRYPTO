import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Progress } from '@/components/ui/progress';
import { useQuery } from '@tanstack/react-query';
import { formatPrice } from '@shared/utils';
import type { Token } from '@shared/schema';

const SpotTradingAdvanced: React.FC = () => {
  const [selectedPair, setSelectedPair] = useState('BTC/USDT');

  // Fetch real token prices
  const { data: tokens } = useQuery<Token[]>({ 
    queryKey: ['/api/tokens'],
    refetchInterval: 10000 // Refetch every 10 seconds for real-time updates
  });

  // Get specific token data
  const btcToken = tokens?.find(t => t.name === "Sheriff's Badge");
  const ethToken = tokens?.find(t => t.name === "Cowboy Boots");
  const solToken = tokens?.find(t => t.name === "Golden Lasso");
  const xrpToken = tokens?.find(t => t.name === "Desert Cactus");
  const adaToken = tokens?.find(t => t.name === "Outlaw's Bounty");
  const dogeToken = tokens?.find(t => t.name === "Wild Stallion");
  
  const marketStats = [
    { label: "24h Volume", value: btcToken ? `$${(btcToken.volume24h / 1000000000).toFixed(1)}B` : "$0B", change: btcToken ? `${btcToken.priceChange24h >= 0 ? '+' : ''}${btcToken.priceChange24h.toFixed(1)}%` : "+0%" },
    { label: "Market Cap", value: btcToken ? `$${(btcToken.currentPrice * 19500000 / 1000000000000).toFixed(1)}T` : "$0T", change: "+3.2%" },
    { label: "Circulating Supply", value: "19.5M BTC", change: "0%" },
    { label: "All Time High", value: "$69,000", change: "-8.3%" }
  ];

  const spotOrders = [
    { id: 1, pair: "BTC/USDT", side: "BUY", type: "LIMIT", price: btcToken ? btcToken.currentPrice.toFixed(0).replace(/\B(?=(\d{3})+(?!\d))/g, ",") : "0", amount: "0.5", filled: "20%", status: "OPEN" },
    { id: 2, pair: "ETH/USDT", side: "SELL", type: "MARKET", price: ethToken ? ethToken.currentPrice.toFixed(0).replace(/\B(?=(\d{3})+(?!\d))/g, ",") : "0", amount: "2.0", filled: "100%", status: "FILLED" },
    { id: 3, pair: "SOL/USDT", side: "BUY", type: "LIMIT", price: solToken ? solToken.currentPrice.toFixed(0).replace(/\B(?=(\d{3})+(?!\d))/g, ",") : "0", amount: "10", filled: "0%", status: "OPEN" },
    { id: 4, pair: "XRP/USDT", side: "SELL", type: "LIMIT", price: xrpToken ? xrpToken.currentPrice.toFixed(2).replace(/\B(?=(\d{3})+(?!\d))/g, ",") : "0", amount: "100", filled: "50%", status: "OPEN" },
    { id: 5, pair: "ADA/USDT", side: "BUY", type: "MARKET", price: adaToken ? adaToken.currentPrice.toFixed(3).replace(/\B(?=(\d{3})+(?!\d))/g, ",") : "0", amount: "50", filled: "100%", status: "FILLED" }
  ];

  const tradingPairs = [
    { category: "USDT Markets", pairs: ["BTC/USDT", "ETH/USDT", "SOL/USDT", "XRP/USDT", "ADA/USDT", "DOGE/USDT"] },
    { category: "BTC Markets", pairs: ["ETH/BTC", "SOL/BTC", "XRP/BTC", "ADA/BTC", "DOGE/BTC"] },
    { category: "ETH Markets", pairs: ["SOL/ETH", "XRP/ETH", "ADA/ETH", "DOGE/ETH"] }
  ];

  // Get current pair price
  const getCurrentPairPrice = () => {
    const [base] = selectedPair.split('/');
    switch(base) {
      case 'BTC': return btcToken ? formatPrice(btcToken.currentPrice) : '$0';
      case 'ETH': return ethToken ? formatPrice(ethToken.currentPrice) : '$0';
      case 'SOL': return solToken ? formatPrice(solToken.currentPrice) : '$0';
      case 'XRP': return xrpToken ? formatPrice(xrpToken.currentPrice) : '$0';
      case 'ADA': return adaToken ? formatPrice(adaToken.currentPrice) : '$0';
      case 'DOGE': return dogeToken ? formatPrice(dogeToken.currentPrice) : '$0';
      default: return '$0';
    }
  };

  const advancedOrderTypes = [
    { name: "Stop-Limit", description: "Trigger a limit order at a specific price", icon: "🎯" },
    { name: "OCO (One-Cancels-Other)", description: "Place two orders, one cancels the other", icon: "🔄" },
    { name: "Trailing Stop", description: "Dynamic stop that follows the market", icon: "📈" },
    { name: "Iceberg", description: "Hide large orders by splitting them", icon: "🧊" }
  ];

  return (
    <Card className="bg-gradient-to-br from-amber-900/40 via-orange-900/40 to-red-900/40 border-3 border-amber-500/70 shadow-2xl shadow-amber-500/30">
      <CardHeader>
        <div className="text-center">
          <Badge className="bg-gradient-to-r from-red-900 via-amber-800 to-orange-900 text-white px-8 py-4 text-2xl font-black mb-4 shadow-2xl border-3 border-amber-600">
            💀 OUTLAW EXCHANGE FORTRESS 💀
          </Badge>
          <CardTitle className="text-5xl font-black text-amber-100 mb-2 font-western uppercase tracking-wider">
            WARLORD'S TRADING COMMAND
          </CardTitle>
          <p className="text-amber-100 text-xl font-bold">
            500+ battlegrounds. No prisoners. Only victors survive.
          </p>
        </div>
      </CardHeader>
      
      <CardContent className="space-y-6">
        {/* Market Statistics */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {marketStats.map((stat, index) => (
            <div
              key={index}
              className="bg-gradient-to-br from-amber-800/30 to-orange-800/30 border-2 border-amber-400/50 rounded-lg p-4 text-center transform hover:scale-105 transition-all"
            >
              <div className="text-amber-100 text-2xl font-bold font-western">{stat.value}</div>
              <div className="text-amber-300 text-sm mb-1">{stat.label}</div>
              <div className={`text-xs font-bold ${stat.change.startsWith('+') ? 'text-green-400' : stat.change === '0%' ? 'text-gray-400' : 'text-red-400'}`}>
                {stat.change}
              </div>
            </div>
          ))}
        </div>

        {/* Current Selected Pair Price */}
        <div className="bg-gradient-to-r from-amber-600/20 via-orange-600/20 to-red-600/20 border-2 border-amber-400/50 rounded-xl p-4 text-center">
          <div className="text-amber-300 text-lg font-bold mb-2">CURRENT BATTLEGROUND</div>
          <div className="text-3xl font-black text-amber-100 font-western">{selectedPair}</div>
          <div className="text-4xl font-black text-amber-100 mt-2">{getCurrentPairPrice()}</div>
        </div>

        {/* Trading Pairs Selection */}
        <div>
          <h3 className="text-amber-200 font-bold text-xl mb-4 flex items-center gap-2 font-western">
            <span className="text-2xl">⚔️</span> COMBAT ZONES
          </h3>
          <Tabs defaultValue="USDT Markets" className="w-full">
            <TabsList className="grid grid-cols-3 w-full mb-4 bg-amber-900/50">
              {tradingPairs.map((category) => (
                <TabsTrigger key={category.category} value={category.category} className="font-western">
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
                      className="bg-amber-700/50 hover:bg-amber-600/50 border-amber-400/50 text-amber-100"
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
          <h3 className="text-amber-200 font-bold text-xl mb-4 flex items-center gap-2 font-western">
            <span className="text-2xl">🔥</span> WARRIOR TACTICS
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {advancedOrderTypes.map((order, index) => (
              <div
                key={index}
                className="bg-gradient-to-br from-amber-800/30 to-orange-800/30 border-2 border-amber-400/50 rounded-lg p-4 hover:bg-amber-700/30 transition-all cursor-pointer transform hover:scale-105"
              >
                <div className="text-3xl mb-2 text-center">{order.icon}</div>
                <h4 className="text-amber-200 font-bold mb-1 font-western">{order.name}</h4>
                <p className="text-amber-300 text-sm">{order.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Open Orders */}
        <div>
          <h3 className="text-amber-200 font-bold text-xl mb-4 flex items-center gap-2 font-western">
            <span className="text-2xl">📜</span> BATTLE LEDGER
          </h3>
          <div className="overflow-x-auto bg-amber-900/20 rounded-lg p-2">
            <table className="w-full">
              <thead>
                <tr className="text-amber-300 text-sm font-western">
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
                  <tr key={order.id} className="border-t border-amber-400/20">
                    <td className="p-2 text-amber-100">{order.pair}</td>
                    <td className="p-2">
                      <Badge className={order.side === 'BUY' ? 'bg-gradient-to-r from-green-600 to-emerald-600' : 'bg-gradient-to-r from-red-600 to-orange-600'}>
                        {order.side}
                      </Badge>
                    </td>
                    <td className="p-2 text-amber-200">{order.type}</td>
                    <td className="p-2 text-amber-100 font-western">${order.price}</td>
                    <td className="p-2 text-amber-100">{order.amount}</td>
                    <td className="p-2">
                      <div className="flex items-center gap-2">
                        <Progress value={parseInt(order.filled)} className="w-16 h-2 bg-amber-900" />
                        <span className="text-amber-300 text-sm">{order.filled}</span>
                      </div>
                    </td>
                    <td className="p-2">
                      <Badge variant={order.status === 'FILLED' ? 'default' : 'outline'} className="border-amber-400">
                        {order.status}
                      </Badge>
                    </td>
                    <td className="p-2">
                      {order.status === 'OPEN' && (
                        <Button size="sm" variant="destructive" className="text-xs bg-red-700 hover:bg-red-600">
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
        <div className="bg-gradient-to-r from-amber-600/20 via-orange-600/20 to-red-600/20 border-2 border-amber-400/50 rounded-xl p-6">
          <h3 className="text-amber-200 font-bold text-xl mb-4 text-center font-western">
            💀 WHY WARRIORS CHOOSE US 💀
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="text-center">
              <div className="text-amber-400 text-3xl font-bold font-western">500+</div>
              <div className="text-amber-300 font-western">Trading Pairs</div>
              <div className="text-amber-200 text-sm mt-1 font-bold">ARSENAL OF CHAMPIONS</div>
            </div>
            <div className="text-center">
              <div className="text-amber-400 text-3xl font-bold font-western">0.075%</div>
              <div className="text-amber-300 font-western">Maker Fee</div>
              <div className="text-amber-200 text-sm mt-1 font-bold">BLOOD MONEY DISCOUNT</div>
            </div>
            <div className="text-center">
              <div className="text-amber-400 text-3xl font-bold font-western">$50M+</div>
              <div className="text-amber-300 font-western">Daily Volume</div>
              <div className="text-amber-200 text-sm mt-1 font-bold">INFINITE WAR CHEST</div>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default SpotTradingAdvanced;