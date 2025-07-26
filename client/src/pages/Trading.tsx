import React, { useState } from 'react';
import TradingViewChart from '@/components/TradingViewChart';
import WeexStyleInterface from '@/components/WeexStyleInterface';
import SimulatedTradingPanel from '@/components/SimulatedTradingPanel';
import ImprovedTradingPanel from '@/components/ImprovedTradingPanel';
import CryptoPriceFeed from '@/components/CryptoPriceFeed';
import WeexOrderBook from '@/components/WeexOrderBook';
import PerpetualPositionsTable from '@/components/PerpetualPositionsTable';
import PnLDashboard from '@/components/PnLDashboard';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import SaloonChat from '@/components/SaloonChat';
import MovieTrailerTimer from '@/components/MovieTrailerTimer';
import LiveCountdownTimer from '@/components/LiveCountdownTimer';
import { useQuery } from '@tanstack/react-query';
import { useMobile } from '@/hooks/use-mobile';

const Trading: React.FC = () => {
  const isMobile = useMobile();
  const [selectedToken, setSelectedToken] = useState({
    id: 1,
    name: 'SOL/USDT',
    currentPrice: 198.92,
    priceChange24h: 6.61,
    markPrice: 198.95,
    fundingRate: 0.0100,
    openInterest: 2400000,
    volume24h: 15600000
  });

  // Fetch tokens for the trading pairs list
  const { data: tokens = [] } = useQuery({
    queryKey: ['/api/tokens'],
  });

  const tradingPairs = [
    { pair: 'BTC/USDT', price: 117114.00, change: -1.23, volume: '$45.2M', fundingRate: 0.0075 },
    { pair: 'ETH/USDT', price: 3718.76, change: -1.33, volume: '$23.8M', fundingRate: -0.0025 },
    { pair: 'SOL/USDT', price: 198.92, change: 6.61, volume: '$15.6M', fundingRate: 0.0100 },
    { pair: 'XRP/USDT', price: 3.47, change: -0.79, volume: '$8.9M', fundingRate: -0.0050 },
    { pair: 'DOGE/USDT', price: 0.2671, change: -2.07, volume: '$5.2M', fundingRate: 0.0150 },
    { pair: 'ADA/USDT', price: 0.87, change: 0.97, volume: '$3.1M', fundingRate: 0.0080 }
  ];

  return (
    <div className="bg-dark min-h-screen">
      {/* Live Platform Launch Countdown */}
      <LiveCountdownTimer />
      
      {/* Movie Trailer Timer - Featured at the top */}
      <section className="py-8 mb-8 border-b border-[#333333]">
        <div className="text-center mb-6">
          <h2 className="text-3xl font-bold text-[#00ffa3] mb-2">🎬 Cowguana Movie Coming Soon</h2>
          <p className="text-gray-400 text-lg">The biggest crypto western of the year is almost here!</p>
        </div>
        <MovieTrailerTimer />
      </section>

      {/* Trading Platform Header */}
      <section className="py-8 mb-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-white mb-4">Professional Trading</h1>
          <p className="text-gray-400 text-lg mb-6">Advanced derivatives trading with up to 200x leverage</p>
          
          <div className="flex flex-wrap gap-3 mb-6">
            <Badge variant="outline" className="text-sm px-4 py-2">
              <span className="mr-2">🚀</span>200x Max Leverage
            </Badge>
            <Badge variant="outline" className="text-sm px-4 py-2">
              <span className="mr-2">⚡</span>Lightning Fast Execution
            </Badge>
            <Badge variant="outline" className="text-sm px-4 py-2">
              <span className="mr-2">🛡️</span>Advanced Risk Management
            </Badge>
            <Badge variant="outline" className="text-sm px-4 py-2">
              <span className="mr-2">💰</span>0.02% Maker Fees
            </Badge>
            <Badge variant="outline" className="text-sm px-4 py-2">
              <span className="mr-2">🌐</span>Cross & Isolated Margin
            </Badge>
          </div>

          <div className="flex flex-wrap gap-4">
            <div className="inline-flex items-center bg-[#111111] border border-[#333333] rounded-lg px-4 py-2">
              <span className="text-sm text-gray-400 mr-2">Trading Currencies:</span>
              <span className="font-bold text-[#00ffa3]">SOL & XRP & USDT</span>
            </div>
            <div className="inline-flex items-center bg-[#1a1a1a] border border-[#444444] rounded-lg px-3 py-2">
              <span className="text-xs text-gray-500 mr-2">NFT Minting:</span>
              <span className="font-bold text-[#ff6b6b] text-xs">XRP Only</span>
            </div>
          </div>
        </div>
      </section>

      {/* Main Trading Interface - WEEX Style 3-Column Layout */}
      <section className="py-8 mb-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-8">
          {/* Left Column - Trading Pairs & Order Book */}
          <div className="lg:col-span-3 space-y-4">
            {/* Trading Pairs List */}
            <Card className="bg-card border border-border">
              <CardHeader className="p-4 pb-2">
                <div className="flex items-center justify-between">
                  <CardTitle className="text-base">Trading Pairs</CardTitle>
                  <Badge variant="secondary" className="text-xs">Live</Badge>
                </div>
              </CardHeader>
              <CardContent className="p-0">
                <div className="max-h-80 overflow-y-auto">
                  {tradingPairs.map((pair, index) => (
                    <div 
                      key={index}
                      onClick={() => setSelectedToken({
                        id: index + 1,
                        name: pair.pair,
                        currentPrice: pair.price,
                        priceChange24h: pair.change,
                        markPrice: pair.price * 1.0001,
                        fundingRate: pair.fundingRate,
                        openInterest: 2400000,
                        volume24h: parseFloat(pair.volume.replace('$', '').replace('M', '')) * 1000000
                      })}
                      className={`flex items-center justify-between p-3 border-b border-border/50 hover:bg-muted/30 cursor-pointer transition-colors ${
                        selectedToken.name === pair.pair ? 'bg-muted/50' : ''
                      }`}
                    >
                      <div>
                        <div className="font-medium text-sm">{pair.pair}</div>
                        <div className="text-xs text-muted-foreground">{pair.volume} vol</div>
                      </div>
                      <div className="text-right">
                        <div className="font-mono text-sm">${pair.price.toFixed(2)}</div>
                        <div className={`text-xs ${pair.change >= 0 ? 'text-[#00ffa3]' : 'text-red-400'}`}>
                          {pair.change >= 0 ? '+' : ''}{pair.change.toFixed(2)}%
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Order Book */}
            <WeexOrderBook symbol={selectedToken.name} />
          </div>
          
          {/* Center Column - Main Trading Interface & Chart */}
          <div className="lg:col-span-6 space-y-4">
            {/* Professional TradingView Chart */}
            <TradingViewChart selectedToken={selectedToken} isLoading={false} />
            
            {/* Trading Interface */}

            
            {/* Improved Trading Panel */}
            <Card className="bg-[#111111] border-[#333333]">
              <CardHeader>
                <CardTitle className="text-[#00ffa3] text-center">⚡ Professional Trading Panel</CardTitle>
              </CardHeader>
              <CardContent>
                <ImprovedTradingPanel selectedToken={selectedToken} />
              </CardContent>
            </Card>
            
            {/* Live Crypto Price Feed */}
            <CryptoPriceFeed />
            
            {/* WEEX Trading Interface */}
            <WeexStyleInterface selectedToken={selectedToken} />
          </div>
          
          {/* Right Column - Market Stats & Account Info */}
          <div className="lg:col-span-3 space-y-4">
            {/* Market Statistics */}
            <Card className="bg-card border border-border">
              <CardHeader className="p-4 pb-2">
                <CardTitle className="text-base">Market Statistics</CardTitle>
              </CardHeader>
              <CardContent className="p-4 space-y-3 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">24h Volume:</span>
                  <span className="font-bold">${(selectedToken.volume24h / 1000000).toFixed(1)}M</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Open Interest:</span>
                  <span className="font-bold">${(selectedToken.openInterest / 1000000).toFixed(1)}M</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Funding Rate:</span>
                  <span className={`font-bold ${selectedToken.fundingRate >= 0 ? 'text-[#00ffa3]' : 'text-red-400'}`}>
                    {selectedToken.fundingRate >= 0 ? '+' : ''}{(selectedToken.fundingRate * 100).toFixed(4)}%
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Funding APR:</span>
                  <span className="font-bold text-[#00ffa3]">+{(selectedToken.fundingRate * 100 * 365 * 3).toFixed(1)}%</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Long/Short Ratio:</span>
                  <span className="font-bold">62%/38%</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Next Funding:</span>
                  <span className="font-bold text-orange-400">2h 34m</span>
                </div>
              </CardContent>
            </Card>

            {/* Account Summary */}
            <Card className="bg-card border border-border">
              <CardHeader className="p-4 pb-2">
                <CardTitle className="text-base">Account Summary</CardTitle>
              </CardHeader>
              <CardContent className="p-4 space-y-3 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Total Equity:</span>
                  <span className="font-bold">$10,000.00</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Available Balance:</span>
                  <span className="font-bold text-[#00ffa3]">$10,000.00</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Used Margin:</span>
                  <span className="font-bold text-gray-400">$0.00</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Unrealized PnL:</span>
                  <span className="font-bold text-gray-400">$0.00</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Margin Ratio:</span>
                  <span className="font-bold text-gray-400">0.0%</span>
                </div>
              </CardContent>
            </Card>

            {/* Quick Actions */}
            <Card className="bg-card border border-border">
              <CardHeader className="p-4 pb-2">
                <CardTitle className="text-base">Quick Actions</CardTitle>
              </CardHeader>
              <CardContent className="p-4 space-y-2">
                <Button variant="outline" size="sm" className="w-full justify-start">
                  <span className="mr-2">💰</span> Deposit Funds
                </Button>
                <Button variant="outline" size="sm" className="w-full justify-start">
                  <span className="mr-2">📊</span> Trading History
                </Button>
                <Button variant="outline" size="sm" className="w-full justify-start">
                  <span className="mr-2">⚙️</span> Risk Settings
                </Button>
                <Button variant="outline" size="sm" className="w-full justify-start">
                  <span className="mr-2">🎯</span> Price Alerts
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Positions & Trading History */}
      <section className="py-8 mb-8 border-t border-[#333333]">
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-white mb-2">Positions & Trading</h2>
          <p className="text-gray-400">Manage your open positions and track performance</p>
        </div>
        
        {/* PnL Dashboard */}
        <PnLDashboard />
        
        <Tabs defaultValue="positions" className="w-full">
          <TabsList className="grid w-full grid-cols-4 mb-6">
            <TabsTrigger value="positions">Open Positions</TabsTrigger>
            <TabsTrigger value="orders">Open Orders</TabsTrigger>
            <TabsTrigger value="history">Trade History</TabsTrigger>
            <TabsTrigger value="funding">Funding History</TabsTrigger>
          </TabsList>

          <TabsContent value="positions" className="space-y-6">
            <PerpetualPositionsTable />
          </TabsContent>

          <TabsContent value="orders" className="space-y-6">
            <Card className="bg-card border border-border">
              <CardContent className="p-6 text-center text-muted-foreground">
                <p>No open orders</p>
                <p className="text-sm mt-2">Your pending limit and stop orders will appear here</p>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="history" className="space-y-6">
            <Card className="bg-card border border-border">
              <CardContent className="p-6 text-center text-muted-foreground">
                <p>No trade history yet</p>
                <p className="text-sm mt-2">Your completed trades will be displayed here</p>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="funding" className="space-y-6">
            <Card className="bg-card border border-border">
              <CardHeader className="p-4">
                <CardTitle>Funding History</CardTitle>
              </CardHeader>
              <CardContent className="p-4">
                <div className="space-y-3">
                  {[
                    { pair: 'SOL/USDT', rate: 0.0100, amount: -0.25, time: '2h ago' },
                    { pair: 'BTC/USDT', rate: 0.0075, amount: -1.42, time: '10h ago' },
                    { pair: 'ETH/USDT', rate: -0.0025, amount: +0.33, time: '18h ago' }
                  ].map((funding, index) => (
                    <div key={index} className="flex items-center justify-between text-sm">
                      <div className="flex items-center space-x-3">
                        <span className="font-medium">{funding.pair}</span>
                        <span className="text-muted-foreground">{funding.time}</span>
                      </div>
                      <div className="text-right">
                        <div className={`font-medium ${funding.amount >= 0 ? 'text-[#00ffa3]' : 'text-red-400'}`}>
                          {funding.amount >= 0 ? '+' : ''}{funding.amount.toFixed(2)} USDT
                        </div>
                        <div className="text-xs text-muted-foreground">
                          Rate: {(funding.rate * 100).toFixed(4)}%
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </section>

      {/* Chat Section */}
      <section className="py-8 mb-8 border-t border-[#333333]">
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-white mb-2">The Saloon</h2>
          <p className="text-gray-400">Connect with other traders in our western-themed chat</p>
        </div>
        <SaloonChat />
      </section>
    </div>
  );
};

export default Trading;