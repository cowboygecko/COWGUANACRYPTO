import React from 'react';
import TradingView from '@/components/TradingView';
import TradingControls from '@/components/TradingControls';
import OpenPositions from '@/components/OpenPositions';
import QuantoTradingInterface from '@/components/QuantoTradingInterface';
import PerpetualPositionsTable from '@/components/PerpetualPositionsTable';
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

      {/* Quanto Trading Interface */}
      <section className="py-8 mb-8 border-t border-[#333333]">
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-white mb-2">Perpetual Contracts Trading</h2>
          <p className="text-gray-400">Advanced derivatives trading with cross-margin and leverage up to 100x</p>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          <QuantoTradingInterface selectedToken={{
            id: 1,
            name: 'Wild Stallion',
            currentPrice: 0.2671,
            priceChange24h: -2.07
          }} />
          <div className="space-y-6">
            <TradingControls />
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
