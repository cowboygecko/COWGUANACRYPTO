import { useEffect, useRef, useState } from 'react';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';

interface TradingViewChartProps {
  selectedToken?: {
    id: number;
    name: string;
    currentPrice: number;
    priceChange24h: number;
    address?: string;
  };
  isLoading?: boolean;
}

declare global {
  interface Window {
    TradingView: any;
  }
}

const TradingViewChart: React.FC<TradingViewChartProps> = ({ selectedToken, isLoading }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const widgetRef = useRef<any>(null);
  const [lastUpdateTime, setLastUpdateTime] = useState(new Date());

  // Map token names to TradingView symbols
  const getSymbolForToken = (tokenName: string) => {
    const symbolMap: { [key: string]: string } = {
      'SOL/USDT': 'BINANCE:SOLUSDT',
      'BTC/USDT': 'BINANCE:BTCUSDT',
      'ETH/USDT': 'BINANCE:ETHUSDT',
      'XRP/USDT': 'BINANCE:XRPUSDT',
      'DOGE/USDT': 'BINANCE:DOGEUSDT',
      'ADA/USDT': 'BINANCE:ADAUSDT',
      'Sheriff\'s Badge': 'BINANCE:BTCUSDT', // Bitcoin mapping
      'Cowboy Boots': 'BINANCE:ETHUSDT',    // Ethereum mapping
      'Golden Lasso': 'BINANCE:SOLUSDT',    // Solana mapping - FIXED
      'Wild Stallion': 'BINANCE:DOGEUSDT',  // Dogecoin mapping
      'Desert Cactus': 'BINANCE:XRPUSDT',   // XRP mapping - FIXED
      'Outlaw\'s Bounty': 'BINANCE:ADAUSDT' // Cardano mapping
    };
    
    return symbolMap[tokenName] || 'BINANCE:BTCUSDT';
  };

  useEffect(() => {
    const script = document.createElement('script');
    script.src = 'https://s3.tradingview.com/tv.js';
    script.async = true;
    script.onload = () => {
      if (containerRef.current && window.TradingView) {
        initializeChart();
      }
    };
    document.head.appendChild(script);

    return () => {
      if (widgetRef.current) {
        try {
          widgetRef.current.remove();
        } catch (e) {
          console.log('Chart cleanup completed');
        }
      }
      document.head.removeChild(script);
    };
  }, []);

  useEffect(() => {
    if (window.TradingView && containerRef.current && selectedToken) {
      initializeChart();
    }
  }, [selectedToken]);

  // Update timestamp when price changes
  useEffect(() => {
    if (selectedToken) {
      setLastUpdateTime(new Date());
    }
  }, [selectedToken?.currentPrice]);

  const initializeChart = () => {
    if (!containerRef.current || !window.TradingView) return;

    // Clear existing widget
    if (widgetRef.current) {
      try {
        widgetRef.current.remove();
      } catch (e) {
        console.log('Previous chart cleared');
      }
    }

    // Clear container
    containerRef.current.innerHTML = '';

    const symbol = selectedToken ? getSymbolForToken(selectedToken.name) : 'BINANCE:BTCUSDT';

    try {
      widgetRef.current = new window.TradingView.widget({
        container_id: containerRef.current.id,
        autosize: true,
        symbol: symbol,
        interval: '5',
        timezone: 'Etc/UTC',
        theme: 'dark',
        style: '1',
        locale: 'en',
        enable_publishing: false,
        allow_symbol_change: true,
        hide_side_toolbar: false,
        details: true,
        calendar: false,
        withdateranges: true,
        save_image: false,
        studies: ['MACD@tv-basicstudies', 'RSI@tv-basicstudies'],
        toolbar_bg: '#1a1a1a',
        overrides: {
          'paneProperties.background': '#0d0d0d',
          'paneProperties.vertGridProperties.color': '#2a2a2a',
          'paneProperties.horzGridProperties.color': '#2a2a2a',
          'symbolWatermarkProperties.transparency': 90,
          'scalesProperties.textColor': '#f5f5dc',
          'mainSeriesProperties.candleStyle.upColor': '#00ffa3',
          'mainSeriesProperties.candleStyle.downColor': '#ff5555',
          'mainSeriesProperties.candleStyle.borderUpColor': '#00ffa3',
          'mainSeriesProperties.candleStyle.borderDownColor': '#ff5555',
          'mainSeriesProperties.candleStyle.wickUpColor': '#00ffa3',
          'mainSeriesProperties.candleStyle.wickDownColor': '#ff5555'
        }
      });
    } catch (error) {
      console.error('Error initializing TradingView chart:', error);
    }
  };

  if (!selectedToken && !isLoading) {
    return (
      <Card className="bg-dark border border-primary rounded-lg overflow-hidden mb-6">
        <CardHeader className="bg-primary bg-opacity-30 p-3">
          <div className="flex items-center">
            <h2 className="font-western text-secondary">No token selected</h2>
          </div>
        </CardHeader>
        <CardContent className="p-4">
          <p className="text-neutral">Please select a token from the list to view the chart.</p>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="bg-dark border border-primary rounded-lg overflow-hidden mb-6">
      <div className="bg-primary bg-opacity-30 p-3 flex justify-between items-center">
        {isLoading ? (
          <div className="flex items-center">
            <Skeleton className="h-8 w-8 rounded-full mr-2" />
            <Skeleton className="h-6 w-40" />
          </div>
        ) : (
          <div className="flex items-center">
            <div className="h-8 w-8 bg-secondary rounded-full flex items-center justify-center text-primary mr-2">
              <i className="fas fa-chart-line"></i>
            </div>
            <div>
              <h2 className="font-western text-secondary">{selectedToken?.name || 'BTC/USDT'}</h2>
              {selectedToken && (
                <div className="text-xs text-neutral">
                  ${selectedToken.currentPrice.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })} 
                  <span className={selectedToken.priceChange24h >= 0 ? 'text-green-400' : 'text-red-400'}>
                    {selectedToken.priceChange24h >= 0 ? ' +' : ' '}{selectedToken.priceChange24h.toFixed(2)}%
                  </span>
                </div>
              )}
            </div>
          </div>
        )}
        
        <div className="flex space-x-2">
          <button className="text-neutral hover:text-secondary" title="Fullscreen">
            <i className="fas fa-expand-alt"></i>
          </button>
          <button className="text-neutral hover:text-secondary" title="Settings">
            <i className="fas fa-cog"></i>
          </button>
        </div>
      </div>
      
      <div className="relative">
        {isLoading ? (
          <Skeleton className="w-full h-[500px] rounded" />
        ) : (
          <>
            <div 
              ref={containerRef}
              id={`tv_chart_container_${selectedToken?.id || 'default'}`}
              style={{ height: '500px', width: '100%' }}
            />
            {/* Real-time price overlay */}
            {selectedToken && (
              <div className="absolute top-4 left-4 bg-gray-900/95 backdrop-blur-sm rounded-lg p-4 border-2 border-amber-500/50 shadow-xl">
                <div className="text-xs text-amber-400 font-semibold mb-1 flex items-center gap-2">
                  LIVE {selectedToken.name.toUpperCase()} PRICE 
                  <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                </div>
                <div className="flex items-baseline gap-2">
                  <div className="text-3xl font-bold text-white">
                    ${selectedToken.currentPrice < 1 
                      ? selectedToken.currentPrice.toFixed(4) 
                      : selectedToken.currentPrice < 10 
                      ? selectedToken.currentPrice.toFixed(3)
                      : selectedToken.currentPrice < 100
                      ? selectedToken.currentPrice.toFixed(2)
                      : selectedToken.currentPrice.toLocaleString(undefined, { maximumFractionDigits: 0 })}
                  </div>
                  <div className={`text-sm font-semibold ${selectedToken.priceChange24h >= 0 ? 'text-green-400' : 'text-red-400'}`}>
                    {selectedToken.priceChange24h >= 0 ? '▲' : '▼'} {Math.abs(selectedToken.priceChange24h).toFixed(2)}%
                  </div>
                </div>
                <div className="text-xs text-gray-400 mt-1">
                  <div>{selectedToken.name}</div>
                  <div>Updates every 10 seconds</div>
                  <div className="text-xs opacity-70">Last: {lastUpdateTime.toLocaleTimeString()}</div>
                </div>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
};

export default TradingViewChart;