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
    <div className="min-h-screen bg-gradient-to-br from-purple-900/20 via-blue-900/30 to-amber-900/20">
      {/* Hero Section with Live Countdown */}
      <section className="bg-gradient-to-r from-amber-600/20 via-orange-500/20 to-red-500/20 p-6 mb-8 rounded-xl border border-amber-500/30">
        <div className="text-center mb-6">
          <h1 className="text-5xl font-bold bg-gradient-to-r from-amber-400 via-orange-400 to-red-400 bg-clip-text text-transparent mb-4">
            🤠 Welcome to Cowguana
          </h1>
          <p className="text-xl text-amber-200 mb-4">The Wild West of Crypto Trading & Entertainment</p>
          <div className="flex justify-center gap-4 flex-wrap mb-6">
            <div className="bg-green-500/20 border border-green-400 rounded-lg px-4 py-2">
              <span className="text-green-300 font-semibold">🎯 Live Trading</span>
            </div>
            <div className="bg-blue-500/20 border border-blue-400 rounded-lg px-4 py-2">
              <span className="text-blue-300 font-semibold">🔄 DEX Swapping</span>
            </div>
            <div className="bg-purple-500/20 border border-purple-400 rounded-lg px-4 py-2">
              <span className="text-purple-300 font-semibold">💬 Live Chat</span>
            </div>
            <div className="bg-yellow-500/20 border border-yellow-400 rounded-lg px-4 py-2">
              <span className="text-yellow-300 font-semibold">♟️ Chess Games</span>
            </div>
          </div>
        </div>
        <LiveCountdownTimer />
      </section>

      {/* Movie & Platform Status Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        <Card className="bg-gradient-to-r from-pink-500/20 to-purple-500/20 border-pink-400/50">
          <CardHeader>
            <CardTitle className="text-pink-300 flex items-center gap-2">
              <span className="text-2xl">🎬</span> Movie Premiere
            </CardTitle>
          </CardHeader>
          <CardContent>
            <MovieTrailerTimer />
            <p className="text-pink-200 mt-4">The biggest crypto western of the year!</p>
          </CardContent>
        </Card>
        
        <Card className="bg-gradient-to-r from-emerald-500/20 to-teal-500/20 border-emerald-400/50">
          <CardHeader>
            <CardTitle className="text-emerald-300 flex items-center gap-2">
              <span className="text-2xl">🚀</span> Platform Features
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="flex items-center gap-3">
              <div className="w-3 h-3 bg-green-400 rounded-full animate-pulse"></div>
              <span className="text-emerald-200">200x Leverage Trading</span>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-3 h-3 bg-blue-400 rounded-full animate-pulse"></div>
              <span className="text-emerald-200">Jupiter DEX Integration</span>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-3 h-3 bg-purple-400 rounded-full animate-pulse"></div>
              <span className="text-emerald-200">Multi-Chain Support</span>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-3 h-3 bg-yellow-400 rounded-full animate-pulse"></div>
              <span className="text-emerald-200">Real-Time Chat & Games</span>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Quick Action Cards */}
      <section className="mb-8">
        <h2 className="text-3xl font-bold text-center bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent mb-6">
          🎯 Choose Your Adventure
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <Card className="bg-gradient-to-br from-orange-500/20 to-red-500/20 border-orange-400/50 hover:scale-105 transition-transform cursor-pointer group">
            <CardContent className="p-6 text-center">
              <div className="text-4xl mb-3 group-hover:animate-bounce">📈</div>
              <h3 className="text-orange-300 font-bold text-lg mb-2">Start Trading</h3>
              <p className="text-orange-200 text-sm">Trade crypto with up to 200x leverage</p>
              <Button className="mt-4 bg-orange-600 hover:bg-orange-700 text-white w-full" 
                     onClick={() => document.getElementById('trading-section')?.scrollIntoView({ behavior: 'smooth' })}>
                Trade Now
              </Button>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-blue-500/20 to-cyan-500/20 border-blue-400/50 hover:scale-105 transition-transform cursor-pointer group">
            <CardContent className="p-6 text-center">
              <div className="text-4xl mb-3 group-hover:animate-bounce">🔄</div>
              <h3 className="text-blue-300 font-bold text-lg mb-2">DEX Swap</h3>
              <p className="text-blue-200 text-sm">Swap tokens with Jupiter Protocol</p>
              <Button className="mt-4 bg-blue-600 hover:bg-blue-700 text-white w-full"
                     onClick={() => window.location.href = '/dex'}>
                Swap Tokens
              </Button>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-purple-500/20 to-pink-500/20 border-purple-400/50 hover:scale-105 transition-transform cursor-pointer group">
            <CardContent className="p-6 text-center">
              <div className="text-4xl mb-3 group-hover:animate-bounce">💬</div>
              <h3 className="text-purple-300 font-bold text-lg mb-2">Saloon Chat</h3>
              <p className="text-purple-200 text-sm">Chat with fellow cowboys</p>
              <Button className="mt-4 bg-purple-600 hover:bg-purple-700 text-white w-full"
                     onClick={() => window.location.href = '/chat'}>
                Join Chat
              </Button>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-yellow-500/20 to-orange-500/20 border-yellow-400/50 hover:scale-105 transition-transform cursor-pointer group">
            <CardContent className="p-6 text-center">
              <div className="text-4xl mb-3 group-hover:animate-bounce">♟️</div>
              <h3 className="text-yellow-300 font-bold text-lg mb-2">Chess Challenge</h3>
              <p className="text-yellow-200 text-sm">Challenge the AI for SOL</p>
              <Button className="mt-4 bg-yellow-600 hover:bg-yellow-700 text-white w-full"
                     onClick={() => window.location.href = '/chess'}>
                Play Chess
              </Button>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Trading Platform Section */}
      <section id="trading-section" className="mb-8">
        <div className="bg-gradient-to-r from-slate-800/50 to-slate-700/50 rounded-xl p-6 border border-slate-600">
          <h2 className="text-3xl font-bold text-center bg-gradient-to-r from-green-400 to-blue-400 bg-clip-text text-transparent mb-6">
            ⚡ Advanced Trading Platform
          </h2>
          
          <div className="flex flex-wrap gap-3 justify-center mb-6">
            <Badge className="bg-gradient-to-r from-green-500 to-emerald-500 text-white px-4 py-2">
              <span className="mr-2">🚀</span>200x Max Leverage
            </Badge>
            <Badge className="bg-gradient-to-r from-blue-500 to-cyan-500 text-white px-4 py-2">
              <span className="mr-2">⚡</span>Lightning Fast
            </Badge>
            <Badge className="bg-gradient-to-r from-purple-500 to-pink-500 text-white px-4 py-2">
              <span className="mr-2">🛡️</span>Risk Management
            </Badge>
            <Badge className="bg-gradient-to-r from-yellow-500 to-orange-500 text-white px-4 py-2">
              <span className="mr-2">💰</span>0.02% Maker Fees
            </Badge>
            <Badge className="bg-gradient-to-r from-indigo-500 to-purple-500 text-white px-4 py-2">
              <span className="mr-2">🌐</span>Cross & Isolated Margin
            </Badge>
          </div>

          <div className="flex flex-wrap gap-4">
            <div className="bg-gradient-to-r from-emerald-500/20 to-green-500/20 border border-emerald-400/50 rounded-lg px-4 py-2">
              <span className="text-sm text-emerald-300 mr-2">Trading Currencies:</span>
              <span className="font-bold text-emerald-200">SOL & XRP & USDT</span>
            </div>
            <div className="bg-gradient-to-r from-orange-500/20 to-red-500/20 border border-orange-400/50 rounded-lg px-3 py-2">
              <span className="text-xs text-orange-300 mr-2">NFT Minting:</span>
              <span className="font-bold text-orange-200 text-xs">XRP Only</span>
            </div>
          </div>
        </div>
      </section>

      {/* Colorful Trading Interface Cards */}
      <section className="mb-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Left Sidebar - Trading Pairs */}
          <div className="lg:col-span-3 space-y-4">
            <Card className="bg-gradient-to-br from-slate-800/80 to-slate-700/80 border-slate-600/50">
              <CardHeader className="pb-3">
                <div className="flex items-center justify-between">
                  <CardTitle className="text-slate-200 flex items-center gap-2">
                    <span className="text-lg">📊</span> Trading Pairs
                  </CardTitle>
                  <Badge className="bg-green-500/20 text-green-300 border-green-400/50">Live</Badge>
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
                      className={`flex items-center justify-between p-3 border-b border-slate-600/30 hover:bg-gradient-to-r hover:from-blue-500/10 hover:to-purple-500/10 cursor-pointer transition-all duration-200 ${
                        selectedToken.name === pair.pair ? 'bg-gradient-to-r from-amber-500/20 to-orange-500/20 border-l-4 border-l-amber-400' : ''
                      }`}
                    >
                      <div>
                        <div className="font-medium text-sm text-slate-200">{pair.pair}</div>
                        <div className="text-xs text-slate-400">{pair.volume} vol</div>
                      </div>
                      <div className="text-right">
                        <div className="font-mono text-sm text-white">${pair.price.toFixed(2)}</div>
                        <div className={`text-xs font-semibold ${pair.change >= 0 ? 'text-green-400' : 'text-red-400'}`}>
                          {pair.change >= 0 ? '+' : ''}{pair.change.toFixed(2)}%
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Colorful Order Book */}
            <Card className="bg-gradient-to-br from-blue-800/30 to-purple-800/30 border-blue-500/50">
              <CardHeader className="pb-3">
                <CardTitle className="text-blue-200 flex items-center gap-2">
                  <span className="text-lg">📈</span> Order Book
                </CardTitle>
              </CardHeader>
              <CardContent>
                <WeexOrderBook symbol={selectedToken.name} />
              </CardContent>
            </Card>
          </div>
          
          {/* Center - Chart and Trading */}
          <div className="lg:col-span-6 space-y-4">
            {/* Chart with Gradient Background */}
            <Card className="bg-gradient-to-br from-indigo-900/30 to-purple-900/30 border-indigo-500/50">
              <CardHeader className="pb-3">
                <CardTitle className="text-indigo-200 flex items-center gap-2">
                  <span className="text-lg">📊</span> Price Chart - {selectedToken.name}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <TradingViewChart selectedToken={selectedToken} isLoading={false} />
              </CardContent>
            </Card>
            
            {/* Enhanced Trading Panel */}
            <Card className="bg-gradient-to-br from-emerald-800/30 to-teal-800/30 border-emerald-500/50">
              <CardHeader>
                <CardTitle className="text-emerald-200 text-center flex items-center justify-center gap-2">
                  <span className="text-xl">⚡</span> Professional Trading Panel
                </CardTitle>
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
          
          {/* Right Sidebar - Market Stats & Account */}
          <div className="lg:col-span-3 space-y-4">
            {/* Colorful Market Statistics */}
            <Card className="bg-gradient-to-br from-orange-800/30 to-red-800/30 border-orange-500/50">
              <CardHeader className="pb-3">
                <CardTitle className="text-orange-200 flex items-center gap-2">
                  <span className="text-lg">📊</span> Market Stats
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3 text-sm">
                <div className="flex justify-between">
                  <span className="text-orange-300">24h Volume:</span>
                  <span className="font-bold text-orange-100">${(selectedToken.volume24h / 1000000).toFixed(1)}M</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-orange-300">Open Interest:</span>
                  <span className="font-bold text-orange-100">${(selectedToken.openInterest / 1000000).toFixed(1)}M</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-orange-300">Funding Rate:</span>
                  <span className={`font-bold ${selectedToken.fundingRate >= 0 ? 'text-green-400' : 'text-red-400'}`}>
                    {selectedToken.fundingRate >= 0 ? '+' : ''}{(selectedToken.fundingRate * 100).toFixed(4)}%
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-orange-300">Funding APR:</span>
                  <span className="font-bold text-green-400">+{(selectedToken.fundingRate * 100 * 365 * 3).toFixed(1)}%</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-orange-300">Long/Short:</span>
                  <span className="font-bold text-orange-100">62%/38%</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-orange-300">Next Funding:</span>
                  <span className="font-bold text-yellow-400">2h 34m</span>
                </div>
              </CardContent>
            </Card>

            {/* Colorful Account Summary */}
            <Card className="bg-gradient-to-br from-green-800/30 to-emerald-800/30 border-green-500/50">
              <CardHeader className="pb-3">
                <CardTitle className="text-green-200 flex items-center gap-2">
                  <span className="text-lg">💰</span> Account Summary
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3 text-sm">
                <div className="flex justify-between">
                  <span className="text-green-300">Total Equity:</span>
                  <span className="font-bold text-green-100">$10,000.00</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-green-300">Available Balance:</span>
                  <span className="font-bold text-green-400">$10,000.00</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-green-300">Used Margin:</span>
                  <span className="font-bold text-green-200">$0.00</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-green-300">Unrealized PnL:</span>
                  <span className="font-bold text-green-200">$0.00</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-green-300">Margin Ratio:</span>
                  <span className="font-bold text-green-200">0.0%</span>
                </div>
              </CardContent>
            </Card>

            {/* Colorful Quick Actions */}
            <Card className="bg-gradient-to-br from-purple-800/30 to-pink-800/30 border-purple-500/50">
              <CardHeader className="pb-3">
                <CardTitle className="text-purple-200 flex items-center gap-2">
                  <span className="text-lg">⚡</span> Quick Actions
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <Button className="w-full justify-start bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 text-white">
                  <span className="mr-2">💰</span> Deposit Funds
                </Button>
                <Button className="w-full justify-start bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 text-white">
                  <span className="mr-2">📊</span> Trading History
                </Button>
                <Button className="w-full justify-start bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white">
                  <span className="mr-2">⚙️</span> Risk Settings
                </Button>
                <Button className="w-full justify-start bg-gradient-to-r from-orange-600 to-red-600 hover:from-orange-700 hover:to-red-700 text-white">
                  <span className="mr-2">🎯</span> Price Alerts
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Colorful Positions & Trading History */}
      <section className="py-8 mb-8">
        <div className="bg-gradient-to-r from-slate-800/50 to-slate-700/50 rounded-xl p-6 border border-slate-600 mb-8">
          <h2 className="text-3xl font-bold bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent mb-2">
            📊 Positions & Trading History
          </h2>
          <p className="text-slate-300">Manage your open positions and track performance</p>
        </div>
        
        {/* Enhanced PnL Dashboard */}
        <div className="mb-8">
          <PnLDashboard />
        </div>
        
        <div className="bg-gradient-to-br from-gray-800/50 to-gray-700/50 rounded-xl p-6 border border-gray-600">
          <Tabs defaultValue="positions" className="w-full">
            <TabsList className="grid w-full grid-cols-4 mb-6 bg-gradient-to-r from-slate-700 to-slate-800">
              <TabsTrigger value="positions" className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-green-600 data-[state=active]:to-emerald-600 data-[state=active]:text-white">
                Open Positions
              </TabsTrigger>
              <TabsTrigger value="orders" className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-blue-600 data-[state=active]:to-cyan-600 data-[state=active]:text-white">
                Open Orders
              </TabsTrigger>
              <TabsTrigger value="history" className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-purple-600 data-[state=active]:to-pink-600 data-[state=active]:text-white">
                Trade History
              </TabsTrigger>
              <TabsTrigger value="funding" className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-orange-600 data-[state=active]:to-red-600 data-[state=active]:text-white">
                Funding History
              </TabsTrigger>
            </TabsList>

          <TabsContent value="positions" className="space-y-6">
            <PerpetualPositionsTable />
          </TabsContent>

          <TabsContent value="orders" className="space-y-6">
            <Card className="bg-gradient-to-br from-blue-800/20 to-cyan-800/20 border-blue-500/50">
              <CardContent className="p-6 text-center">
                <div className="text-4xl mb-4">📝</div>
                <p className="text-blue-200 font-semibold">No open orders</p>
                <p className="text-blue-300 text-sm mt-2">Your pending limit and stop orders will appear here</p>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="history" className="space-y-6">
            <Card className="bg-gradient-to-br from-purple-800/20 to-pink-800/20 border-purple-500/50">
              <CardContent className="p-6 text-center">
                <div className="text-4xl mb-4">📈</div>
                <p className="text-purple-200 font-semibold">No trade history yet</p>
                <p className="text-purple-300 text-sm mt-2">Your completed trades will be displayed here</p>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="funding" className="space-y-6">
            <Card className="bg-gradient-to-br from-orange-800/20 to-red-800/20 border-orange-500/50">
              <CardHeader className="pb-3">
                <CardTitle className="text-orange-200 flex items-center gap-2">
                  <span className="text-lg">💰</span> Funding History
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {[
                    { pair: 'SOL/USDT', rate: 0.0100, amount: -0.25, time: '2h ago' },
                    { pair: 'BTC/USDT', rate: 0.0075, amount: -1.42, time: '10h ago' },
                    { pair: 'ETH/USDT', rate: -0.0025, amount: +0.33, time: '18h ago' }
                  ].map((funding, index) => (
                    <div key={index} className="flex items-center justify-between text-sm p-3 bg-gradient-to-r from-orange-900/20 to-red-900/20 rounded-lg border border-orange-700/30">
                      <div className="flex items-center space-x-3">
                        <span className="font-medium text-orange-200">{funding.pair}</span>
                        <span className="text-orange-400">{funding.time}</span>
                      </div>
                      <div className="text-right">
                        <div className={`font-medium ${funding.amount >= 0 ? 'text-green-400' : 'text-red-400'}`}>
                          {funding.amount >= 0 ? '+' : ''}{funding.amount.toFixed(2)} USDT
                        </div>
                        <div className="text-xs text-orange-300">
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
        </div>
      </section>

      {/* Colorful Chat Section */}
      <section className="py-8 mb-8">
        <div className="bg-gradient-to-r from-amber-800/30 to-orange-800/30 rounded-xl p-6 border border-amber-500/50 mb-8">
          <div className="text-center">
            <h2 className="text-3xl font-bold bg-gradient-to-r from-amber-400 to-orange-400 bg-clip-text text-transparent mb-2">
              🤠 The Saloon Chat
            </h2>
            <p className="text-amber-200">Connect with fellow cowboys and cowgirls in our western-themed trading chat</p>
          </div>
        </div>
        <div className="bg-gradient-to-br from-amber-900/20 to-orange-900/20 rounded-xl border border-amber-600/30 p-4">
          <SaloonChat />
        </div>
      </section>
    </div>
  );
};

export default Trading;