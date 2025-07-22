import React from 'react';
import TradingView from '@/components/TradingView';
import TradingControls from '@/components/TradingControls';
import OpenPositions from '@/components/OpenPositions';
import QuantoTradingInterface from '@/components/QuantoTradingInterface';
import PerpetualPositionsTable from '@/components/PerpetualPositionsTable';
import WeexStyleInterface from '@/components/WeexStyleInterface';
import WeexOrderBook from '@/components/WeexOrderBook';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import MarketActivity from '@/components/MarketActivity';
import SaloonChat from '@/components/SaloonChat';
import ProfitTracker from '@/components/ProfitTracker';
import PriceAlerts from '@/components/PriceAlerts';
import CowguanaGallery from '@/components/CowguanaGallery';
import LiveNotifications from '@/components/LiveNotifications';
import ParticleEffects from '@/components/ParticleEffects';
import LiveTradingFeed from '@/components/LiveTradingFeed';
import WeatherEffects from '@/components/WeatherEffects';
import ActiveTraderHUD from '@/components/ActiveTraderHUD';
import MarketPulse from '@/components/MarketPulse';
import TradingHeatmap from '@/components/TradingHeatmap';
import RealTimeOrderBook from '@/components/RealTimeOrderBook';
import TradingAchievements from '@/components/TradingAchievements';
import FloatingActionButtons from '@/components/FloatingActionButtons';
import CryptoEducationPanel from '@/components/CryptoEducationPanel';
import TokenMappingLegend from '@/components/TokenMappingLegend';
import PopupChart from '@/components/PopupChart';
import PopupHeatmap from '@/components/PopupHeatmap';
import PopupTradingFeed from '@/components/PopupTradingFeed';
import PopupEducationPanel from '@/components/PopupEducationPanel';
import MovieTrailerTimer from '@/components/MovieTrailerTimer';
import { useMobile } from '@/hooks/use-mobile';

const Trading: React.FC = () => {
  const isMobile = useMobile();

  // Mock profit data - would come from real trading API in production
  const profitData = {
    totalProfit: 2847,
    todayProfit: 156,
    winRate: 68,
    totalTrades: 47
  };

  return (
    <div className="bg-dark min-h-screen">
      {/* Movie Trailer Timer - Featured at the top */}
      <section className="py-8 mb-8 border-b border-[#333333]">
        <div className="text-center mb-6">
          <h2 className="text-3xl font-bold text-[#00ffa3] mb-2">🎬 Coming Soon</h2>
          <p className="text-gray-400 text-lg">Don't miss the biggest crypto western of the year!</p>
        </div>
        <MovieTrailerTimer />
      </section>

      {/* Trading Dashboard Section */}
      <section className="py-8 mb-8">
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-white mb-2">Trading Dashboard</h2>
          <p className="text-gray-400">Track your performance and manage positions</p>
          <div className="mt-4 flex flex-wrap gap-4">
            <div className="inline-flex items-center bg-[#111111] border border-[#333333] rounded-lg px-4 py-2">
              <span className="text-sm text-gray-400 mr-2">Trading Currencies:</span>
              <span className="font-bold text-[#00ffa3]">SOL & XRP</span>
            </div>
            <div className="inline-flex items-center bg-[#1a1a1a] border border-[#444444] rounded-lg px-3 py-2">
              <span className="text-xs text-gray-500 mr-2">NFT Minting:</span>
              <span className="font-bold text-[#ff6b6b] text-xs">XRP Only</span>
            </div>
          </div>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
          <div className="lg:col-span-2">
            <ProfitTracker {...profitData} />
          </div>
          <div>
            <ActiveTraderHUD />
          </div>
        </div>
      </section>

      {/* Market Analysis Section */}
      <section className="py-8 mb-8 border-t border-[#333333]">
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-white mb-2">Market Analysis</h2>
          <p className="text-gray-400">Real-time market data and insights</p>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          <div>
            <MarketPulse />
          </div>
          <div>
            <TradingHeatmap />
          </div>
        </div>
        
        <div className="mb-8">
          <TokenMappingLegend />
        </div>
      </section>

      {/* Weex-Style Trading Interface */}
      <section className="py-8 mb-8 border-t border-[#333333]">
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-white mb-2">Advanced Derivatives Trading</h2>
          <p className="text-gray-400">Professional trading with up to 200x leverage • WEEX-style interface</p>
          <div className="mt-4 flex flex-wrap gap-3">
            <Badge variant="outline" className="text-xs px-3 py-1">
              <span className="mr-1">🚀</span>200x Max Leverage
            </Badge>
            <Badge variant="outline" className="text-xs px-3 py-1">
              <span className="mr-1">⚡</span>Lightning Fast Execution
            </Badge>
            <Badge variant="outline" className="text-xs px-3 py-1">
              <span className="mr-1">🛡️</span>Advanced Risk Management
            </Badge>
            <Badge variant="outline" className="text-xs px-3 py-1">
              <span className="mr-1">💰</span>0.02% Maker Fees
            </Badge>
          </div>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-8">
          {/* Order Book */}
          <div className="lg:col-span-3">
            <WeexOrderBook symbol="SOL/USDT" />
          </div>
          
          {/* Main Weex Trading Interface */}
          <div className="lg:col-span-6">
            <WeexStyleInterface selectedToken={{
              id: 1,
              name: 'SOL/USDT',
              currentPrice: 198.92,
              priceChange24h: 6.61,
              markPrice: 198.95,
              fundingRate: 0.0100,
              openInterest: 2400000,
              volume24h: 15600000
            }} />
          </div>
          
          {/* Simplified Controls & Market Info */}
          <div className="lg:col-span-3 space-y-4">
            <TradingControls />
            
            {/* Market Stats */}
            <Card className="bg-card border border-border">
              <CardHeader className="p-3">
                <CardTitle className="text-base">Market Stats</CardTitle>
              </CardHeader>
              <CardContent className="p-3 space-y-3 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">24h Volume:</span>
                  <span className="font-bold">$15.6M</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Open Interest:</span>
                  <span className="font-bold">$2.4M</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Funding APR:</span>
                  <span className="font-bold text-[#00ffa3]">+36.5%</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Long/Short:</span>
                  <span className="font-bold">62%/38%</span>
                </div>
              </CardContent>
            </Card>
            
            {/* Top Pairs */}
            <Card className="bg-card border border-border">
              <CardHeader className="p-3">
                <CardTitle className="text-base">Top Pairs</CardTitle>
              </CardHeader>
              <CardContent className="p-3 space-y-2">
                {[
                  { pair: 'BTC/USDT', change: '+2.34%', volume: '$45.2M' },
                  { pair: 'ETH/USDT', change: '-1.12%', volume: '$23.8M' },
                  { pair: 'SOL/USDT', change: '+6.61%', volume: '$15.6M' },
                  { pair: 'XRP/USDT', change: '-0.79%', volume: '$8.9M' }
                ].map((item, index) => (
                  <div key={index} className="flex items-center justify-between text-xs">
                    <span className="font-medium">{item.pair}</span>
                    <div className="text-right">
                      <div className={`font-bold ${item.change.startsWith('+') ? 'text-[#00ffa3]' : 'text-red-400'}`}>
                        {item.change}
                      </div>
                      <div className="text-muted-foreground">{item.volume}</div>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>
        </div>
        
        <PerpetualPositionsTable />
      </section>

      {/* Market Activity & Community Section */}
      <section className="py-8 border-t border-[#333333]">
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-white mb-2">Market Activity & Community</h2>
          <p className="text-gray-400">Stay connected with the trading community</p>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-8">
            <MarketActivity />
            <LiveTradingFeed />
          </div>
          
          {!isMobile && (
            <div className="space-y-8">
              <CowguanaGallery />
              <PriceAlerts />
              <SaloonChat />
            </div>
          )}
        </div>
      </section>

      {/* Tools & Resources Section */}
      <section className="py-8 border-t border-[#333333]">
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-white mb-2">Tools & Resources</h2>
          <p className="text-gray-400">Educational content and trading tools</p>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <CryptoEducationPanel />
          <TradingAchievements />
        </div>
      </section>
    </div>
  );
};

export default Trading;
