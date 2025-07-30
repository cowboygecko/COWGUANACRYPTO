import React, { useState } from 'react';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

interface IPOPrediction {
  id: number;
  company: string;
  ticker: string;
  ipoDate: string;
  expectedPrice: string;
  volatilityRating: 'EXTREME' | 'HIGH' | 'MODERATE' | 'LOW';
  firstDayPrediction: string;
  weekPrediction: string;
  sector: string;
  marketCap: string;
  description: string;
  riskFactors: string[];
  catalysts: string[];
}

interface NewsItem {
  id: number;
  headline: string;
  content: string;
  category: 'Breaking' | 'Market Analysis' | 'Crypto' | 'Traditional' | 'Tech' | 'Regulation';
  impact: 'High' | 'Medium' | 'Low';
  timestamp: Date;
  author: string;
  readTime: string;
  tags: string[];
}

const CowguanaDaily: React.FC = () => {
  const [activeTab, setActiveTab] = useState('ipos');

  // August 2025 IPO Volatility Predictions
  const ipoPredictions: IPOPrediction[] = [
    {
      id: 1,
      company: "Neurosphere AI",
      ticker: "NRAI",
      ipoDate: "August 5, 2025",
      expectedPrice: "$45-52",
      volatilityRating: "EXTREME",
      firstDayPrediction: "+185% to +220%",
      weekPrediction: "+350% to +450%",
      sector: "Artificial Intelligence",
      marketCap: "$12.5B",
      description: "Revolutionary AGI company with breakthrough neural processing technology",
      riskFactors: ["Regulatory uncertainty", "Competition from big tech", "Valuation concerns"],
      catalysts: ["Pentagon contract rumored", "Partnership with major cloud provider", "Patent approval pending"]
    },
    {
      id: 2,
      company: "Quantum Dynamics Corp",
      ticker: "QDYN",
      ipoDate: "August 8, 2025",
      expectedPrice: "$78-85",
      volatilityRating: "EXTREME",
      firstDayPrediction: "+140% to +180%",
      weekPrediction: "+280% to +380%",
      sector: "Quantum Computing",
      marketCap: "$28.3B",
      description: "Leading quantum computing hardware manufacturer with 1000+ qubit systems",
      riskFactors: ["Technology still experimental", "High cash burn", "Limited revenue"],
      catalysts: ["IBM partnership", "Breakthrough in error correction", "Government funding secured"]
    },
    {
      id: 3,
      company: "BioRegen Therapeutics",
      ticker: "BRGT",
      ipoDate: "August 12, 2025",
      expectedPrice: "$22-26",
      volatilityRating: "HIGH",
      firstDayPrediction: "+80% to +120%",
      weekPrediction: "+150% to +200%",
      sector: "Biotechnology",
      marketCap: "$5.8B",
      description: "Gene therapy company with FDA-approved treatment for aging reversal",
      riskFactors: ["Clinical trial risks", "FDA scrutiny", "Ethical concerns"],
      catalysts: ["Phase 3 results pending", "Celebrity endorsements", "Insurance coverage approval"]
    },
    {
      id: 4,
      company: "SpaceLink Communications",
      ticker: "SLNK",
      ipoDate: "August 15, 2025",
      expectedPrice: "$32-38",
      volatilityRating: "HIGH",
      firstDayPrediction: "+95% to +130%",
      weekPrediction: "+180% to +250%",
      sector: "Space Technology",
      marketCap: "$8.2B",
      description: "Satellite internet constellation competing with Starlink",
      riskFactors: ["Launch delays", "Orbital debris", "Regulatory hurdles"],
      catalysts: ["Military contracts", "Rural broadband subsidies", "International expansion"]
    },
    {
      id: 5,
      company: "CryptoVault Holdings",
      ticker: "CVLT",
      ipoDate: "August 19, 2025",
      expectedPrice: "$58-65",
      volatilityRating: "EXTREME",
      firstDayPrediction: "+200% to +300%",
      weekPrediction: "+400% to +600%",
      sector: "Cryptocurrency",
      marketCap: "$15.7B",
      description: "Largest institutional crypto custody platform going public",
      riskFactors: ["Crypto market volatility", "Regulatory changes", "Security breaches"],
      catalysts: ["ETF approvals", "Major bank partnerships", "Bitcoin at new ATH"]
    },
    {
      id: 6,
      company: "FusionPower Systems",
      ticker: "FSPW",
      ipoDate: "August 22, 2025",
      expectedPrice: "$88-95",
      volatilityRating: "MODERATE",
      firstDayPrediction: "+45% to +65%",
      weekPrediction: "+80% to +120%",
      sector: "Clean Energy",
      marketCap: "$32.1B",
      description: "First commercial fusion energy company with working reactor",
      riskFactors: ["Technology complexity", "High capital requirements", "Competition"],
      catalysts: ["Grid connection approved", "Government subsidies", "Carbon credit sales"]
    },
    {
      id: 7,
      company: "MetaVerse Realty",
      ticker: "MVRT",
      ipoDate: "August 26, 2025",
      expectedPrice: "$15-18",
      volatilityRating: "HIGH",
      firstDayPrediction: "+110% to +150%",
      weekPrediction: "+200% to +300%",
      sector: "Virtual Real Estate",
      marketCap: "$3.2B",
      description: "Largest virtual real estate platform in the metaverse",
      riskFactors: ["Metaverse adoption rate", "Competition", "Virtual asset valuation"],
      catalysts: ["Apple Vision Pro integration", "Fortune 500 tenants", "Gaming partnerships"]
    },
    {
      id: 8,
      company: "RoboLogix Inc",
      ticker: "RBLX",
      ipoDate: "August 29, 2025",
      expectedPrice: "$42-48",
      volatilityRating: "HIGH",
      firstDayPrediction: "+75% to +95%",
      weekPrediction: "+140% to +180%",
      sector: "Robotics & Automation",
      marketCap: "$9.8B",
      description: "Humanoid robots for consumer and enterprise markets",
      riskFactors: ["Manufacturing delays", "Safety concerns", "Labor union opposition"],
      catalysts: ["Amazon warehouse deal", "Consumer pre-orders", "AI breakthrough"]
    }
  ];

  // Latest News Items
  const newsItems: NewsItem[] = [
    {
      id: 1,
      headline: "Fed Hints at Surprise Rate Cut - Markets Rally 3%",
      content: "Federal Reserve officials suggest potential rate cuts in Q3 2025 as inflation cools faster than expected. Tech stocks lead the rally with NASDAQ up 3.8%.",
      category: "Breaking",
      impact: "High",
      timestamp: new Date(Date.now() - 3600000),
      author: "Sarah Chen",
      readTime: "3 min",
      tags: ["Fed", "Interest Rates", "Market Rally"]
    },
    {
      id: 2,
      headline: "Bitcoin Breaks $150K as Institutional FOMO Peaks",
      content: "Bitcoin surges past $150,000 for the first time as major pension funds announce crypto allocations. Trading volume hits record $500B in 24 hours.",
      category: "Crypto",
      impact: "High",
      timestamp: new Date(Date.now() - 7200000),
      author: "Mike Rodriguez",
      readTime: "5 min",
      tags: ["Bitcoin", "Institutional Investment", "ATH"]
    },
    {
      id: 3,
      headline: "AI Chip Shortage Worsens - NVDA Stock Soars",
      content: "Global shortage of AI processing chips intensifies as demand from data centers explodes. NVIDIA announces emergency production increase.",
      category: "Tech",
      impact: "Medium",
      timestamp: new Date(Date.now() - 10800000),
      author: "Lisa Wang",
      readTime: "4 min",
      tags: ["AI", "Semiconductors", "NVIDIA"]
    },
    {
      id: 4,
      headline: "China Unveils Digital Yuan 2.0 with Smart Contracts",
      content: "People's Bank of China launches upgraded digital currency with programmable money features. International banks rush to integrate.",
      category: "Traditional",
      impact: "High",
      timestamp: new Date(Date.now() - 14400000),
      author: "David Liu",
      readTime: "6 min",
      tags: ["CBDC", "China", "Digital Currency"]
    },
    {
      id: 5,
      headline: "Tesla Announces Flying Car Division - Stock Up 15%",
      content: "Elon Musk reveals Tesla's entry into vertical takeoff vehicles with 2026 launch target. Pre-orders exceed 100,000 in first hour.",
      category: "Tech",
      impact: "Medium",
      timestamp: new Date(Date.now() - 18000000),
      author: "Tom Bradley",
      readTime: "4 min",
      tags: ["Tesla", "Innovation", "Transportation"]
    },
    {
      id: 6,
      headline: "SEC Approves First Tokenized Stock Exchange",
      content: "Groundbreaking approval allows 24/7 trading of tokenized stocks on blockchain. Traditional exchanges scramble to compete.",
      category: "Regulation",
      impact: "High",
      timestamp: new Date(Date.now() - 21600000),
      author: "Rachel Park",
      readTime: "7 min",
      tags: ["SEC", "Tokenization", "Blockchain"]
    }
  ];

  const getVolatilityColor = (rating: IPOPrediction['volatilityRating']) => {
    const colors = {
      'EXTREME': 'bg-red-100 text-red-800 border-red-300',
      'HIGH': 'bg-orange-100 text-orange-800 border-orange-300',
      'MODERATE': 'bg-yellow-100 text-yellow-800 border-yellow-300',
      'LOW': 'bg-green-100 text-green-800 border-green-300'
    };
    return colors[rating];
  };

  const getImpactColor = (impact: NewsItem['impact']) => {
    const colors = {
      'High': 'bg-red-500',
      'Medium': 'bg-yellow-500',
      'Low': 'bg-green-500'
    };
    return colors[impact];
  };

  return (
    <Card className="bg-gradient-to-br from-gray-900 via-purple-900/20 to-blue-900/20 border-3 border-purple-500 shadow-2xl shadow-purple-500/50">
      <CardHeader className="pb-4">
        <div className="text-center">
          <Badge className="bg-gradient-to-r from-purple-800 to-blue-700 text-white px-8 py-4 text-2xl font-bold mb-4 shadow-2xl border-2 border-purple-500">
            📰 COWGUANA DAILY - FINANCIAL NEWS & PREDICTIONS 📈
          </Badge>
          <p className="text-purple-100 text-lg font-bold">
            Breaking News • IPO Volatility Predictions • Market Analysis
          </p>
        </div>
      </CardHeader>

      <CardContent>
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full grid-cols-3 bg-purple-900/50 border-2 border-purple-600">
            <TabsTrigger 
              value="ipos" 
              className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-purple-600 data-[state=active]:to-blue-600 font-bold"
            >
              🚀 August IPOs
            </TabsTrigger>
            <TabsTrigger 
              value="news"
              className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-purple-600 data-[state=active]:to-blue-600 font-bold"
            >
              📰 Latest News
            </TabsTrigger>
            <TabsTrigger 
              value="analysis"
              className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-purple-600 data-[state=active]:to-blue-600 font-bold"
            >
              📊 Market Analysis
            </TabsTrigger>
          </TabsList>

          <TabsContent value="ipos" className="mt-6 space-y-4">
            <div className="bg-gradient-to-r from-red-900/30 to-orange-900/30 border-2 border-red-400/50 rounded-lg p-4 mb-6">
              <h3 className="text-2xl font-bold text-red-100 mb-2">⚠️ AUGUST 2025 IPO VOLATILITY ALERT</h3>
              <p className="text-red-200">Extreme volatility expected! These IPOs could see massive swings. Trade with caution!</p>
            </div>

            {ipoPredictions.map((ipo) => (
              <Card key={ipo.id} className="bg-gradient-to-r from-gray-800/90 to-gray-700/90 border-2 border-purple-400/50 hover:border-purple-300 transition-all duration-300">
                <CardContent className="p-6">
                  <div className="flex flex-wrap items-center gap-2 mb-3">
                    <h3 className="text-lg lg:text-xl font-bold text-purple-100">{ipo.company}</h3>
                    <Badge variant="outline" className="bg-purple-700/30 text-purple-300 border-purple-500 text-xs">
                      {ipo.ticker}
                    </Badge>
                    <Badge className={`${getVolatilityColor(ipo.volatilityRating)} border text-xs`}>
                      {ipo.volatilityRating}
                    </Badge>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                    <div>
                      <p className="text-gray-400 text-sm">IPO Date</p>
                      <p className="text-white font-semibold">{ipo.ipoDate}</p>
                    </div>
                    <div>
                      <p className="text-gray-400 text-sm">Expected Price Range</p>
                      <p className="text-white font-semibold">{ipo.expectedPrice}</p>
                    </div>
                    <div>
                      <p className="text-gray-400 text-sm">First Day Prediction</p>
                      <p className="text-green-400 font-bold">{ipo.firstDayPrediction}</p>
                    </div>
                    <div>
                      <p className="text-gray-400 text-sm">Week 1 Prediction</p>
                      <p className="text-green-300 font-bold">{ipo.weekPrediction}</p>
                    </div>
                  </div>

                  <p className="text-sm text-gray-300 mb-4 line-clamp-2">{ipo.description}</p>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <h4 className="text-sm text-red-400 font-semibold mb-2">🚨 Risk Factors</h4>
                      <ul className="text-xs text-gray-400 space-y-1">
                        {ipo.riskFactors.map((risk, idx) => (
                          <li key={idx} className="truncate">• {risk}</li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <h4 className="text-sm text-green-400 font-semibold mb-2">🚀 Catalysts</h4>
                      <ul className="text-xs text-gray-400 space-y-1">
                        {ipo.catalysts.map((catalyst, idx) => (
                          <li key={idx} className="truncate">• {catalyst}</li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="mt-4 flex flex-wrap gap-2">
                    <Badge variant="outline" className="bg-gray-700 text-gray-300">
                      {ipo.sector}
                    </Badge>
                    <Badge variant="outline" className="bg-gray-700 text-gray-300">
                      Market Cap: {ipo.marketCap}
                    </Badge>
                  </div>
                </CardContent>
              </Card>
            ))}
          </TabsContent>

          <TabsContent value="news" className="mt-6 space-y-4">
            {newsItems.map((news) => (
              <Card key={news.id} className="bg-gradient-to-r from-gray-800/90 to-gray-700/90 border-2 border-blue-400/50 hover:border-blue-300 transition-all duration-300">
                <CardContent className="p-6">
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <div className={`w-2 h-2 rounded-full ${getImpactColor(news.impact)}`}></div>
                        <Badge variant="outline" className="bg-blue-700/30 text-blue-300 border-blue-500">
                          {news.category}
                        </Badge>
                        <span className="text-xs text-gray-500">
                          {news.timestamp.toLocaleTimeString()} • {news.readTime}
                        </span>
                      </div>
                      <h3 className="text-lg font-bold text-blue-100 mb-2 line-clamp-2">{news.headline}</h3>
                      <p className="text-sm text-gray-300 mb-3 line-clamp-3">{news.content}</p>
                      <div className="flex items-center justify-between">
                        <div className="flex flex-wrap gap-1">
                          {news.tags.map((tag, idx) => (
                            <Badge key={idx} variant="outline" className="bg-blue-900/30 text-blue-300 border-blue-500/50 text-xs">
                              #{tag}
                            </Badge>
                          ))}
                        </div>
                        <span className="text-sm text-gray-500">By {news.author}</span>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </TabsContent>

          <TabsContent value="analysis" className="mt-6 space-y-6">
            {/* Market Indices Section */}
            <Card className="bg-gradient-to-r from-gray-800/90 to-gray-700/90 border-2 border-green-400/50">
              <CardContent className="p-6">
                <h3 className="text-2xl font-bold text-green-100 mb-4">📈 Live Market Indices</h3>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="bg-gradient-to-br from-blue-900/50 to-indigo-900/50 border-2 border-blue-500/50 rounded-lg p-6">
                    <div className="flex items-center justify-between mb-4">
                      <h4 className="text-xl font-bold text-blue-300">S&P 500 (ES)</h4>
                      <Badge className="bg-blue-500/20 text-blue-300 border-blue-500">FUTURES</Badge>
                    </div>
                    <div className="text-4xl font-black text-white mb-2">5,892.75</div>
                    <div className="flex items-center space-x-2 mb-4">
                      <span className="text-green-400 text-sm font-semibold">+32.50 (+0.55%)</span>
                      <span className="text-gray-400 text-sm">Today</span>
                    </div>
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-400">Day Range</span>
                        <span className="text-blue-300">5,865 - 5,895</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-400">52W Range</span>
                        <span className="text-blue-300">4,950 - 5,925</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-400">Volume</span>
                        <span className="text-blue-300">1.2M contracts</span>
                      </div>
                    </div>
                  </div>

                  <div className="bg-gradient-to-br from-purple-900/50 to-pink-900/50 border-2 border-purple-500/50 rounded-lg p-6">
                    <div className="flex items-center justify-between mb-4">
                      <h4 className="text-xl font-bold text-purple-300">NASDAQ (NQ)</h4>
                      <Badge className="bg-purple-500/20 text-purple-300 border-purple-500">FUTURES</Badge>
                    </div>
                    <div className="text-4xl font-black text-white mb-2">20,156.25</div>
                    <div className="flex items-center space-x-2 mb-4">
                      <span className="text-green-400 text-sm font-semibold">+125.75 (+0.63%)</span>
                      <span className="text-gray-400 text-sm">Today</span>
                    </div>
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-400">Day Range</span>
                        <span className="text-purple-300">20,025 - 20,175</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-400">52W Range</span>
                        <span className="text-purple-300">16,850 - 20,250</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-400">Volume</span>
                        <span className="text-purple-300">485K contracts</span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="mt-4 bg-gradient-to-r from-amber-900/30 to-orange-900/30 border border-amber-500/30 rounded-lg p-4">
                  <h4 className="text-lg font-semibold text-amber-300 mb-2">📰 Market News</h4>
                  <ul className="space-y-2 text-sm text-gray-300">
                    <li className="flex items-start">
                      <span className="text-green-400 mr-2">•</span>
                      <span>Tech earnings beat expectations - NASDAQ futures surge on strong guidance</span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-yellow-400 mr-2">•</span>
                      <span>Fed minutes suggest pause in rate hikes - Markets rally on dovish tone</span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-red-400 mr-2">•</span>
                      <span>Geopolitical tensions ease - Risk-on sentiment returns to equity markets</span>
                    </li>
                  </ul>
                </div>
              </CardContent>
            </Card>

            {/* Trading Signals & Patterns */}
            <Card className="bg-gradient-to-r from-gray-800/90 to-gray-700/90 border-2 border-amber-400/50">
              <CardContent className="p-6">
                <h3 className="text-2xl font-bold text-amber-100 mb-4">🕯️ Trading Signals & Candle Patterns</h3>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="bg-amber-900/30 border border-amber-500/30 rounded-lg p-4">
                    <h4 className="text-lg font-semibold text-amber-300 mb-3">Top Candle Patterns Today</h4>
                    <div className="space-y-3">
                      <div className="bg-gray-800/50 rounded p-3">
                        <div className="flex justify-between items-center mb-1">
                          <span className="font-semibold text-green-400">Bullish Engulfing</span>
                          <Badge className="bg-green-500/20 text-green-300 text-xs">BUY</Badge>
                        </div>
                        <p className="text-xs text-gray-400">Spotted on SPY 4H chart - Strong reversal signal</p>
                      </div>
                      <div className="bg-gray-800/50 rounded p-3">
                        <div className="flex justify-between items-center mb-1">
                          <span className="font-semibold text-yellow-400">Doji Star</span>
                          <Badge className="bg-yellow-500/20 text-yellow-300 text-xs">NEUTRAL</Badge>
                        </div>
                        <p className="text-xs text-gray-400">QQQ daily - Indecision at resistance</p>
                      </div>
                      <div className="bg-gray-800/50 rounded p-3">
                        <div className="flex justify-between items-center mb-1">
                          <span className="font-semibold text-green-400">Morning Star</span>
                          <Badge className="bg-green-500/20 text-green-300 text-xs">BUY</Badge>
                        </div>
                        <p className="text-xs text-gray-400">IWM weekly - Bullish reversal forming</p>
                      </div>
                      <div className="bg-gray-800/50 rounded p-3">
                        <div className="flex justify-between items-center mb-1">
                          <span className="font-semibold text-red-400">Shooting Star</span>
                          <Badge className="bg-red-500/20 text-red-300 text-xs">SELL</Badge>
                        </div>
                        <p className="text-xs text-gray-400">DIA 1H - Rejection at highs</p>
                      </div>
                    </div>
                  </div>

                  <div className="bg-blue-900/30 border border-blue-500/30 rounded-lg p-4">
                    <h4 className="text-lg font-semibold text-blue-300 mb-3">Best Trading Signals</h4>
                    <div className="space-y-3">
                      <div className="bg-gray-800/50 rounded p-3">
                        <h5 className="font-semibold text-blue-400 mb-1">RSI + MACD Combo</h5>
                        <p className="text-xs text-gray-400">Best for: Swing trading</p>
                        <p className="text-xs text-green-400">Win rate: 68%</p>
                      </div>
                      <div className="bg-gray-800/50 rounded p-3">
                        <h5 className="font-semibold text-blue-400 mb-1">EMA Crossover (9/21)</h5>
                        <p className="text-xs text-gray-400">Best for: Trend following</p>
                        <p className="text-xs text-green-400">Win rate: 62%</p>
                      </div>
                      <div className="bg-gray-800/50 rounded p-3">
                        <h5 className="font-semibold text-blue-400 mb-1">Volume Profile + Support</h5>
                        <p className="text-xs text-gray-400">Best for: Day trading</p>
                        <p className="text-xs text-green-400">Win rate: 71%</p>
                      </div>
                      <div className="bg-gray-800/50 rounded p-3">
                        <h5 className="font-semibold text-blue-400 mb-1">Fibonacci + Bollinger</h5>
                        <p className="text-xs text-gray-400">Best for: Scalping</p>
                        <p className="text-xs text-green-400">Win rate: 65%</p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="mt-6 bg-gradient-to-r from-green-900/30 to-emerald-900/30 border border-green-500/30 rounded-lg p-4">
                  <h4 className="text-lg font-semibold text-green-300 mb-2">💡 Pro Trading Tips</h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-gray-300">
                    <div>
                      <p className="mb-2"><span className="text-green-400">✓</span> Always wait for candle close confirmation</p>
                      <p className="mb-2"><span className="text-green-400">✓</span> Combine patterns with volume analysis</p>
                      <p><span className="text-green-400">✓</span> Use multiple timeframes for context</p>
                    </div>
                    <div>
                      <p className="mb-2"><span className="text-green-400">✓</span> Set stop loss below pattern low/high</p>
                      <p className="mb-2"><span className="text-green-400">✓</span> Target 2:1 risk/reward minimum</p>
                      <p><span className="text-green-400">✓</span> Trade with the overall trend</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Original Market Analysis */}
            <Card className="bg-gradient-to-r from-gray-800/90 to-gray-700/90 border-2 border-purple-400/50">
              <CardContent className="p-6">
                <h3 className="text-2xl font-bold text-purple-100 mb-4">📊 Market Analysis Dashboard</h3>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="bg-purple-900/30 border border-purple-500/30 rounded-lg p-4">
                    <h4 className="text-lg font-semibold text-purple-300 mb-3">August 2025 Outlook</h4>
                    <ul className="space-y-2 text-sm text-gray-300">
                      <li>• IPO market heating up with 50+ filings</li>
                      <li>• Tech sector leads with AI/Quantum focus</li>
                      <li>• VIX predicted to spike above 30</li>
                      <li>• Retail participation at all-time highs</li>
                      <li>• Options volume breaking records</li>
                    </ul>
                  </div>

                  <div className="bg-blue-900/30 border border-blue-500/30 rounded-lg p-4">
                    <h4 className="text-lg font-semibold text-blue-300 mb-3">Key Indicators</h4>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span className="text-gray-400">S&P 500</span>
                        <span className="text-green-400 font-semibold">5,892 (+0.55%)</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-400">NASDAQ</span>
                        <span className="text-green-400 font-semibold">20,156 (+0.63%)</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-400">VIX</span>
                        <span className="text-red-400 font-semibold">28.5 (+15.2%)</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-400">10Y Treasury</span>
                        <span className="text-yellow-400 font-semibold">3.85% (-0.05)</span>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  );
};

export default CowguanaDaily;