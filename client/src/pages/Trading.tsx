import React from 'react';
import TradingView from '@/components/TradingView';
import TradingControls from '@/components/TradingControls';
import OpenPositions from '@/components/OpenPositions';
import MarketActivity from '@/components/MarketActivity';
import SaloonChat from '@/components/SaloonChat';
import { useMobile } from '@/hooks/use-mobile';

const Trading: React.FC = () => {
  const isMobile = useMobile();

  return (
    <div className="p-4 md:p-6 bg-dark overflow-auto">
      <div className="flex flex-col lg:flex-row gap-6">
        <div className="lg:w-2/3">
          <TradingView />
          <TradingControls />
          <OpenPositions />
          <MarketActivity />
        </div>
        
        {/* Only show chat on desktop view, on mobile it's in a separate route */}
        {!isMobile && (
          <div className="lg:w-1/3">
            <SaloonChat />
          </div>
        )}
      </div>
    </div>
  );
};

export default Trading;
