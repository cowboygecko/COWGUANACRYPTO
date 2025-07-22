import React from 'react';
import TradingView from '@/components/TradingView';
import TradingControls from '@/components/TradingControls';
import OpenPositions from '@/components/OpenPositions';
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
    <div className="p-4 md:p-6 bg-dark overflow-auto relative">
      <ActiveTraderHUD />
      <MarketPulse />
      <TokenMappingLegend />
      <PopupChart title="Price Chart" position="top-right" />
      <PopupHeatmap position="bottom-left" />
      <PopupTradingFeed position="bottom-right" />
      <PopupEducationPanel position="top-left" />
      <FloatingActionButtons />
      
      {/* Movie Trailer Timer - Featured at the top */}
      <section className="mb-12">
        <div className="text-center mb-6">
          <h2 className="text-2xl font-bold text-[#00ffa3] mb-2">Coming Soon</h2>
          <p className="text-gray-400">Don't miss the biggest crypto western of the year!</p>
        </div>
        <MovieTrailerTimer />
      </section>
      
      {/* Trading Interface */}
      <section>
        <div className="flex flex-col lg:flex-row gap-6">
          <div className="lg:w-2/3 space-y-6">
            <ProfitTracker {...profitData} />
            <TradingControls />
            <OpenPositions />
            <MarketActivity />
          </div>
        
          {/* Only show chat on desktop view, on mobile it's in a separate route */}
          {!isMobile && (
            <div className="lg:w-1/3 space-y-6">
              <CowguanaGallery />
              <PriceAlerts />
              <SaloonChat />
            </div>
          )}
        </div>
      </section>
    </div>
  );
};

export default Trading;
