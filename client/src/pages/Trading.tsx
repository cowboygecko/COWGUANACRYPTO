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
import NFTAnnouncement from '@/components/NFTAnnouncement';
import SecurityFeatures from '@/components/SecurityFeatures';
import QuickStartGuide from '@/components/QuickStartGuide';
import UserFriendlyFeatures from '@/components/UserFriendlyFeatures';
import FloatingHelpButton from '@/components/FloatingHelpButton';
import StatusIndicators from '@/components/StatusIndicators';
import BreadcrumbNavigation from '@/components/BreadcrumbNavigation';
import SimpleTradingDemo from '@/components/SimpleTradingDemo';
import AdvancedAnalytics from '@/components/AdvancedAnalytics';
import ProfessionalTools from '@/components/ProfessionalTools';
import CommunityFeatures from '@/components/CommunityFeatures';
import NewsAndInsights from '@/components/NewsAndInsights';
import { GlobalCryptoData } from '@/components/GlobalCryptoData';
import { AITradingInsights } from '@/components/AITradingInsights';
import { LiveLeaderboard } from '@/components/LiveLeaderboard';
import { RealTimeNews } from '@/components/RealTimeNews';
import UltimateFeatures from '@/components/UltimateFeatures';
import MobileOptimized from '@/components/MobileOptimized';
import InstitutionalGrade from '@/components/InstitutionalGrade';
import SpotTrading from '@/components/SpotTrading';
import SpotTradingAdvanced from '@/components/SpotTradingAdvanced';
import OutlawHideout from '@/components/OutlawHideout';
import AITradingTips from '@/components/AITradingTips';
import CowguanaDaily from '@/components/CowguanaDaily';
import AIMarketIndices from '@/components/AIMarketIndices';
import { useQuery } from '@tanstack/react-query';
import { useMobile } from '@/hooks/use-mobile';

const Trading: React.FC = () => {
  const isMobile = useMobile();
  const [selectedTokenId, setSelectedTokenId] = useState(3); // Default to Golden Lasso (SOL)

  // Fetch tokens for the trading pairs list
  const { data: tokens = [] } = useQuery({
    queryKey: ['/api/tokens'],
    refetchInterval: 10000, // Refetch every 10 seconds for real-time updates
  });

  // Get the selected token from the tokens array
  const selectedToken = (tokens as any[]).find((t: any) => t.id === selectedTokenId) || {
    id: 3,
    name: 'Golden Lasso',
    currentPrice: 198.92,
    priceChange24h: 6.61,
    markPrice: 198.95,
    fundingRate: 0.0100,
    openInterest: 2400000,
    volume24h: 15600000
  };

  const tradingPairs = [
    { pair: 'BTC/USDT', price: 117114.00, change: -1.23, volume: '$45.2M', fundingRate: 0.0075 },
    { pair: 'ETH/USDT', price: 3718.76, change: -1.33, volume: '$23.8M', fundingRate: -0.0025 },
    { pair: 'SOL/USDT', price: 198.92, change: 6.61, volume: '$15.6M', fundingRate: 0.0100 },
    { pair: 'XRP/USDT', price: 3.47, change: -0.79, volume: '$8.9M', fundingRate: -0.0050 },
    { pair: 'DOGE/USDT', price: 0.2671, change: -2.07, volume: '$5.2M', fundingRate: 0.0150 },
    { pair: 'ADA/USDT', price: 0.87, change: 0.97, volume: '$3.1M', fundingRate: 0.0080 }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-600/30 via-blue-600/40 to-amber-600/30 relative overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-10 left-10 w-32 h-32 bg-gradient-to-r from-pink-500/20 to-purple-500/20 rounded-full blur-xl animate-pulse"></div>
        <div className="absolute top-1/4 right-20 w-24 h-24 bg-gradient-to-r from-cyan-500/20 to-blue-500/20 rounded-full blur-lg animate-bounce"></div>
        <div className="absolute bottom-1/4 left-1/4 w-40 h-40 bg-gradient-to-r from-orange-500/20 to-red-500/20 rounded-full blur-2xl animate-pulse"></div>
        <div className="absolute bottom-10 right-10 w-28 h-28 bg-gradient-to-r from-green-500/20 to-emerald-500/20 rounded-full blur-lg animate-bounce"></div>
      </div>
      
      {/* Main Content */}
      <div className="relative z-10">
      
      {/* Status Indicators */}
      <StatusIndicators />
      
      {/* Breadcrumb Navigation */}
      <BreadcrumbNavigation 
        items={[
          { label: "Trading", icon: <span>📊</span> }
        ]} 
      />
      {/* Vibrant Hero Section with Live Countdown */}
      <section className="bg-gradient-to-r from-amber-500/40 via-orange-400/40 to-red-500/40 p-8 mb-8 rounded-2xl border-2 border-amber-400/60 shadow-2xl shadow-amber-500/20 backdrop-blur-sm relative overflow-hidden">
        {/* Hero Background Animation */}
        <div className="absolute inset-0 bg-gradient-to-r from-amber-400/10 via-orange-300/10 to-red-400/10 animate-pulse"></div>
        <div className="relative z-10">
        <div className="text-center mb-6">
          <h1 className="text-6xl font-bold bg-gradient-to-r from-amber-300 via-orange-300 to-red-300 bg-clip-text text-transparent mb-4 animate-pulse drop-shadow-2xl tracking-wider">
            🤠 Welcome to Cowguana
          </h1>
          <p className="text-xl text-amber-200 mb-4">The Wild West of Crypto Trading & Entertainment</p>
          <div className="flex justify-center gap-4 flex-wrap mb-6">
            <div className="bg-gradient-to-r from-green-400/30 to-emerald-400/30 border-2 border-green-300 rounded-xl px-6 py-3 shadow-lg shadow-green-500/20 hover:scale-105 transition-all duration-300 backdrop-blur-sm">
              <span className="text-green-200 font-bold text-lg drop-shadow-lg">🎯 Live Trading</span>
            </div>
            <div className="bg-gradient-to-r from-blue-400/30 to-cyan-400/30 border-2 border-blue-300 rounded-xl px-6 py-3 shadow-lg shadow-blue-500/20 hover:scale-105 transition-all duration-300 backdrop-blur-sm">
              <span className="text-blue-200 font-bold text-lg drop-shadow-lg">🔄 DEX Swapping</span>
            </div>
            <div className="bg-gradient-to-r from-purple-400/30 to-pink-400/30 border-2 border-purple-300 rounded-xl px-6 py-3 shadow-lg shadow-purple-500/20 hover:scale-105 transition-all duration-300 backdrop-blur-sm">
              <span className="text-purple-200 font-bold text-lg drop-shadow-lg">💬 Live Chat</span>
            </div>
            <div className="bg-gradient-to-r from-yellow-400/30 to-orange-400/30 border-2 border-yellow-300 rounded-xl px-6 py-3 shadow-lg shadow-yellow-500/20 hover:scale-105 transition-all duration-300 backdrop-blur-sm">
              <span className="text-yellow-200 font-bold text-lg drop-shadow-lg">♟️ Chess Games</span>
            </div>
          </div>
        </div>
        </div>
        <LiveCountdownTimer />
        <div className="mt-6">
          <NFTAnnouncement />
        </div>
        <div className="mt-6">
          <QuickStartGuide />
        </div>
      </section>

      {/* Vibrant Movie & Platform Status Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
        <Card className="bg-gradient-to-r from-pink-400/40 to-purple-400/40 border-2 border-pink-300/80 shadow-2xl shadow-pink-500/30 hover:shadow-pink-500/50 hover:scale-105 transition-all duration-300 backdrop-blur-sm">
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
        
        <Card className="bg-gradient-to-r from-emerald-400/40 to-teal-400/40 border-2 border-emerald-300/80 shadow-2xl shadow-emerald-500/30 hover:shadow-emerald-500/50 hover:scale-105 transition-all duration-300 backdrop-blur-sm">
          <CardHeader>
            <CardTitle className="text-emerald-200 flex items-center gap-2 text-xl font-bold">
              <span className="text-3xl animate-bounce">🚀</span> Platform Features
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center gap-3 p-2 rounded-lg bg-green-500/20 border border-green-400/50">
              <div className="w-4 h-4 bg-green-300 rounded-full animate-ping"></div>
              <span className="text-emerald-100 font-semibold">200x Leverage Trading</span>
            </div>
            <div className="flex items-center gap-3 p-2 rounded-lg bg-blue-500/20 border border-blue-400/50">
              <div className="w-4 h-4 bg-blue-300 rounded-full animate-ping"></div>
              <span className="text-emerald-100 font-semibold">Jupiter DEX Integration</span>
            </div>
            <div className="flex items-center gap-3 p-2 rounded-lg bg-purple-500/20 border border-purple-400/50">
              <div className="w-4 h-4 bg-purple-300 rounded-full animate-ping"></div>
              <span className="text-emerald-100 font-semibold">Multi-Chain Support</span>
            </div>
            <div className="flex items-center gap-3 p-2 rounded-lg bg-yellow-500/20 border border-yellow-400/50">
              <div className="w-4 h-4 bg-yellow-300 rounded-full animate-ping"></div>
              <span className="text-emerald-100 font-semibold">Real-Time Chat & Games</span>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Feature Grid with Banners */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        {/* AI Trading Insights Promo */}
        <div className="bg-gradient-to-r from-purple-900/30 to-blue-900/30 rounded-xl p-6 border-2 border-purple-600/50 hover:scale-105 transition-all duration-300">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-2xl font-bold text-purple-300 mb-2">🤖 AI Trading Signals</h3>
              <p className="text-purple-200">Get AI-powered trading insights with 73.8% win rate</p>
              <Button className="mt-4 bg-purple-600 hover:bg-purple-700 text-white" 
                      onClick={() => document.getElementById('ai-insights')?.scrollIntoView({ behavior: 'smooth' })}>
                View AI Signals
              </Button>
            </div>
            <div className="text-6xl animate-pulse">🧠</div>
          </div>
        </div>

        {/* Leaderboard Promo */}
        <div className="bg-gradient-to-r from-amber-900/30 to-orange-900/30 rounded-xl p-6 border-2 border-amber-600/50 hover:scale-105 transition-all duration-300">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-2xl font-bold text-amber-300 mb-2">🏆 Join Competition</h3>
              <p className="text-amber-200">Compete for exclusive NFTs and trading rewards</p>
              <Button className="mt-4 bg-amber-600 hover:bg-amber-700 text-white"
                      onClick={() => document.getElementById('leaderboard')?.scrollIntoView({ behavior: 'smooth' })}>
                View Leaderboard
              </Button>
            </div>
            <div className="text-6xl animate-bounce">🥇</div>
          </div>
        </div>
      </div>

      {/* Ultra Vibrant Quick Action Cards */}
      <section className="mb-8">
        <h2 className="text-4xl font-bold text-center bg-gradient-to-r from-cyan-300 to-blue-300 bg-clip-text text-transparent mb-8 animate-pulse drop-shadow-2xl">
          ✨ Choose Your Adventure ✨
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <Card className="bg-gradient-to-br from-green-400/50 to-emerald-400/50 border-3 border-green-300/80 hover:scale-110 transition-all duration-500 cursor-pointer group shadow-2xl shadow-green-500/40 hover:shadow-green-400/60 backdrop-blur-sm overflow-hidden relative">
            <div className="absolute inset-0 bg-gradient-to-r from-green-300/10 to-emerald-300/10 animate-pulse group-hover:animate-none"></div>
            <div className="relative z-10">
            <CardContent className="p-8 text-center">
              <div className="text-5xl mb-4 group-hover:animate-spin">💰</div>
              <h3 className="text-green-100 font-bold text-xl mb-3 drop-shadow-lg">Demo Trading</h3>
              <p className="text-green-200 text-base mb-4">100% accurate live prices from Binance</p>
              <Button className="mt-4 bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-400 hover:to-emerald-400 text-white w-full py-3 text-lg font-bold shadow-lg hover:shadow-xl transition-all duration-300 border-2 border-green-300/50" 
                     onClick={() => window.location.href = '/demo-trading'}>
                🎯 Try Demo
              </Button>
            </CardContent>
            </div>
          </Card>

          <Card className="bg-gradient-to-br from-orange-400/50 to-red-400/50 border-3 border-orange-300/80 hover:scale-110 transition-all duration-500 cursor-pointer group shadow-2xl shadow-orange-500/40 hover:shadow-orange-400/60 backdrop-blur-sm overflow-hidden relative">
            <div className="absolute inset-0 bg-gradient-to-r from-orange-300/10 to-red-300/10 animate-pulse group-hover:animate-none"></div>
            <div className="relative z-10">
            <CardContent className="p-8 text-center">
              <div className="text-5xl mb-4 group-hover:animate-spin">📈</div>
              <h3 className="text-orange-100 font-bold text-xl mb-3 drop-shadow-lg">Start Trading</h3>
              <p className="text-orange-200 text-base mb-4">Trade crypto with up to 200x leverage</p>
              <Button className="mt-4 bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-400 hover:to-red-400 text-white w-full py-3 text-lg font-bold shadow-lg hover:shadow-xl transition-all duration-300 border-2 border-orange-300/50" 
                     onClick={() => document.getElementById('trading-section')?.scrollIntoView({ behavior: 'smooth' })}>
                🚀 Trade Now
              </Button>
            </CardContent>
            </div>
          </Card>

          <Card className="bg-gradient-to-br from-blue-400/50 to-cyan-400/50 border-3 border-blue-300/80 hover:scale-110 transition-all duration-500 cursor-pointer group shadow-2xl shadow-blue-500/40 hover:shadow-blue-400/60 backdrop-blur-sm overflow-hidden relative">
            <div className="absolute inset-0 bg-gradient-to-r from-blue-300/10 to-cyan-300/10 animate-pulse group-hover:animate-none"></div>
            <div className="relative z-10">
            <CardContent className="p-8 text-center">
              <div className="text-5xl mb-4 group-hover:animate-spin">🔄</div>
              <h3 className="text-blue-100 font-bold text-xl mb-3 drop-shadow-lg">DEX Swap</h3>
              <p className="text-blue-200 text-base mb-4">Swap tokens with Jupiter Protocol</p>
              <Button className="mt-4 bg-gradient-to-r from-blue-500 to-cyan-500 hover:from-blue-400 hover:to-cyan-400 text-white w-full py-3 text-lg font-bold shadow-lg hover:shadow-xl transition-all duration-300 border-2 border-blue-300/50"
                     onClick={() => window.location.href = '/dex'}>
                💫 Swap Tokens
              </Button>
            </CardContent>
            </div>
          </Card>

          <Card className="bg-gradient-to-br from-purple-400/50 to-pink-400/50 border-3 border-purple-300/80 hover:scale-110 transition-all duration-500 cursor-pointer group shadow-2xl shadow-purple-500/40 hover:shadow-purple-400/60 backdrop-blur-sm overflow-hidden relative">
            <div className="absolute inset-0 bg-gradient-to-r from-purple-300/10 to-pink-300/10 animate-pulse group-hover:animate-none"></div>
            <div className="relative z-10">
            <CardContent className="p-8 text-center">
              <div className="text-5xl mb-4 group-hover:animate-bounce">💬</div>
              <h3 className="text-purple-100 font-bold text-xl mb-3 drop-shadow-lg">Saloon Chat</h3>
              <p className="text-purple-200 text-base mb-4">Chat with fellow cowboys</p>
              <Button className="mt-4 bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-400 hover:to-pink-400 text-white w-full py-3 text-lg font-bold shadow-lg hover:shadow-xl transition-all duration-300 border-2 border-purple-300/50"
                     onClick={() => window.location.href = '/chat'}>
                🤠 Join Chat
              </Button>
            </CardContent>
            </div>
          </Card>

          <Card className="bg-gradient-to-br from-yellow-400/50 to-orange-400/50 border-3 border-yellow-300/80 hover:scale-110 transition-all duration-500 cursor-pointer group shadow-2xl shadow-yellow-500/40 hover:shadow-yellow-400/60 backdrop-blur-sm overflow-hidden relative">
            <div className="absolute inset-0 bg-gradient-to-r from-yellow-300/10 to-orange-300/10 animate-pulse group-hover:animate-none"></div>
            <div className="relative z-10">
            <CardContent className="p-8 text-center">
              <div className="text-5xl mb-4 group-hover:animate-pulse">♟️</div>
              <h3 className="text-yellow-100 font-bold text-xl mb-3 drop-shadow-lg">Chess Challenge</h3>
              <p className="text-yellow-200 text-base mb-4">Challenge the AI for SOL</p>
              <Button className="mt-4 bg-gradient-to-r from-yellow-500 to-orange-500 hover:from-yellow-400 hover:to-orange-400 text-white w-full py-3 text-lg font-bold shadow-lg hover:shadow-xl transition-all duration-300 border-2 border-yellow-300/50"
                     onClick={() => window.location.href = '/chess'}>
                ⚔️ Play Chess
              </Button>
            </CardContent>
            </div>
          </Card>

          <Card className="bg-gradient-to-br from-red-400/50 to-amber-400/50 border-3 border-red-300/80 hover:scale-110 transition-all duration-500 cursor-pointer group shadow-2xl shadow-red-500/40 hover:shadow-red-400/60 backdrop-blur-sm overflow-hidden relative">
            <div className="absolute inset-0 bg-gradient-to-r from-red-300/10 to-amber-300/10 animate-pulse group-hover:animate-none"></div>
            <div className="relative z-10">
            <CardContent className="p-8 text-center">
              <div className="text-5xl mb-4 group-hover:animate-spin">💵</div>
              <h3 className="text-red-100 font-bold text-xl mb-3 drop-shadow-lg">Dollar Fortress</h3>
              <p className="text-red-200 text-base mb-4">Track DXY, forex & US stocks</p>
              <Button className="mt-4 bg-gradient-to-r from-red-500 to-amber-500 hover:from-red-400 hover:to-amber-400 text-white w-full py-3 text-lg font-bold shadow-lg hover:shadow-xl transition-all duration-300 border-2 border-red-300/50"
                     onClick={() => document.getElementById('outlaw-hideout')?.scrollIntoView({ behavior: 'smooth' })}>
                🦅 View Markets
              </Button>
            </CardContent>
            </div>
          </Card>
        </div>
      </section>

      {/* Ultra Vibrant Trading Platform Section */}
      <section id="trading-section" className="mb-8">
        <div className="bg-gradient-to-r from-slate-700/60 to-slate-600/60 rounded-2xl p-8 border-2 border-slate-500/70 shadow-2xl shadow-slate-500/30 backdrop-blur-sm relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-r from-slate-600/20 to-slate-500/20 animate-pulse"></div>
          <div className="relative z-10">
          <h2 className="text-4xl font-bold text-center bg-gradient-to-r from-green-300 to-blue-300 bg-clip-text text-transparent mb-8 animate-pulse drop-shadow-2xl">
            ⚡ Advanced Trading Platform ⚡
          </h2>
          
          <div className="flex flex-wrap gap-4 justify-center mb-8">
            <Badge className="bg-gradient-to-r from-green-400 to-emerald-400 text-white px-6 py-3 text-lg font-bold shadow-lg hover:shadow-xl transition-all duration-300 border-2 border-green-300/50">
              <span className="mr-2 text-xl">🚀</span>200x Max Leverage
            </Badge>
            <Badge className="bg-gradient-to-r from-blue-400 to-cyan-400 text-white px-6 py-3 text-lg font-bold shadow-lg hover:shadow-xl transition-all duration-300 border-2 border-blue-300/50">
              <span className="mr-2 text-xl">⚡</span>Lightning Fast
            </Badge>
            <Badge className="bg-gradient-to-r from-purple-400 to-pink-400 text-white px-6 py-3 text-lg font-bold shadow-lg hover:shadow-xl transition-all duration-300 border-2 border-purple-300/50">
              <span className="mr-2 text-xl">🛡️</span>Risk Management
            </Badge>
            <Badge className="bg-gradient-to-r from-yellow-400 to-orange-400 text-white px-6 py-3 text-lg font-bold shadow-lg hover:shadow-xl transition-all duration-300 border-2 border-yellow-300/50">
              <span className="mr-2 text-xl">💰</span>0.02% Maker Fees
            </Badge>
            <Badge className="bg-gradient-to-r from-indigo-400 to-purple-400 text-white px-6 py-3 text-lg font-bold shadow-lg hover:shadow-xl transition-all duration-300 border-2 border-indigo-300/50">
              <span className="mr-2 text-xl">🌐</span>Cross & Isolated Margin
            </Badge>
          </div>

          <div className="flex flex-wrap gap-6 justify-center">
            <div className="bg-gradient-to-r from-emerald-400/40 to-green-400/40 border-2 border-emerald-300/70 rounded-xl px-6 py-4 shadow-lg shadow-emerald-500/30 hover:shadow-emerald-500/50 transition-all duration-300">
              <span className="text-base text-emerald-200 mr-3 font-semibold">Trading Currencies:</span>
              <span className="font-bold text-emerald-100 text-lg">SOL & XRP & USDT</span>
            </div>
            <div className="bg-gradient-to-r from-orange-400/40 to-red-400/40 border-2 border-orange-300/70 rounded-xl px-6 py-4 shadow-lg shadow-orange-500/30 hover:shadow-orange-500/50 transition-all duration-300">
              <span className="text-base text-orange-200 mr-3 font-semibold">NFT Minting:</span>
              <span className="font-bold text-orange-100 text-lg">XRP Only</span>
            </div>
          </div>
          </div>
        </div>
      </section>

      {/* Colorful Trading Interface Cards */}
      <section className="mb-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Left Sidebar - Trading Pairs */}
          <div className="lg:col-span-3 space-y-4">
            <Card className="bg-gradient-to-br from-slate-700/90 to-slate-600/90 border-2 border-slate-500/70 shadow-2xl shadow-slate-500/40 backdrop-blur-sm overflow-hidden relative">
              <div className="absolute inset-0 bg-gradient-to-r from-slate-600/10 to-slate-500/10 animate-pulse"></div>
              <CardHeader className="pb-3 relative z-10">
                <div className="flex items-center justify-between">
                  <CardTitle className="text-slate-100 flex items-center gap-2 text-xl font-bold drop-shadow-lg">
                    <span className="text-2xl animate-pulse">📊</span> Trading Pairs
                  </CardTitle>
                  <Badge className="bg-gradient-to-r from-green-400 to-emerald-400 text-white border-2 border-green-300/50 px-3 py-1 animate-pulse shadow-lg">
                    🟢 Live
                  </Badge>
                </div>
              </CardHeader>
              <CardContent className="p-0">
                <div className="max-h-80 overflow-y-auto">
                  {tradingPairs.map((pair, index) => (
                    <div 
                      key={index}
                      onClick={() => {
                        // Map trading pair to token ID
                        const tokenMapping: { [key: string]: number } = {
                          'BTC/USDT': 1, // Sheriff's Badge
                          'ETH/USDT': 2, // Cowboy Boots
                          'SOL/USDT': 3, // Golden Lasso
                          'XRP/USDT': 4, // Desert Cactus
                          'DOGE/USDT': 5, // Wild Stallion
                          'ADA/USDT': 6  // Outlaw's Bounty
                        };
                        setSelectedTokenId(tokenMapping[pair.pair] || 1);
                      }}
                      className={`flex items-center justify-between p-4 border-b border-slate-500/40 hover:bg-gradient-to-r hover:from-blue-400/20 hover:to-purple-400/20 hover:scale-105 cursor-pointer transition-all duration-300 rounded-lg mx-2 mb-1 ${
                        selectedToken.name === pair.pair ? 'bg-gradient-to-r from-amber-400/30 to-orange-400/30 border-2 border-amber-300/60 shadow-lg shadow-amber-500/30' : 'hover:shadow-lg hover:shadow-blue-500/20'
                      }`}
                    >
                      <div>
                        <div className="font-bold text-base text-slate-100 drop-shadow-md">{pair.pair}</div>
                        <div className="text-sm text-slate-300 font-medium">{pair.volume} vol</div>
                      </div>
                      <div className="text-right">
                        <div className="font-mono text-base text-white font-bold drop-shadow-md">${pair.price.toFixed(2)}</div>
                        <div className={`text-sm font-bold px-2 py-1 rounded-lg ${pair.change >= 0 ? 'text-green-300 bg-green-500/20' : 'text-red-300 bg-red-500/20'}`}>
                          {pair.change >= 0 ? '+' : ''}{pair.change.toFixed(2)}%
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Ultra Vibrant Order Book */}
            <Card className="bg-gradient-to-br from-blue-700/50 to-purple-700/50 border-2 border-blue-400/70 shadow-2xl shadow-blue-500/40 backdrop-blur-sm overflow-hidden relative">
              <div className="absolute inset-0 bg-gradient-to-r from-blue-500/10 to-purple-500/10 animate-pulse"></div>
              <CardHeader className="pb-3 relative z-10">
                <CardTitle className="text-blue-100 flex items-center gap-2 text-xl font-bold drop-shadow-lg">
                  <span className="text-2xl animate-bounce">📈</span> Order Book
                </CardTitle>
              </CardHeader>
              <CardContent className="relative z-10">
                <WeexOrderBook symbol={selectedToken.name} />
              </CardContent>
            </Card>
          </div>
          
          {/* Center - Chart and Trading */}
          <div className="lg:col-span-6 space-y-4">
            {/* Ultra Vibrant Chart */}
            <Card className="bg-gradient-to-br from-indigo-700/50 to-purple-700/50 border-2 border-indigo-400/70 shadow-2xl shadow-indigo-500/40 backdrop-blur-sm overflow-hidden relative">
              <div className="absolute inset-0 bg-gradient-to-r from-indigo-500/10 to-purple-500/10 animate-pulse"></div>
              <CardHeader className="pb-3 relative z-10">
                <CardTitle className="text-indigo-100 flex items-center gap-2 text-xl font-bold drop-shadow-lg">
                  <span className="text-2xl animate-pulse">📊</span> Price Chart - {selectedToken.name}
                </CardTitle>
              </CardHeader>
              <CardContent className="relative z-10">
                <TradingViewChart selectedToken={selectedToken} isLoading={false} />
              </CardContent>
            </Card>
            
            {/* Super Enhanced Trading Panel */}
            <Card className="bg-gradient-to-br from-emerald-700/50 to-teal-700/50 border-2 border-emerald-400/70 shadow-2xl shadow-emerald-500/40 backdrop-blur-sm overflow-hidden relative">
              <div className="absolute inset-0 bg-gradient-to-r from-emerald-500/10 to-teal-500/10 animate-pulse"></div>
              <CardHeader className="relative z-10">
                <CardTitle className="text-emerald-100 text-center flex items-center justify-center gap-3 text-2xl font-bold drop-shadow-lg">
                  <span className="text-3xl animate-bounce">⚡</span> Professional Trading Panel <span className="text-3xl animate-pulse">⚡</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="relative z-10">
                <ImprovedTradingPanel selectedToken={selectedToken} />
              </CardContent>
            </Card>
            
            {/* Live Crypto Price Feed - Removed due to CORS issues, prices now shown in chart overlay */}
            
            {/* WEEX Trading Interface */}
            <WeexStyleInterface selectedToken={selectedToken} />
          </div>
          
          {/* Right Sidebar - Market Stats & Account */}
          <div className="lg:col-span-3 space-y-4">
            {/* Ultra Vibrant Market Statistics */}
            <Card className="bg-gradient-to-br from-orange-700/50 to-red-700/50 border-2 border-orange-400/70 shadow-2xl shadow-orange-500/40 backdrop-blur-sm overflow-hidden relative">
              <div className="absolute inset-0 bg-gradient-to-r from-orange-500/10 to-red-500/10 animate-pulse"></div>
              <CardHeader className="pb-3 relative z-10">
                <CardTitle className="text-orange-100 flex items-center gap-2 text-xl font-bold drop-shadow-lg">
                  <span className="text-2xl animate-spin">📊</span> Market Stats
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4 text-base relative z-10">
                <div className="flex justify-between p-2 rounded-lg bg-orange-500/20 border border-orange-400/50">
                  <span className="text-orange-200 font-semibold">24h Volume:</span>
                  <span className="font-bold text-orange-100 drop-shadow-lg">${(selectedToken.volume24h / 1000000).toFixed(1)}M</span>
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

      {/* Spot Trading Section */}
      <section className="py-8 mb-8">
        <SpotTrading />
      </section>

      {/* Advanced Spot Trading Section */}
      <section className="py-8 mb-8">
        <SpotTradingAdvanced />
      </section>

      {/* Outlaw Hideout - America Section */}
      <section className="py-8 mb-8" id="outlaw-hideout">
        <OutlawHideout />
      </section>

      {/* AI Market Indices Section */}
      <section id="ai-market-indices" className="py-8 mb-8">
        <AIMarketIndices />
      </section>

      {/* Simple Trading Demo Section */}
      <section className="py-8 mb-8">
        <SimpleTradingDemo />
      </section>

      {/* User-Friendly Features Section */}
      <section className="py-8 mb-8">
        <UserFriendlyFeatures />
      </section>

      {/* Advanced Analytics Section */}
      <section className="py-8 mb-8">
        <AdvancedAnalytics />
      </section>

      {/* AI Trading Insights Section */}
      <section id="ai-insights" className="py-8 mb-8">
        <AITradingInsights />
      </section>

      {/* Global Crypto Data Section */}
      <section className="py-8 mb-8">
        <GlobalCryptoData />
      </section>

      {/* Professional Tools Section */}
      <section className="py-8 mb-8">
        <ProfessionalTools />
      </section>

      {/* Community Features Section */}
      <section className="py-8 mb-8">
        <CommunityFeatures />
      </section>

      {/* News and Insights Section */}
      <section className="py-8 mb-8">
        <NewsAndInsights />
      </section>

      {/* Real-Time News Feed */}
      <section className="py-8 mb-8">
        <RealTimeNews />
      </section>

      {/* AI Trading Tips Section */}
      <section id="ai-tips" className="py-8 mb-8">
        <AITradingTips />
      </section>

      {/* Cowguana Daily News Section */}
      <section id="cowguana-daily" className="py-8 mb-8">
        <CowguanaDaily />
      </section>

      {/* Live Leaderboard Section */}
      <section id="leaderboard" className="py-8 mb-8">
        <LiveLeaderboard />
      </section>

      {/* Ultimate Features Section */}
      <section className="py-8 mb-8">
        <UltimateFeatures />
      </section>

      {/* Mobile Optimized Section */}
      <section className="py-8 mb-8">
        <MobileOptimized />
      </section>

      {/* Institutional Grade Section */}
      <section className="py-8 mb-8">
        <InstitutionalGrade />
      </section>

      {/* Security Features Section */}
      <section className="py-8 mb-8">
        <SecurityFeatures />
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
      
      {/* Floating Help Button */}
      <FloatingHelpButton />
      </div>
    </div>
  );
};

export default Trading;