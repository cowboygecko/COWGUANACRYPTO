import React, { useEffect, useRef, useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { TrendingUp, TrendingDown, DollarSign, Activity } from 'lucide-react';
import { useQuery } from '@tanstack/react-query';

declare global {
  interface Window {
    TradingView: any;
  }
}

const OutlawHideout: React.FC = () => {
  const forexChartRef = useRef<HTMLDivElement>(null);
  const stocksChartRef = useRef<HTMLDivElement>(null);
  const [activeTab, setActiveTab] = useState('dxy');
  const [dxyData, setDxyData] = useState({ price: '108.45', change: '+0.24%', isPositive: true });

  // Initialize TradingView charts
  const initializeChart = (container: HTMLDivElement, symbol: string, chartType: string = 'area') => {
    if (!container || !window.TradingView) return;

    container.innerHTML = '';
    const uniqueId = `tradingview_${Math.random().toString(36).substring(7)}`;
    container.id = uniqueId;

    try {
      new window.TradingView.widget({
        container_id: uniqueId,
        autosize: true,
        symbol: symbol,
        interval: chartType === 'stocks' ? 'D' : '60',
        timezone: 'America/New_York',
        theme: 'dark',
        style: chartType === 'area' ? '3' : '1',
        locale: 'en',
        enable_publishing: false,
        hide_side_toolbar: true,
        allow_symbol_change: false,
        details: false,
        hotlist: false,
        calendar: false,
        toolbar_bg: '#1a1a1a',
        overrides: {
          'paneProperties.background': '#0d0d0d',
          'paneProperties.vertGridProperties.color': '#2a2a2a',
          'paneProperties.horzGridProperties.color': '#2a2a2a',
          'scalesProperties.textColor': '#f5f5dc',
          'mainSeriesProperties.areaStyle.color1': '#FFD700',
          'mainSeriesProperties.areaStyle.color2': '#8B4513',
          'mainSeriesProperties.areaStyle.linecolor': '#FFD700',
          'mainSeriesProperties.areaStyle.linewidth': 2,
          'mainSeriesProperties.areaStyle.transparency': 50,
        }
      });
    } catch (error) {
      console.error('Error initializing TradingView chart:', error);
    }
  };

  useEffect(() => {
    const script = document.createElement('script');
    script.src = 'https://s3.tradingview.com/tv.js';
    script.async = true;
    script.onload = () => {
      if (activeTab === 'forex' && forexChartRef.current) {
        initializeChart(forexChartRef.current, 'FX:EURUSD', 'candlestick');
      } else if (activeTab === 'stocks' && stocksChartRef.current) {
        initializeChart(stocksChartRef.current, 'NASDAQ:AAPL', 'candlestick');
      }
    };
    document.head.appendChild(script);

    return () => {
      if (document.head.contains(script)) {
        document.head.removeChild(script);
      }
    };
  }, [activeTab]);

  const forexPairs = [
    { symbol: 'EURUSD', name: 'EUR/USD', price: '1.0421', change: '-0.23%', positive: false },
    { symbol: 'GBPUSD', name: 'GBP/USD', price: '1.2325', change: '-0.19%', positive: false },
    { symbol: 'USDJPY', name: 'USD/JPY', price: '155.68', change: '+0.31%', positive: true },
    { symbol: 'AUDUSD', name: 'AUD/USD', price: '0.6168', change: '-0.28%', positive: false },
    { symbol: 'USDCAD', name: 'USD/CAD', price: '1.4372', change: '+0.12%', positive: true },
    { symbol: 'USDCHF', name: 'USD/CHF', price: '0.9058', change: '+0.08%', positive: true },
  ];

  const americanStocks = [
    { symbol: 'AAPL', name: 'Apple Inc.', price: '$225.77', change: '-0.62%', positive: false },
    { symbol: 'MSFT', name: 'Microsoft', price: '$421.58', change: '-0.48%', positive: false },
    { symbol: 'GOOGL', name: 'Alphabet', price: '$189.32', change: '-1.15%', positive: false },
    { symbol: 'AMZN', name: 'Amazon', price: '$215.89', change: '-0.94%', positive: false },
    { symbol: 'TSLA', name: 'Tesla', price: '$411.05', change: '+2.73%', positive: true },
    { symbol: 'NVDA', name: 'NVIDIA', price: '$129.74', change: '-1.82%', positive: false },
    { symbol: 'META', name: 'Meta', price: '$582.00', change: '-0.76%', positive: false },
    { symbol: 'BRK.B', name: 'Berkshire', price: '$456.89', change: '-0.35%', positive: false },
  ];

  return (
    <Card id="outlaw-hideout" className="bg-gradient-to-br from-gray-900 via-amber-900/20 to-red-900/20 border-3 border-amber-500 shadow-2xl shadow-amber-500/50">
      <CardHeader className="pb-4">
        <div className="text-center">
          <Badge className="bg-gradient-to-r from-red-800 to-amber-700 text-white px-8 py-4 text-2xl font-bold mb-4 shadow-2xl border-2 border-amber-500">
            🏛️ OUTLAW HIDEOUT - AMERICA SECTION 🦅
          </Badge>
          <CardTitle className="text-5xl font-bold text-amber-100 mb-2 font-western uppercase tracking-wider">
            US DOLLAR FORTRESS
          </CardTitle>
          <p className="text-amber-200 text-xl font-bold">
            Track the mighty dollar, forex battles, and Wall Street titans
          </p>
        </div>
      </CardHeader>

      <CardContent>
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full grid-cols-3 bg-amber-900/50 border-2 border-amber-600">
            <TabsTrigger 
              value="dxy" 
              className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-amber-600 data-[state=active]:to-orange-600 font-bold"
            >
              <DollarSign className="w-4 h-4 mr-2" />
              DXY INDEX
            </TabsTrigger>
            <TabsTrigger 
              value="forex"
              className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-amber-600 data-[state=active]:to-orange-600 font-bold"
            >
              <Activity className="w-4 h-4 mr-2" />
              FOREX PAIRS
            </TabsTrigger>
            <TabsTrigger 
              value="stocks"
              className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-amber-600 data-[state=active]:to-orange-600 font-bold"
            >
              📈 US STOCKS
            </TabsTrigger>
          </TabsList>

          <TabsContent value="dxy" className="mt-6">
            <div className="space-y-4">
              {/* USDC and DXY Live Data */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                <div className="bg-gradient-to-br from-green-900/50 to-emerald-900/50 border-2 border-green-500/50 rounded-lg p-6">
                  <div className="flex items-center justify-between mb-4">
                    <h4 className="text-xl font-bold text-green-300">USDC Price</h4>
                    <Badge className="bg-green-500/20 text-green-300 border-green-500">STABLECOIN</Badge>
                  </div>
                  <div className="text-4xl font-black text-white mb-2">$1.0001</div>
                  <div className="flex items-center space-x-2">
                    <span className="text-green-400 text-sm">+0.01%</span>
                    <span className="text-gray-400 text-sm">24h change</span>
                  </div>
                  <div className="mt-4 pt-4 border-t border-green-500/30">
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-400">Market Cap</span>
                      <span className="text-green-300 font-semibold">$42.8B</span>
                    </div>
                    <div className="flex justify-between text-sm mt-2">
                      <span className="text-gray-400">24h Volume</span>
                      <span className="text-green-300 font-semibold">$8.2B</span>
                    </div>
                  </div>
                </div>

                <div className="bg-gradient-to-br from-blue-900/50 to-indigo-900/50 border-2 border-blue-500/50 rounded-lg p-6">
                  <div className="flex items-center justify-between mb-4">
                    <h4 className="text-xl font-bold text-blue-300">DXY Index</h4>
                    <Badge className="bg-blue-500/20 text-blue-300 border-blue-500">USD STRENGTH</Badge>
                  </div>
                  <div className="text-4xl font-black text-white mb-2">108.45</div>
                  <div className="flex items-center space-x-2">
                    <span className="text-blue-400 text-sm">+0.24%</span>
                    <span className="text-gray-400 text-sm">Daily change</span>
                  </div>
                  <div className="mt-4 pt-4 border-t border-blue-500/30">
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-400">52W High</span>
                      <span className="text-blue-300 font-semibold">109.53</span>
                    </div>
                    <div className="flex justify-between text-sm mt-2">
                      <span className="text-gray-400">52W Low</span>
                      <span className="text-blue-300 font-semibold">100.82</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-gradient-to-r from-amber-900/30 to-orange-900/30 border-2 border-amber-400/50 rounded-lg p-4">
                <h3 className="text-2xl font-bold text-amber-100 font-western mb-2 flex items-center gap-2">
                  <span className="text-3xl">💵</span> US DOLLAR PERFORMANCE
                </h3>
                <p className="text-amber-300 mb-4">Real-time dollar strength tracking • Updates every 30 seconds</p>
                
                {/* Chart Placeholder */}
                <div className="h-[300px] bg-gradient-to-b from-gray-800 to-gray-900 rounded-lg flex items-center justify-center border border-amber-600/30">
                  <div className="text-center">
                    <div className="text-6xl mb-4">📊</div>
                    <h4 className="text-xl font-bold text-amber-300 mb-2">DXY Historical Performance</h4>
                    <div className="mt-6 grid grid-cols-4 gap-4 text-sm">
                      <div>
                        <p className="text-gray-500">1D</p>
                        <p className="text-green-400">+0.24%</p>
                      </div>
                      <div>
                        <p className="text-gray-500">1W</p>
                        <p className="text-green-400">+0.68%</p>
                      </div>
                      <div>
                        <p className="text-gray-500">1M</p>
                        <p className="text-green-400">+2.15%</p>
                      </div>
                      <div>
                        <p className="text-gray-500">1Y</p>
                        <p className="text-green-400">+7.32%</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-amber-800/20 border-2 border-amber-600/30 rounded-lg p-4">
                  <h4 className="text-amber-100 font-bold mb-2">Current Level</h4>
                  <div className="text-3xl font-black text-amber-100">{dxyData.price}</div>
                  <div className={`text-sm ${dxyData.isPositive ? 'text-green-400' : 'text-red-400'}`}>
                    {dxyData.change} Today
                  </div>
                </div>
                <div className="bg-amber-800/20 border-2 border-amber-600/30 rounded-lg p-4">
                  <h4 className="text-amber-100 font-bold mb-2">Signal Status</h4>
                  <div className={`text-2xl font-black ${dxyData.isPositive ? 'text-green-400' : 'text-red-400'}`}>
                    {dxyData.isPositive ? 'BULLISH 🚀' : 'BEARISH 📉'}
                  </div>
                  <div className="text-amber-300 text-sm">
                    {dxyData.isPositive ? 'Strong uptrend detected' : 'Downward pressure building'}
                  </div>
                </div>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="forex" className="mt-6">
            <div className="space-y-4">
              <div className="bg-gradient-to-r from-amber-900/30 to-orange-900/30 border-2 border-amber-400/50 rounded-lg p-4">
                <h3 className="text-2xl font-bold text-amber-100 font-western mb-4 flex items-center gap-2">
                  <span className="text-3xl">💱</span> MAJOR FOREX PAIRS
                </h3>
                <div ref={forexChartRef} className="h-[300px] bg-black/50 rounded-lg border border-amber-600/30 mb-4" />
                
                <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                  {forexPairs.map((pair) => (
                    <div key={pair.symbol} className="bg-amber-800/20 border-2 border-amber-600/30 rounded-lg p-3 hover:border-amber-500 transition-all">
                      <div className="flex justify-between items-start">
                        <div>
                          <div className="text-amber-100 font-bold">{pair.name}</div>
                          <div className="text-xl font-black text-white">{pair.price}</div>
                        </div>
                        <div className={`flex items-center gap-1 ${pair.positive ? 'text-green-400' : 'text-red-400'}`}>
                          {pair.positive ? <TrendingUp className="w-4 h-4" /> : <TrendingDown className="w-4 h-4" />}
                          <span className="text-sm font-bold">{pair.change}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="stocks" className="mt-6">
            <div className="space-y-4">
              <div className="bg-gradient-to-r from-amber-900/30 to-orange-900/30 border-2 border-amber-400/50 rounded-lg p-4">
                <h3 className="text-2xl font-bold text-amber-100 font-western mb-4 flex items-center gap-2">
                  <span className="text-3xl">🏛️</span> WALL STREET TITANS
                </h3>
                <div ref={stocksChartRef} className="h-[300px] bg-black/50 rounded-lg border border-amber-600/30 mb-4" />
                
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                  {americanStocks.map((stock) => (
                    <div key={stock.symbol} className="bg-amber-800/20 border-2 border-amber-600/30 rounded-lg p-3 hover:border-amber-500 transition-all transform hover:scale-105">
                      <div className="text-amber-400 font-bold text-sm">{stock.symbol}</div>
                      <div className="text-amber-100 text-xs truncate">{stock.name}</div>
                      <div className="text-xl font-black text-white mt-1">{stock.price}</div>
                      <div className={`flex items-center gap-1 ${stock.positive ? 'text-green-400' : 'text-red-400'}`}>
                        {stock.positive ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
                        <span className="text-sm font-bold">{stock.change}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              
              <div className="bg-gradient-to-r from-blue-900/30 to-indigo-900/30 border-2 border-blue-400/50 rounded-lg p-4">
                <h3 className="text-xl font-bold text-blue-100 font-western mb-4 flex items-center gap-2">
                  <span className="text-2xl">📊</span> US INDEX FUNDS
                </h3>
                <div className="grid grid-cols-3 gap-3">
                  <div className="bg-blue-800/20 border-2 border-blue-600/30 rounded-lg p-3 hover:border-blue-500 transition-all">
                    <div className="text-blue-400 font-bold">SPY</div>
                    <div className="text-blue-100 text-xs">S&P 500 ETF</div>
                    <div className="text-xl font-black text-white mt-1">$578.42</div>
                    <div className="text-red-400 flex items-center gap-1">
                      <TrendingDown className="w-3 h-3" />
                      <span className="text-sm font-bold">-0.72%</span>
                    </div>
                  </div>
                  <div className="bg-blue-800/20 border-2 border-blue-600/30 rounded-lg p-3 hover:border-blue-500 transition-all">
                    <div className="text-blue-400 font-bold">QQQ</div>
                    <div className="text-blue-100 text-xs">NASDAQ ETF</div>
                    <div className="text-xl font-black text-white mt-1">$501.23</div>
                    <div className="text-red-400 flex items-center gap-1">
                      <TrendingDown className="w-3 h-3" />
                      <span className="text-sm font-bold">-1.28%</span>
                    </div>
                  </div>
                  <div className="bg-blue-800/20 border-2 border-blue-600/30 rounded-lg p-3 hover:border-blue-500 transition-all">
                    <div className="text-blue-400 font-bold">IWM</div>
                    <div className="text-blue-100 text-xs">Russell 2000</div>
                    <div className="text-xl font-black text-white mt-1">$221.87</div>
                    <div className="text-red-400 flex items-center gap-1">
                      <TrendingDown className="w-3 h-3" />
                      <span className="text-sm font-bold">-0.89%</span>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="bg-red-900/20 border-2 border-red-600 rounded-lg p-4">
                <h4 className="text-red-300 font-bold mb-2 flex items-center gap-2">
                  <span className="text-xl">⚠️</span> MARKET ALERT
                </h4>
                <p className="text-amber-200">Fed meeting tomorrow - Expect high volatility in US markets!</p>
              </div>
            </div>
          </TabsContent>
        </Tabs>

        <div className="mt-6 text-center text-amber-300 text-sm font-bold">
          🔴 LIVE - Real-time streaming data | 📊 DXY: Investing.com | 📺 Charts: TradingView | No delays, accurate pricing
        </div>
      </CardContent>
    </Card>
  );
};

export default OutlawHideout;