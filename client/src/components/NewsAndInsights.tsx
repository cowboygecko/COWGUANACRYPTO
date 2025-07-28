import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';

const NewsAndInsights: React.FC = () => {
  const news = [
    {
      title: "Bitcoin ETF Approval Sparks Institutional Interest",
      summary: "Major financial institutions are increasing crypto allocations following regulatory clarity.",
      impact: "BULLISH",
      timeAgo: "2h ago",
      category: "Regulatory"
    },
    {
      title: "Ethereum Layer 2 Solutions See Record Adoption",
      summary: "Transaction costs drop 90% as users migrate to L2 networks.",
      impact: "BULLISH",
      timeAgo: "4h ago",
      category: "Technology"
    },
    {
      title: "DeFi Protocol Launches Revolutionary Yield Strategy",
      summary: "New automated market maker offers 15% APY with reduced impermanent loss.",
      impact: "NEUTRAL",
      timeAgo: "6h ago",
      category: "DeFi"
    },
    {
      title: "Central Bank Digital Currency Pilot Program Expands",
      summary: "Three major economies announce CBDC trials affecting crypto adoption.",
      impact: "BEARISH",
      timeAgo: "8h ago",
      category: "Regulatory"
    }
  ];

  const insights = [
    {
      title: "Market Analysis: Bull Run Continuation Signals",
      author: "Chief Analyst",
      readTime: "5 min",
      tags: ["Technical Analysis", "Market Trends"]
    },
    {
      title: "DeFi Summer 2.0: Top Protocols to Watch",
      author: "DeFi Specialist",
      readTime: "8 min",
      tags: ["DeFi", "Yield Farming"]
    },
    {
      title: "NFT Market Evolution: Beyond Art and Gaming",
      author: "NFT Expert",
      readTime: "6 min",
      tags: ["NFTs", "Utility Tokens"]
    }
  ];

  const getImpactColor = (impact: string) => {
    switch (impact) {
      case 'BULLISH': return 'bg-green-600 text-white';
      case 'BEARISH': return 'bg-red-600 text-white';
      default: return 'bg-gray-600 text-white';
    }
  };

  return (
    <Card className="bg-gradient-to-br from-orange-900/40 to-red-900/40 border-2 border-orange-400/70 shadow-2xl shadow-orange-500/30">
      <CardHeader>
        <div className="text-center">
          <Badge className="bg-orange-600 text-white px-4 py-2 text-lg font-bold mb-4">
            📰 MARKET INTELLIGENCE 📰
          </Badge>
          <CardTitle className="text-3xl font-bold text-orange-200 mb-2">
            Breaking News & Expert Insights
          </CardTitle>
          <p className="text-orange-100">
            Stay ahead with real-time market-moving news and analysis
          </p>
        </div>
      </CardHeader>
      
      <CardContent className="space-y-6">
        {/* Breaking News */}
        <div>
          <h3 className="text-orange-200 font-bold text-xl mb-4 flex items-center gap-2">
            🚨 Market-Moving News
          </h3>
          <div className="space-y-4">
            {news.map((item, index) => (
              <div
                key={index}
                className="bg-orange-800/30 border border-orange-400/50 rounded-lg p-4 hover:bg-orange-700/30 transition-all"
              >
                <div className="flex justify-between items-start mb-2">
                  <div className="flex gap-2">
                    <Badge className={getImpactColor(item.impact)}>
                      {item.impact}
                    </Badge>
                    <Badge variant="outline" className="text-orange-300 border-orange-400">
                      {item.category}
                    </Badge>
                  </div>
                  <span className="text-orange-300 text-sm">{item.timeAgo}</span>
                </div>
                <h4 className="text-orange-200 font-bold text-lg mb-2">{item.title}</h4>
                <p className="text-orange-100 text-sm">{item.summary}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Expert Insights */}
        <div>
          <h3 className="text-orange-200 font-bold text-xl mb-4 flex items-center gap-2">
            💡 Expert Insights & Analysis
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {insights.map((insight, index) => (
              <div
                key={index}
                className="bg-orange-800/30 border border-orange-400/50 rounded-lg p-4 hover:bg-orange-700/30 transition-all cursor-pointer"
              >
                <h4 className="text-orange-200 font-bold mb-2">{insight.title}</h4>
                <div className="text-orange-300 text-sm mb-3">
                  By {insight.author} • {insight.readTime} read
                </div>
                <div className="flex flex-wrap gap-1 mb-3">
                  {insight.tags.map((tag, tagIndex) => (
                    <Badge key={tagIndex} variant="outline" className="text-xs text-orange-300 border-orange-400">
                      {tag}
                    </Badge>
                  ))}
                </div>
                <Button size="sm" className="w-full bg-orange-600 hover:bg-orange-500 text-white">
                  Read Full Analysis
                </Button>
              </div>
            ))}
          </div>
        </div>

        {/* Market Sentiment Tracker */}
        <div className="bg-gradient-to-r from-orange-600/20 to-red-600/20 border border-orange-400/50 rounded-xl p-6">
          <h3 className="text-orange-200 font-bold text-xl mb-4 text-center">
            📊 Real-Time Sentiment Analysis
          </h3>
          <div className="grid grid-cols-3 gap-4 text-center">
            <div>
              <div className="text-green-400 text-3xl font-bold">73%</div>
              <div className="text-green-300">Social Bullish</div>
            </div>
            <div>
              <div className="text-orange-400 text-3xl font-bold">68</div>
              <div className="text-orange-300">Fear & Greed</div>
            </div>
            <div>
              <div className="text-blue-400 text-3xl font-bold">+$2.1B</div>
              <div className="text-blue-300">Net Inflows</div>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default NewsAndInsights;