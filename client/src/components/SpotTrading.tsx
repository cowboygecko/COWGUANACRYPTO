import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import HelpTooltip from '@/components/HelpTooltip';
import { useQuery } from '@tanstack/react-query';
import { formatPrice } from '@shared/utils';
import type { Token } from '@shared/schema';

const SpotTrading: React.FC = () => {
  const [orderType, setOrderType] = useState('market');
  const [buyAmount, setBuyAmount] = useState('');
  const [sellAmount, setSellAmount] = useState('');
  const [limitPrice, setLimitPrice] = useState('');
  const [selectedPair, setSelectedPair] = useState('BTC/USDT');

  // Fetch real token prices
  const { data: tokens } = useQuery<Token[]>({ 
    queryKey: ['/api/tokens'],
    refetchInterval: 10000 // Refetch every 10 seconds for real-time updates
  });

  // Map western tokens to real trading pairs with current prices
  const getSpotPairs = () => {
    if (!tokens) return [];
    
    // Find specific tokens by their western names
    const btcToken = tokens.find(t => t.name === "Sheriff's Badge"); // BTC
    const ethToken = tokens.find(t => t.name === "Cowboy Boots"); // ETH
    const solToken = tokens.find(t => t.name === "Golden Lasso"); // SOL
    const xrpToken = tokens.find(t => t.name === "Desert Cactus"); // XRP
    
    return [
      { 
        pair: "BTC/USDT", 
        price: btcToken ? formatPrice(btcToken.currentPrice) : "$0",
        change: btcToken ? `${btcToken.priceChange24h >= 0 ? '+' : ''}${btcToken.priceChange24h.toFixed(2)}%` : "+0%",
        volume: btcToken ? `$${(btcToken.volume24h / 1000000).toFixed(1)}M` : "$0M",
        rawPrice: btcToken?.currentPrice || 0
      },
      { 
        pair: "ETH/USDT", 
        price: ethToken ? formatPrice(ethToken.currentPrice) : "$0",
        change: ethToken ? `${ethToken.priceChange24h >= 0 ? '+' : ''}${ethToken.priceChange24h.toFixed(2)}%` : "+0%",
        volume: ethToken ? `$${(ethToken.volume24h / 1000000).toFixed(1)}M` : "$0M",
        rawPrice: ethToken?.currentPrice || 0
      },
      { 
        pair: "SOL/USDT", 
        price: solToken ? formatPrice(solToken.currentPrice) : "$0",
        change: solToken ? `${solToken.priceChange24h >= 0 ? '+' : ''}${solToken.priceChange24h.toFixed(2)}%` : "+0%",
        volume: solToken ? `$${(solToken.volume24h / 1000000).toFixed(1)}M` : "$0M",
        rawPrice: solToken?.currentPrice || 0
      },
      { 
        pair: "XRP/USDT", 
        price: xrpToken ? formatPrice(xrpToken.currentPrice) : "$0",
        change: xrpToken ? `${xrpToken.priceChange24h >= 0 ? '+' : ''}${xrpToken.priceChange24h.toFixed(2)}%` : "+0%",
        volume: xrpToken ? `$${(xrpToken.volume24h / 1000000).toFixed(1)}M` : "$0M",
        rawPrice: xrpToken?.currentPrice || 0
      }
    ];
  };

  const spotPairs = getSpotPairs();

  // Get current selected pair's price
  const currentPair = spotPairs.find(p => p.pair === selectedPair);
  const currentPrice = currentPair?.rawPrice || 0;

  // Generate realistic order book based on current price
  const generateOrderBook = () => {
    if (!currentPrice) return { asks: [], bids: [] };
    
    const asks = [];
    const bids = [];
    
    // Generate asks (sell orders) above current price
    for (let i = 1; i <= 4; i++) {
      const price = currentPrice + (i * 0.001 * currentPrice); // 0.1% increments
      const amount = (Math.random() * 0.8 + 0.1).toFixed(3);
      const total = (price * parseFloat(amount)).toFixed(0);
      asks.push({
        price: price.toFixed(2).replace(/\B(?=(\d{3})+(?!\d))/g, ","),
        amount,
        total: total.replace(/\B(?=(\d{3})+(?!\d))/g, ",")
      });
    }
    
    // Generate bids (buy orders) below current price
    for (let i = 1; i <= 4; i++) {
      const price = currentPrice - (i * 0.001 * currentPrice); // 0.1% decrements
      const amount = (Math.random() * 0.8 + 0.1).toFixed(3);
      const total = (price * parseFloat(amount)).toFixed(0);
      bids.push({
        price: price.toFixed(2).replace(/\B(?=(\d{3})+(?!\d))/g, ","),
        amount,
        total: total.replace(/\B(?=(\d{3})+(?!\d))/g, ",")
      });
    }
    
    return { asks, bids };
  };

  const orderBook = generateOrderBook();

  // Generate recent trades based on current price
  const generateRecentTrades = () => {
    if (!currentPrice) return [];
    
    const trades = [];
    const now = new Date();
    
    for (let i = 0; i < 4; i++) {
      const time = new Date(now.getTime() - i * 2000); // 2 seconds apart
      const variance = (Math.random() - 0.5) * 0.002 * currentPrice; // 0.2% variance
      const price = currentPrice + variance;
      const amount = (Math.random() * 0.8 + 0.1).toFixed(3);
      const side = Math.random() > 0.5 ? "buy" : "sell";
      
      trades.push({
        time: time.toLocaleTimeString('en-US', { hour12: false }),
        price: price.toFixed(2).replace(/\B(?=(\d{3})+(?!\d))/g, ","),
        amount,
        side
      });
    }
    
    return trades;
  };
  
  const recentTrades = generateRecentTrades();

  return (
    <Card className="bg-gradient-to-br from-amber-900/40 via-orange-900/40 to-red-900/40 border-2 border-amber-400/70 shadow-2xl shadow-amber-500/30">
      <CardHeader>
        <div className="text-center">
          <Badge className="bg-gradient-to-r from-red-800 to-amber-700 text-white px-8 py-4 text-2xl font-black mb-4 shadow-2xl border-3 border-amber-600">
            🔫 GUNSLINGER SPOT MARKET 🔫
          </Badge>
          <CardTitle className="text-5xl font-black text-amber-100 mb-2 font-western uppercase tracking-wider">
            OUTLAW TRADING STRONGHOLD
          </CardTitle>
          <p className="text-amber-100 text-xl font-bold">
            Raw crypto power. No leverage. Pure domination.
          </p>
        </div>
      </CardHeader>
      
      <CardContent className="space-y-6">
        {/* Trading Pairs */}
        <div>
          <h3 className="text-amber-200 font-bold text-xl mb-4 flex items-center gap-2">
            <span className="text-2xl">💀</span> BATTLE PAIRS
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {spotPairs.map((pair, index) => (
              <div
                key={index}
                onClick={() => setSelectedPair(pair.pair)}
                className={`bg-gradient-to-br from-amber-800/30 to-orange-800/30 border-2 border-amber-400/50 rounded-lg p-4 hover:bg-amber-700/30 transition-all cursor-pointer transform hover:scale-105 ${
                  selectedPair === pair.pair ? 'ring-2 ring-amber-400 bg-amber-700/40' : ''
                }`}
              >
                <div className="text-white font-bold">{pair.pair}</div>
                <div className="text-amber-200 text-lg font-western">{pair.price}</div>
                <div className={`text-sm font-bold ${pair.change.startsWith('+') ? 'text-green-400' : 'text-red-400'}`}>
                  {pair.change}
                </div>
                <div className="text-amber-300 text-xs">Vol: {pair.volume}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Main Trading Interface */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Order Book */}
          <div className="bg-gradient-to-br from-amber-800/30 to-orange-800/30 border-2 border-amber-400/50 rounded-lg p-4">
            <h3 className="text-amber-200 font-bold text-xl mb-4 flex items-center gap-2 font-western">
              <span className="text-2xl">⚔️</span> WAR ORDERS - KILL OR BE KILLED
            </h3>
            
            {/* Asks */}
            <div className="space-y-1 mb-4">
              <div className="grid grid-cols-3 text-xs text-amber-300 mb-2 font-western">
                <span>Price</span>
                <span className="text-center">Amount</span>
                <span className="text-right">Total</span>
              </div>
              {orderBook.asks.map((ask, index) => (
                <div key={index} className="grid grid-cols-3 text-xs">
                  <span className="text-red-400">{ask.price}</span>
                  <span className="text-center text-gray-300">{ask.amount}</span>
                  <span className="text-right text-gray-300">{ask.total}</span>
                </div>
              ))}
            </div>

            {/* Current Price */}
            <div className="border-y-2 border-amber-400/50 py-2 mb-4 bg-gradient-to-r from-amber-900/20 to-orange-900/20">
              <div className="text-center">
                <div className="text-3xl font-bold text-amber-100 font-western">
                  {currentPair?.price || '$0'}
                </div>
                <div className={`text-sm ${currentPair?.change.startsWith('+') ? 'text-green-400' : 'text-red-400'}`}>
                  {currentPair?.change || '+0%'}
                </div>
              </div>
            </div>

            {/* Bids */}
            <div className="space-y-1">
              {orderBook.bids.map((bid, index) => (
                <div key={index} className="grid grid-cols-3 text-xs">
                  <span className="text-green-400">{bid.price}</span>
                  <span className="text-center text-gray-300">{bid.amount}</span>
                  <span className="text-right text-gray-300">{bid.total}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Trading Form */}
          <div className="bg-gradient-to-br from-amber-800/30 to-orange-800/30 border-2 border-amber-400/50 rounded-lg p-4">
            <Tabs defaultValue="buy" className="w-full">
              <TabsList className="grid w-full grid-cols-2 mb-4 bg-amber-900/50">
                <TabsTrigger value="buy" className="data-[state=active]:bg-green-700 font-western font-bold">⚔️ BUY</TabsTrigger>
                <TabsTrigger value="sell" className="data-[state=active]:bg-red-700 font-western font-bold">💀 SELL</TabsTrigger>
              </TabsList>

              <TabsContent value="buy" className="space-y-4">
                <div>
                  <Label className="text-amber-200 font-western">Order Type</Label>
                  <div className="grid grid-cols-2 gap-2 mt-2">
                    <Button
                      variant={orderType === 'market' ? 'default' : 'outline'}
                      onClick={() => setOrderType('market')}
                      className="bg-amber-700 hover:bg-amber-600 border-amber-400"
                    >
                      🏃 Market
                    </Button>
                    <Button
                      variant={orderType === 'limit' ? 'default' : 'outline'}
                      onClick={() => setOrderType('limit')}
                      className="bg-amber-700 hover:bg-amber-600 border-amber-400"
                    >
                      🎯 Limit
                    </Button>
                  </div>
                </div>

                {orderType === 'limit' && (
                  <div>
                    <div className="flex items-center gap-2 mb-2">
                      <Label className="text-amber-200 font-western">Limit Price</Label>
                      <HelpTooltip content="The maximum price you're willing to pay, partner" />
                    </div>
                    <Input
                      type="number"
                      value={limitPrice}
                      onChange={(e) => setLimitPrice(e.target.value)}
                      placeholder="Enter price"
                      className="bg-amber-900/50 border-amber-600 text-white placeholder-amber-400/50"
                    />
                  </div>
                )}

                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <Label className="text-amber-200 font-western">Amount (BTC)</Label>
                    <HelpTooltip content="How much digital gold you want to rustle up" />
                  </div>
                  <Input
                    type="number"
                    value={buyAmount}
                    onChange={(e) => setBuyAmount(e.target.value)}
                    placeholder="0.00"
                    className="bg-amber-900/50 border-amber-600 text-white placeholder-amber-400/50"
                  />
                  <div className="flex justify-between mt-2 text-xs">
                    <Button variant="ghost" size="sm" onClick={() => setBuyAmount('0.01')} className="text-amber-300 hover:text-amber-100">25%</Button>
                    <Button variant="ghost" size="sm" onClick={() => setBuyAmount('0.05')} className="text-amber-300 hover:text-amber-100">50%</Button>
                    <Button variant="ghost" size="sm" onClick={() => setBuyAmount('0.1')} className="text-amber-300 hover:text-amber-100">75%</Button>
                    <Button variant="ghost" size="sm" onClick={() => setBuyAmount('0.2')} className="text-amber-300 hover:text-amber-100">100%</Button>
                  </div>
                </div>

                <div className="bg-amber-900/30 border border-amber-400/30 rounded p-3 space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-amber-400">Total (USDT)</span>
                    <span className="text-amber-100 font-bold font-western">
                      ${buyAmount && currentPrice ? (parseFloat(buyAmount) * currentPrice).toFixed(2) : '0.00'}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-amber-400">Saloon Fee (0.1%)</span>
                    <span className="text-amber-100">
                      ${buyAmount && currentPrice ? (parseFloat(buyAmount) * currentPrice * 0.001).toFixed(2) : '0.00'}
                    </span>
                  </div>
                </div>

                <Button className="w-full bg-gradient-to-r from-green-700 to-emerald-700 hover:from-green-800 hover:to-emerald-800 text-white font-black text-xl py-5 font-western shadow-2xl">
                  STRIKE NOW - BUY ⚔️
                </Button>
              </TabsContent>

              <TabsContent value="sell" className="space-y-4">
                {/* Similar structure for sell tab */}
                <div>
                  <Label className="text-amber-200 font-western">Order Type</Label>
                  <div className="grid grid-cols-2 gap-2 mt-2">
                    <Button
                      variant={orderType === 'market' ? 'default' : 'outline'}
                      onClick={() => setOrderType('market')}
                      className="bg-amber-700 hover:bg-amber-600 border-amber-400"
                    >
                      🏃 Market
                    </Button>
                    <Button
                      variant={orderType === 'limit' ? 'default' : 'outline'}
                      onClick={() => setOrderType('limit')}
                      className="bg-amber-700 hover:bg-amber-600 border-amber-400"
                    >
                      🎯 Limit
                    </Button>
                  </div>
                </div>

                <div>
                  <Label className="text-amber-200 font-western">Amount (BTC)</Label>
                  <Input
                    type="number"
                    value={sellAmount}
                    onChange={(e) => setSellAmount(e.target.value)}
                    placeholder="0.00"
                    className="bg-amber-900/50 border-amber-600 text-white placeholder-amber-400/50"
                  />
                </div>

                <Button className="w-full bg-gradient-to-r from-red-700 to-orange-700 hover:from-red-800 hover:to-orange-800 text-white font-black text-xl py-5 font-western shadow-2xl">
                  EXECUTE SELL 💀
                </Button>
              </TabsContent>
            </Tabs>
          </div>

          {/* Recent Trades */}
          <div className="bg-gradient-to-br from-amber-800/30 to-orange-800/30 border-2 border-amber-400/50 rounded-lg p-4">
            <h3 className="text-amber-200 font-bold text-xl mb-4 flex items-center gap-2 font-western">
              <span className="text-2xl">🔥</span> BATTLEFIELD RECORDS
            </h3>
            <div className="space-y-1">
              <div className="grid grid-cols-3 text-xs text-amber-300 mb-2 font-western">
                <span>Time</span>
                <span className="text-center">Price</span>
                <span className="text-right">Amount</span>
              </div>
              {recentTrades.map((trade, index) => (
                <div key={index} className="grid grid-cols-3 text-xs">
                  <span className="text-gray-400">{trade.time}</span>
                  <span className={`text-center ${trade.side === 'buy' ? 'text-green-400' : 'text-red-400'}`}>
                    {trade.price}
                  </span>
                  <span className="text-right text-gray-300">{trade.amount}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Spot Trading Features */}
        <div className="bg-gradient-to-r from-amber-600/20 via-orange-600/20 to-red-600/20 border-2 border-amber-400/50 rounded-xl p-6">
          <h3 className="text-amber-200 font-bold text-xl mb-4 text-center font-western">
            💀 SPOT TRADING SUPREMACY 💀
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 text-center">
            <div>
              <div className="text-3xl mb-2">⚡</div>
              <div className="text-amber-200 font-bold font-western">LIGHTNING STRIKE</div>
              <div className="text-amber-300 text-sm font-bold">KILL BEFORE THEY BLINK</div>
            </div>
            <div>
              <div className="text-3xl mb-2">💰</div>
              <div className="text-amber-200 font-bold font-western">BLOOD TAX</div>
              <div className="text-amber-300 text-sm font-bold">0.1% - WARRIOR'S TRIBUTE</div>
            </div>
            <div>
              <div className="text-3xl mb-2">🛡️</div>
              <div className="text-amber-200 font-bold font-western">FORTRESS MODE</div>
              <div className="text-amber-300 text-sm font-bold">NO LEVERAGE, NO MERCY</div>
            </div>
            <div>
              <div className="text-3xl mb-2">🌙</div>
              <div className="text-amber-200 font-bold font-western">24/7 WARFARE</div>
              <div className="text-amber-300 text-sm font-bold">BATTLE NEVER SLEEPS</div>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default SpotTrading;