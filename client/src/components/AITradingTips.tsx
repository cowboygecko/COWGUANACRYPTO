import React, { useState, useEffect, useRef, useCallback } from 'react';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';

interface TradingTip {
  id: number;
  title: string;
  content: string;
  category: 'Technical' | 'Fundamental' | 'Risk Management' | 'Psychology' | 'Market Analysis' | 'Strategy';
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  timeToRead: string;
  aiConfidence: number;
  tags: string[];
  timestamp: Date;
}

const AITradingTips: React.FC = () => {
  const [tips, setTips] = useState<TradingTip[]>([]);
  const [loading, setLoading] = useState(false);
  const [hasMore, setHasMore] = useState(true);
  const observerRef = useRef<IntersectionObserver | null>(null);
  const loadingRef = useRef<HTMLDivElement | null>(null);

  // Generate AI trading tips
  const generateTips = useCallback((startId: number, count: number): TradingTip[] => {
    const categories: TradingTip['category'][] = ['Technical', 'Fundamental', 'Risk Management', 'Psychology', 'Market Analysis', 'Strategy'];
    const difficulties: TradingTip['difficulty'][] = ['Beginner', 'Intermediate', 'Advanced'];
    
    const tipTemplates = [
      {
        title: "Master the Art of Support and Resistance",
        content: "Support and resistance levels are key price points where buying or selling pressure tends to emerge. Use these levels to time your entries and exits. When price breaks above resistance, it often becomes new support.",
        category: 'Technical' as const,
        tags: ['support', 'resistance', 'technical analysis']
      },
      {
        title: "Risk Management: The 2% Rule",
        content: "Never risk more than 2% of your trading capital on a single trade. This ensures you can survive multiple losing trades while preserving capital for profitable opportunities.",
        category: 'Risk Management' as const,
        tags: ['risk management', 'position sizing', 'capital preservation']
      },
      {
        title: "Psychology: Control Your Emotions",
        content: "Fear and greed are a trader's worst enemies. Develop a trading plan and stick to it regardless of emotions. Set stop losses and take profits before entering trades.",
        category: 'Psychology' as const,
        tags: ['psychology', 'emotions', 'discipline']
      },
      {
        title: "Moving Averages: Trend Following Made Simple",
        content: "Use the 20, 50, and 200-day moving averages to identify trend direction. When price is above all three MAs, the trend is bullish. When below, it's bearish.",
        category: 'Technical' as const,
        tags: ['moving averages', 'trends', 'indicators']
      },
      {
        title: "Volume Confirms Price Action",
        content: "High volume during breakouts confirms the strength of the move. Low volume breakouts are often false signals. Always check volume alongside price movements.",
        category: 'Technical' as const,
        tags: ['volume', 'confirmation', 'breakouts']
      },
      {
        title: "Fundamental Analysis: Know Your Assets",
        content: "Research the underlying fundamentals of cryptocurrencies you're trading. Team, technology, partnerships, and use cases all impact long-term value.",
        category: 'Fundamental' as const,
        tags: ['fundamentals', 'research', 'valuation']
      },
      {
        title: "Market Cycles: Understanding Bull and Bear Markets",
        content: "Markets move in cycles. Learn to identify accumulation, markup, distribution, and markdown phases. Adjust your strategy based on the current market phase.",
        category: 'Market Analysis' as const,
        tags: ['market cycles', 'phases', 'timing']
      },
      {
        title: "Dollar Cost Averaging vs Lump Sum",
        content: "DCA reduces timing risk by spreading purchases over time. Lump sum investing can be more profitable in trending markets. Choose based on your risk tolerance.",
        category: 'Strategy' as const,
        tags: ['DCA', 'strategy', 'timing']
      },
      {
        title: "Reading Candlestick Patterns",
        content: "Doji, hammer, and engulfing patterns provide insights into market sentiment. Learn these basic patterns to improve your entry and exit timing.",
        category: 'Technical' as const,
        tags: ['candlesticks', 'patterns', 'sentiment']
      },
      {
        title: "The Importance of Backtesting",
        content: "Test your strategies on historical data before risking real money. Backtesting helps you understand strategy performance and refine your approach.",
        category: 'Strategy' as const,
        tags: ['backtesting', 'validation', 'strategy']
      },
      {
        title: "Correlation Analysis in Crypto",
        content: "Understand how different cryptocurrencies correlate with each other and traditional assets. This helps with portfolio diversification and risk management.",
        category: 'Market Analysis' as const,
        tags: ['correlation', 'diversification', 'portfolio']
      },
      {
        title: "Setting Realistic Profit Targets",
        content: "Set profit targets based on technical levels and risk-reward ratios. Aim for at least 2:1 reward-to-risk ratio to ensure long-term profitability.",
        category: 'Strategy' as const,
        tags: ['profit targets', 'risk-reward', 'planning']
      },
      {
        title: "News Trading: Timing is Everything",
        content: "Major news can cause significant price movements. Trade the reaction, not the news itself. Wait for confirmation before entering positions.",
        category: 'Fundamental' as const,
        tags: ['news trading', 'events', 'volatility']
      },
      {
        title: "Managing FOMO and FUD",
        content: "Fear of Missing Out (FOMO) and Fear, Uncertainty, Doubt (FUD) drive poor decisions. Stick to your plan and don't chase pumps or panic sell on dips.",
        category: 'Psychology' as const,
        tags: ['FOMO', 'FUD', 'emotional control']
      },
      {
        title: "Layer 1 vs Layer 2 Analysis",
        content: "Understand the difference between Layer 1 blockchains (Bitcoin, Ethereum) and Layer 2 solutions (Polygon, Lightning). Each has different investment characteristics.",
        category: 'Fundamental' as const,
        tags: ['blockchain layers', 'technology', 'scalability']
      }
    ];

    return Array.from({ length: count }, (_, index) => {
      const template = tipTemplates[Math.floor(Math.random() * tipTemplates.length)];
      const id = startId + index;
      
      return {
        id,
        title: `${template.title} ${id > 15 ? `(${Math.floor(id / 15) + 1})` : ''}`,
        content: template.content,
        category: template.category,
        difficulty: difficulties[Math.floor(Math.random() * difficulties.length)],
        timeToRead: `${Math.floor(Math.random() * 5) + 1} min read`,
        aiConfidence: Math.floor(Math.random() * 20) + 80,
        tags: template.tags,
        timestamp: new Date(Date.now() - Math.random() * 86400000 * 7) // Random time within last week
      };
    });
  }, []);

  // Load more tips
  const loadMoreTips = useCallback(() => {
    if (loading) return;
    
    setLoading(true);
    
    // Simulate API delay
    setTimeout(() => {
      const newTips = generateTips(tips.length, 10);
      setTips(prev => [...prev, ...newTips]);
      setLoading(false);
    }, 800);
  }, [tips.length, loading, generateTips]);

  // Initialize tips
  useEffect(() => {
    const initialTips = generateTips(0, 15);
    setTips(initialTips);
  }, [generateTips]);

  // Intersection observer for infinite scroll
  useEffect(() => {
    if (observerRef.current) observerRef.current.disconnect();

    observerRef.current = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && hasMore && !loading) {
          loadMoreTips();
        }
      },
      { threshold: 0.1 }
    );

    if (loadingRef.current) {
      observerRef.current.observe(loadingRef.current);
    }

    return () => {
      if (observerRef.current) observerRef.current.disconnect();
    };
  }, [loadMoreTips, hasMore, loading]);

  const getCategoryColor = (category: TradingTip['category']) => {
    const colors = {
      'Technical': 'bg-blue-100 text-blue-800 border-blue-300',
      'Fundamental': 'bg-green-100 text-green-800 border-green-300',
      'Risk Management': 'bg-red-100 text-red-800 border-red-300',
      'Psychology': 'bg-purple-100 text-purple-800 border-purple-300',
      'Market Analysis': 'bg-amber-100 text-amber-800 border-amber-300',
      'Strategy': 'bg-cyan-100 text-cyan-800 border-cyan-300'
    };
    return colors[category];
  };

  const getDifficultyColor = (difficulty: TradingTip['difficulty']) => {
    const colors = {
      'Beginner': 'bg-green-500',
      'Intermediate': 'bg-yellow-500',
      'Advanced': 'bg-red-500'
    };
    return colors[difficulty];
  };

  return (
    <Card className="bg-gradient-to-br from-gray-900 via-amber-900/20 to-red-900/20 border-3 border-amber-500 shadow-2xl shadow-amber-500/50">
      <CardHeader className="pb-4">
        <div className="text-center">
          <Badge className="bg-gradient-to-r from-blue-800 to-purple-700 text-white px-8 py-4 text-2xl font-bold mb-4 shadow-2xl border-2 border-blue-500">
            🤖 AI DAILY TRADING TIPS 🧠
          </Badge>
          <p className="text-amber-100 text-lg font-bold">
            Infinite wisdom from our AI trading algorithms. Scroll for more insights!
          </p>
        </div>
      </CardHeader>
      
      <CardContent className="space-y-6 max-h-[600px] overflow-y-auto">
        {tips.map((tip) => (
          <Card key={tip.id} className="bg-gradient-to-r from-gray-800/90 to-gray-700/90 border-2 border-amber-400/50 hover:border-amber-300 transition-all duration-300 hover:shadow-lg hover:shadow-amber-500/30">
            <CardContent className="p-6">
              <div className="flex flex-wrap gap-2 mb-3">
                <Badge className={`${getCategoryColor(tip.category)} border`}>
                  {tip.category}
                </Badge>
                <Badge variant="outline" className="bg-gray-700 text-gray-300 border-gray-500">
                  {tip.difficulty}
                </Badge>
                <Badge variant="outline" className="bg-gray-700 text-gray-300 border-gray-500">
                  {tip.timeToRead}
                </Badge>
                <div className="flex items-center space-x-1">
                  <div className={`w-2 h-2 rounded-full ${getDifficultyColor(tip.difficulty)}`}></div>
                  <span className="text-xs text-gray-400">AI Confidence: {tip.aiConfidence}%</span>
                </div>
              </div>
              
              <h3 className="text-amber-200 font-bold text-lg mb-3 leading-tight line-clamp-2">
                {tip.title}
              </h3>
              
              <p className="text-gray-300 text-sm leading-relaxed mb-4 line-clamp-3">
                {tip.content}
              </p>
              
              <div className="flex flex-wrap gap-1 mb-3">
                {tip.tags.map((tag, index) => (
                  <Badge key={index} variant="outline" className="bg-amber-900/30 text-amber-300 border-amber-500/50 text-xs">
                    #{tag}
                  </Badge>
                ))}
              </div>
              
              <div className="flex justify-between items-center text-xs text-gray-500">
                <span>Tip #{tip.id}</span>
                <span>{tip.timestamp.toLocaleDateString()}</span>
              </div>
            </CardContent>
          </Card>
        ))}
        
        {/* Loading indicator */}
        <div ref={loadingRef} className="text-center py-8">
          {loading ? (
            <div className="flex items-center justify-center space-x-2">
              <div className="animate-spin w-8 h-8 border-4 border-amber-500 border-t-transparent rounded-full"></div>
              <span className="text-amber-300 font-bold">Loading more AI insights...</span>
            </div>
          ) : (
            <div className="text-amber-400 font-bold">
              🧠 Scroll down for more AI trading wisdom!
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
};

export default AITradingTips;