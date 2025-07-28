import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import HelpTooltip from '@/components/HelpTooltip';

const SpotTrading: React.FC = () => {
  const [orderType, setOrderType] = useState('market');
  const [buyAmount, setBuyAmount] = useState('');
  const [sellAmount, setSellAmount] = useState('');
  const [limitPrice, setLimitPrice] = useState('');

  const spotPairs = [
    { pair: "BTC/USDT", price: "$63,245", change: "+2.3%", volume: "$2.1B" },
    { pair: "ETH/USDT", price: "$3,412", change: "+3.7%", volume: "$987M" },
    { pair: "SOL/USDT", price: "$187.45", change: "+15.3%", volume: "$543M" },
    { pair: "XRP/USDT", price: "$3.17", change: "-1.2%", volume: "$321M" }
  ];

  const orderBook = {
    asks: [
      { price: "63,255", amount: "0.234", total: "14,802" },
      { price: "63,260", amount: "0.512", total: "32,389" },
      { price: "63,265", amount: "0.187", total: "11,831" },
      { price: "63,270", amount: "0.891", total: "56,374" }
    ],
    bids: [
      { price: "63,240", amount: "0.412", total: "26,055" },
      { price: "63,235", amount: "0.634", total: "40,090" },
      { price: "63,230", amount: "0.923", total: "58,361" },
      { price: "63,225", amount: "0.156", total: "9,863" }
    ]
  };

  const recentTrades = [
    { time: "12:34:56", price: "63,245", amount: "0.123", side: "buy" },
    { time: "12:34:54", price: "63,242", amount: "0.456", side: "sell" },
    { time: "12:34:52", price: "63,248", amount: "0.789", side: "buy" },
    { time: "12:34:50", price: "63,241", amount: "0.234", side: "sell" }
  ];

  return (
    <Card className="bg-gradient-to-br from-blue-900/40 to-indigo-900/40 border-2 border-blue-400/70 shadow-2xl shadow-blue-500/30">
      <CardHeader>
        <div className="text-center">
          <Badge className="bg-blue-600 text-white px-4 py-2 text-lg font-bold mb-4">
            💱 SPOT TRADING 💱
          </Badge>
          <CardTitle className="text-3xl font-bold text-blue-200 mb-2">
            Buy & Sell Crypto Instantly
          </CardTitle>
          <p className="text-blue-100">
            Trade cryptocurrencies with zero leverage at market or limit prices
          </p>
        </div>
      </CardHeader>
      
      <CardContent className="space-y-6">
        {/* Trading Pairs */}
        <div>
          <h3 className="text-blue-200 font-bold text-xl mb-4">Popular Spot Pairs</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {spotPairs.map((pair, index) => (
              <div
                key={index}
                className="bg-blue-800/30 border border-blue-400/50 rounded-lg p-4 hover:bg-blue-700/30 transition-all cursor-pointer"
              >
                <div className="text-white font-bold">{pair.pair}</div>
                <div className="text-blue-200 text-lg">{pair.price}</div>
                <div className={`text-sm font-bold ${pair.change.startsWith('+') ? 'text-green-400' : 'text-red-400'}`}>
                  {pair.change}
                </div>
                <div className="text-blue-300 text-xs">Vol: {pair.volume}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Main Trading Interface */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Order Book */}
          <div className="bg-blue-800/30 border border-blue-400/50 rounded-lg p-4">
            <h3 className="text-blue-200 font-bold text-lg mb-4">Order Book</h3>
            
            {/* Asks */}
            <div className="space-y-1 mb-4">
              <div className="grid grid-cols-3 text-xs text-blue-300 mb-2">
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
            <div className="border-y border-blue-400/50 py-2 mb-4">
              <div className="text-center">
                <div className="text-2xl font-bold text-white">63,245</div>
                <div className="text-green-400 text-sm">+$1,452 (+2.3%)</div>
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
          <div className="bg-blue-800/30 border border-blue-400/50 rounded-lg p-4">
            <Tabs defaultValue="buy" className="w-full">
              <TabsList className="grid w-full grid-cols-2 mb-4">
                <TabsTrigger value="buy" className="data-[state=active]:bg-green-600">Buy</TabsTrigger>
                <TabsTrigger value="sell" className="data-[state=active]:bg-red-600">Sell</TabsTrigger>
              </TabsList>

              <TabsContent value="buy" className="space-y-4">
                <div>
                  <Label className="text-blue-200">Order Type</Label>
                  <div className="grid grid-cols-2 gap-2 mt-2">
                    <Button
                      variant={orderType === 'market' ? 'default' : 'outline'}
                      onClick={() => setOrderType('market')}
                      className="bg-blue-600 hover:bg-blue-500"
                    >
                      Market
                    </Button>
                    <Button
                      variant={orderType === 'limit' ? 'default' : 'outline'}
                      onClick={() => setOrderType('limit')}
                      className="bg-blue-600 hover:bg-blue-500"
                    >
                      Limit
                    </Button>
                  </div>
                </div>

                {orderType === 'limit' && (
                  <div>
                    <div className="flex items-center gap-2 mb-2">
                      <Label className="text-blue-200">Limit Price</Label>
                      <HelpTooltip content="The maximum price you're willing to pay" />
                    </div>
                    <Input
                      type="number"
                      value={limitPrice}
                      onChange={(e) => setLimitPrice(e.target.value)}
                      placeholder="Enter price"
                      className="bg-gray-800 border-gray-600 text-white"
                    />
                  </div>
                )}

                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <Label className="text-blue-200">Amount (BTC)</Label>
                    <HelpTooltip content="How much BTC you want to buy" />
                  </div>
                  <Input
                    type="number"
                    value={buyAmount}
                    onChange={(e) => setBuyAmount(e.target.value)}
                    placeholder="0.00"
                    className="bg-gray-800 border-gray-600 text-white"
                  />
                  <div className="flex justify-between mt-2 text-xs">
                    <Button variant="ghost" size="sm" onClick={() => setBuyAmount('0.01')}>25%</Button>
                    <Button variant="ghost" size="sm" onClick={() => setBuyAmount('0.05')}>50%</Button>
                    <Button variant="ghost" size="sm" onClick={() => setBuyAmount('0.1')}>75%</Button>
                    <Button variant="ghost" size="sm" onClick={() => setBuyAmount('0.2')}>100%</Button>
                  </div>
                </div>

                <div className="bg-gray-800/50 rounded p-3 space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-400">Total (USDT)</span>
                    <span className="text-white font-bold">
                      {buyAmount ? (parseFloat(buyAmount) * 63245).toFixed(2) : '0.00'}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-400">Fee (0.1%)</span>
                    <span className="text-white">
                      {buyAmount ? (parseFloat(buyAmount) * 63245 * 0.001).toFixed(2) : '0.00'}
                    </span>
                  </div>
                </div>

                <Button className="w-full bg-green-600 hover:bg-green-500 text-white font-bold">
                  Buy BTC
                </Button>
              </TabsContent>

              <TabsContent value="sell" className="space-y-4">
                {/* Similar structure for sell tab */}
                <div>
                  <Label className="text-blue-200">Order Type</Label>
                  <div className="grid grid-cols-2 gap-2 mt-2">
                    <Button
                      variant={orderType === 'market' ? 'default' : 'outline'}
                      onClick={() => setOrderType('market')}
                      className="bg-blue-600 hover:bg-blue-500"
                    >
                      Market
                    </Button>
                    <Button
                      variant={orderType === 'limit' ? 'default' : 'outline'}
                      onClick={() => setOrderType('limit')}
                      className="bg-blue-600 hover:bg-blue-500"
                    >
                      Limit
                    </Button>
                  </div>
                </div>

                <div>
                  <Label className="text-blue-200">Amount (BTC)</Label>
                  <Input
                    type="number"
                    value={sellAmount}
                    onChange={(e) => setSellAmount(e.target.value)}
                    placeholder="0.00"
                    className="bg-gray-800 border-gray-600 text-white"
                  />
                </div>

                <Button className="w-full bg-red-600 hover:bg-red-500 text-white font-bold">
                  Sell BTC
                </Button>
              </TabsContent>
            </Tabs>
          </div>

          {/* Recent Trades */}
          <div className="bg-blue-800/30 border border-blue-400/50 rounded-lg p-4">
            <h3 className="text-blue-200 font-bold text-lg mb-4">Recent Trades</h3>
            <div className="space-y-1">
              <div className="grid grid-cols-3 text-xs text-blue-300 mb-2">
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
        <div className="bg-gradient-to-r from-blue-600/20 to-indigo-600/20 border border-blue-400/50 rounded-xl p-6">
          <h3 className="text-blue-200 font-bold text-xl mb-4 text-center">
            🌟 Spot Trading Advantages
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 text-center">
            <div>
              <div className="text-2xl mb-2">⚡</div>
              <div className="text-blue-200 font-bold">Instant Execution</div>
              <div className="text-blue-300 text-sm">Market orders filled immediately</div>
            </div>
            <div>
              <div className="text-2xl mb-2">💰</div>
              <div className="text-blue-200 font-bold">Low Fees</div>
              <div className="text-blue-300 text-sm">0.1% trading fee only</div>
            </div>
            <div>
              <div className="text-2xl mb-2">🛡️</div>
              <div className="text-blue-200 font-bold">No Liquidation</div>
              <div className="text-blue-300 text-sm">Own your assets directly</div>
            </div>
            <div>
              <div className="text-2xl mb-2">🔄</div>
              <div className="text-blue-200 font-bold">24/7 Trading</div>
              <div className="text-blue-300 text-sm">Trade anytime, anywhere</div>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default SpotTrading;