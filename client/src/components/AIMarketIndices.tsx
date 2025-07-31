import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { AlertCircle, TrendingUp, TrendingDown, Activity, Brain, BarChart3, Zap } from 'lucide-react';
import { cn } from '@/lib/utils';

interface IndexData {
  symbol: string;
  name: string;
  price: number;
  change: number;
  changePercent: number;
  dayHigh: number;
  dayLow: number;
  volume: string;
  marketCap: string;
  pe: number;
  fiftyTwoWeekHigh: number;
  fiftyTwoWeekLow: number;
}

interface AISignal {
  strength: number; // 0-100
  direction: 'bullish' | 'bearish' | 'neutral';
  confidence: number; // 0-100
  signals: string[];
  technicalScore: number; // 0-100
  fundamentalScore: number; // 0-100
  sentimentScore: number; // 0-100
  recommendation: string;
  riskLevel: 'low' | 'medium' | 'high';
}

const AIMarketIndices: React.FC = () => {
  const [selectedIndex, setSelectedIndex] = useState<'SPX' | 'NASDAQ' | 'DJI'>('SPX');
  const [indices, setIndices] = useState<Record<string, IndexData>>({
    SPX: {
      symbol: 'SPX',
      name: 'S&P 500',
      price: 5892.75,
      change: -42.50,
      changePercent: -0.72,
      dayHigh: 5935.25,
      dayLow: 5880.50,
      volume: '3.2B',
      marketCap: '47.1T',
      pe: 22.8,
      fiftyTwoWeekHigh: 5935.25,
      fiftyTwoWeekLow: 4103.78
    },
    NASDAQ: {
      symbol: 'NASDAQ',
      name: 'NASDAQ Composite',
      price: 20156.25,
      change: -258.75,
      changePercent: -1.28,
      dayHigh: 20415.50,
      dayLow: 20125.00,
      volume: '5.8B',
      marketCap: '25.3T',
      pe: 31.2,
      fiftyTwoWeekHigh: 20415.50,
      fiftyTwoWeekLow: 14477.57
    },
    DJI: {
      symbol: 'DJI',
      name: 'Dow Jones Industrial',
      price: 42863.86,
      change: -305.47,
      changePercent: -0.71,
      dayHigh: 43169.33,
      dayLow: 42750.00,
      volume: '425M',
      marketCap: '14.2T',
      pe: 20.5,
      fiftyTwoWeekHigh: 43169.33,
      fiftyTwoWeekLow: 31429.82
    }
  });

  const [aiSignals, setAiSignals] = useState<Record<string, AISignal>>({
    SPX: {
      strength: 68,
      direction: 'bullish',
      confidence: 82,
      signals: [
        'RSI showing oversold bounce at 32',
        'MACD bullish crossover forming',
        'Support holding at 50-day MA',
        'Volume spike on recent dip'
      ],
      technicalScore: 75,
      fundamentalScore: 65,
      sentimentScore: 58,
      recommendation: 'BUY on pullback - Strong support at current levels with oversold bounce likely',
      riskLevel: 'medium'
    },
    NASDAQ: {
      strength: 45,
      direction: 'neutral',
      confidence: 70,
      signals: [
        'Tech sector rotation ongoing',
        'Resistance at 20,400 level',
        'Decreasing volume on rallies',
        'VIX elevated above 20'
      ],
      technicalScore: 50,
      fundamentalScore: 60,
      sentimentScore: 40,
      recommendation: 'HOLD - Wait for clearer direction above 20,400 resistance',
      riskLevel: 'high'
    },
    DJI: {
      strength: 72,
      direction: 'bullish',
      confidence: 78,
      signals: [
        'Blue chips showing strength',
        'Defensive sectors leading',
        'Accumulation pattern forming',
        'Dividend yields attractive'
      ],
      technicalScore: 70,
      fundamentalScore: 80,
      sentimentScore: 65,
      recommendation: 'ACCUMULATE - Quality dividend stocks offering value',
      riskLevel: 'low'
    }
  });

  // Simulate real-time updates
  useEffect(() => {
    const interval = setInterval(() => {
      setIndices(prev => {
        const updated = { ...prev };
        Object.keys(updated).forEach(key => {
          const index = updated[key];
          const randomChange = (Math.random() - 0.5) * 20;
          index.price += randomChange;
          index.change += randomChange;
          index.changePercent = (index.change / (index.price - index.change)) * 100;
        });
        return updated;
      });

      // Update AI signals confidence
      setAiSignals(prev => {
        const updated = { ...prev };
        Object.keys(updated).forEach(key => {
          updated[key].confidence = Math.min(100, Math.max(50, updated[key].confidence + (Math.random() - 0.5) * 5));
        });
        return updated;
      });
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  const currentIndex = indices[selectedIndex];
  const currentSignal = aiSignals[selectedIndex];

  const getDirectionColor = (direction: string) => {
    switch (direction) {
      case 'bullish': return 'text-green-500';
      case 'bearish': return 'text-red-500';
      default: return 'text-yellow-500';
    }
  };

  const getRiskColor = (risk: string) => {
    switch (risk) {
      case 'low': return 'bg-green-500';
      case 'medium': return 'bg-yellow-500';
      default: return 'bg-red-500';
    }
  };

  return (
    <div className="w-full space-y-6">
      <Card className="bg-gradient-to-br from-gray-900 via-blue-950 to-gray-900 border-blue-600">
        <CardHeader>
          <CardTitle className="text-3xl font-black text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-400 flex items-center gap-3">
            <Brain className="w-8 h-8 text-cyan-400" />
            AI Market Intelligence Hub
          </CardTitle>
          <CardDescription className="text-gray-300">
            Advanced AI analysis of major US market indices with real-time signals
          </CardDescription>
        </CardHeader>
        <CardContent>
          {/* Index Selector Tabs */}
          <Tabs value={selectedIndex} onValueChange={(value) => setSelectedIndex(value as any)}>
            <TabsList className="grid w-full grid-cols-3 bg-gray-800">
              <TabsTrigger value="SPX" className="data-[state=active]:bg-blue-600">
                S&P 500
              </TabsTrigger>
              <TabsTrigger value="NASDAQ" className="data-[state=active]:bg-blue-600">
                NASDAQ
              </TabsTrigger>
              <TabsTrigger value="DJI" className="data-[state=active]:bg-blue-600">
                Dow Jones
              </TabsTrigger>
            </TabsList>

            <TabsContent value={selectedIndex} className="space-y-6 mt-6">
              {/* Price and Stats Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Price Card */}
                <Card className="bg-gray-800 border-gray-700">
                  <CardHeader>
                    <CardTitle className="text-xl flex items-center justify-between">
                      {currentIndex.name}
                      <Badge variant={currentIndex.change >= 0 ? 'default' : 'destructive'}>
                        {currentIndex.change >= 0 ? <TrendingUp className="w-4 h-4" /> : <TrendingDown className="w-4 h-4" />}
                      </Badge>
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div>
                        <p className="text-3xl font-bold text-white">
                          {currentIndex.price.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                        </p>
                        <p className={cn(
                          "text-lg font-semibold",
                          currentIndex.change >= 0 ? "text-green-500" : "text-red-500"
                        )}>
                          {currentIndex.change >= 0 ? '+' : ''}{currentIndex.change.toFixed(2)} ({currentIndex.changePercent.toFixed(2)}%)
                        </p>
                      </div>
                      <div className="grid grid-cols-2 gap-4 text-sm">
                        <div>
                          <p className="text-gray-400">Day High</p>
                          <p className="font-semibold">{currentIndex.dayHigh.toLocaleString()}</p>
                        </div>
                        <div>
                          <p className="text-gray-400">Day Low</p>
                          <p className="font-semibold">{currentIndex.dayLow.toLocaleString()}</p>
                        </div>
                        <div>
                          <p className="text-gray-400">Volume</p>
                          <p className="font-semibold">{currentIndex.volume}</p>
                        </div>
                        <div>
                          <p className="text-gray-400">P/E Ratio</p>
                          <p className="font-semibold">{currentIndex.pe}</p>
                        </div>
                      </div>
                      <div className="pt-2 border-t border-gray-700">
                        <div className="flex justify-between text-sm">
                          <span className="text-gray-400">52W Range</span>
                          <span className="font-semibold">
                            {currentIndex.fiftyTwoWeekLow.toLocaleString()} - {currentIndex.fiftyTwoWeekHigh.toLocaleString()}
                          </span>
                        </div>
                        <Progress 
                          value={((currentIndex.price - currentIndex.fiftyTwoWeekLow) / (currentIndex.fiftyTwoWeekHigh - currentIndex.fiftyTwoWeekLow)) * 100} 
                          className="mt-2"
                        />
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* AI Signal Card */}
                <Card className="bg-gray-800 border-gray-700">
                  <CardHeader>
                    <CardTitle className="text-xl flex items-center justify-between">
                      AI Signal Analysis
                      <Badge className={getRiskColor(currentSignal.riskLevel)}>
                        Risk: {currentSignal.riskLevel.toUpperCase()}
                      </Badge>
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <Zap className={cn("w-6 h-6", getDirectionColor(currentSignal.direction))} />
                          <span className={cn("text-2xl font-bold uppercase", getDirectionColor(currentSignal.direction))}>
                            {currentSignal.direction}
                          </span>
                        </div>
                        <div className="text-right">
                          <p className="text-sm text-gray-400">Signal Strength</p>
                          <p className="text-2xl font-bold">{currentSignal.strength}%</p>
                        </div>
                      </div>

                      <div className="space-y-2">
                        <div className="flex justify-between items-center">
                          <span className="text-gray-400">AI Confidence</span>
                          <span className="font-semibold">{currentSignal.confidence.toFixed(1)}%</span>
                        </div>
                        <Progress value={currentSignal.confidence} className="h-2" />
                      </div>

                      <div className="grid grid-cols-3 gap-2 text-center">
                        <div className="bg-gray-700 rounded-lg p-2">
                          <p className="text-xs text-gray-400">Technical</p>
                          <p className="text-lg font-bold text-blue-400">{currentSignal.technicalScore}%</p>
                        </div>
                        <div className="bg-gray-700 rounded-lg p-2">
                          <p className="text-xs text-gray-400">Fundamental</p>
                          <p className="text-lg font-bold text-green-400">{currentSignal.fundamentalScore}%</p>
                        </div>
                        <div className="bg-gray-700 rounded-lg p-2">
                          <p className="text-xs text-gray-400">Sentiment</p>
                          <p className="text-lg font-bold text-purple-400">{currentSignal.sentimentScore}%</p>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* AI Insights */}
              <Card className="bg-gray-800 border-gray-700">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Activity className="w-5 h-5 text-cyan-400" />
                    AI Trading Signals
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {currentSignal.signals.map((signal, index) => (
                      <div key={index} className="flex items-start gap-3">
                        <AlertCircle className="w-5 h-5 text-yellow-400 mt-0.5" />
                        <p className="text-gray-300">{signal}</p>
                      </div>
                    ))}
                  </div>
                  <div className="mt-6 p-4 bg-gradient-to-r from-blue-900 to-purple-900 rounded-lg">
                    <p className="text-sm font-semibold text-cyan-300 mb-2">AI RECOMMENDATION</p>
                    <p className="text-white font-medium">{currentSignal.recommendation}</p>
                  </div>
                </CardContent>
              </Card>

              {/* Market Analysis Grid */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <Card className="bg-gradient-to-br from-blue-900 to-blue-800 border-blue-600">
                  <CardHeader className="pb-2">
                    <CardTitle className="text-lg flex items-center gap-2">
                      <BarChart3 className="w-5 h-5" />
                      Market Breadth
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-2">
                      <div className="flex justify-between">
                        <span className="text-sm">Advancing</span>
                        <span className="font-bold text-green-400">68%</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-sm">Declining</span>
                        <span className="font-bold text-red-400">32%</span>
                      </div>
                      <Progress value={68} className="h-2 bg-red-900" />
                    </div>
                  </CardContent>
                </Card>

                <Card className="bg-gradient-to-br from-purple-900 to-purple-800 border-purple-600">
                  <CardHeader className="pb-2">
                    <CardTitle className="text-lg flex items-center gap-2">
                      <Brain className="w-5 h-5" />
                      AI Forecast
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-2">
                      <div className="flex justify-between">
                        <span className="text-sm">1 Week</span>
                        <span className="font-bold text-green-400">+1.8%</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-sm">1 Month</span>
                        <span className="font-bold text-green-400">+3.2%</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-sm">3 Months</span>
                        <span className="font-bold text-yellow-400">+0.5%</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="bg-gradient-to-br from-green-900 to-green-800 border-green-600">
                  <CardHeader className="pb-2">
                    <CardTitle className="text-lg flex items-center gap-2">
                      <Activity className="w-5 h-5" />
                      Volatility Index
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-2">
                      <div className="flex justify-between">
                        <span className="text-sm">VIX</span>
                        <span className="font-bold text-yellow-400">18.5</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-sm">Status</span>
                        <span className="font-bold text-green-400">Normal</span>
                      </div>
                      <Progress value={18.5} max={40} className="h-2" />
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>
    </div>
  );
};

export default AIMarketIndices;