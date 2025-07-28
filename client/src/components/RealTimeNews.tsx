import { useState, useEffect } from "react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Newspaper, TrendingUp, AlertCircle, Clock, ExternalLink, Zap } from "lucide-react";

interface NewsItem {
  id: number;
  title: string;
  source: string;
  time: string;
  impact: "high" | "medium" | "low";
  sentiment: "bullish" | "bearish" | "neutral";
  category: string;
  summary: string;
}

export function RealTimeNews() {
  const [news, setNews] = useState<NewsItem[]>([]);
  const [filter, setFilter] = useState<"all" | "high" | "bullish">("all");

  // Simulated news feed
  useEffect(() => {
    const newsItems: NewsItem[] = [
      {
        id: 1,
        title: "Bitcoin ETF Sees Record $500M Inflows in Single Day",
        source: "CoinDesk",
        time: "2 mins ago",
        impact: "high",
        sentiment: "bullish",
        category: "ETF",
        summary: "BlackRock's Bitcoin ETF recorded its highest single-day inflow, signaling strong institutional demand.",
      },
      {
        id: 2,
        title: "Ethereum Developers Announce Dencun Upgrade Date",
        source: "The Block",
        time: "15 mins ago",
        impact: "medium",
        sentiment: "bullish",
        category: "Technology",
        summary: "The much-anticipated Dencun upgrade set for March 2025, expected to reduce L2 costs by 90%.",
      },
      {
        id: 3,
        title: "Fed Maintains Interest Rates, Hints at Future Cuts",
        source: "Reuters",
        time: "32 mins ago",
        impact: "high",
        sentiment: "neutral",
        category: "Macro",
        summary: "Federal Reserve keeps rates unchanged but signals potential cuts in Q2 2025 based on inflation data.",
      },
      {
        id: 4,
        title: "Solana Network Experiences Brief Outage",
        source: "CryptoSlate",
        time: "45 mins ago",
        impact: "medium",
        sentiment: "bearish",
        category: "Network",
        summary: "Solana mainnet was down for 23 minutes due to validator issues, now fully operational.",
      },
      {
        id: 5,
        title: "MicroStrategy Acquires Additional 10,000 BTC",
        source: "Bloomberg",
        time: "1 hour ago",
        impact: "high",
        sentiment: "bullish",
        category: "Investment",
        summary: "MicroStrategy increases Bitcoin holdings to 210,000 BTC, worth over $24 billion at current prices.",
      },
      {
        id: 6,
        title: "XRP Wins Major Legal Victory Against SEC",
        source: "Forbes",
        time: "1.5 hours ago",
        impact: "high",
        sentiment: "bullish",
        category: "Regulation",
        summary: "Court rules XRP programmatic sales are not securities, paving way for broader crypto adoption.",
      },
    ];

    setNews(newsItems);

    // Simulate new news items
    const interval = setInterval(() => {
      const newItem: NewsItem = {
        id: Date.now(),
        title: "Breaking: Major Exchange Lists New Token",
        source: "CryptoNews",
        time: "Just now",
        impact: Math.random() > 0.5 ? "high" : "medium",
        sentiment: Math.random() > 0.5 ? "bullish" : "neutral",
        category: "Exchange",
        summary: "Leading exchange announces listing of promising new DeFi token.",
      };
      setNews(prev => [newItem, ...prev.slice(0, 5)]);
    }, 30000);

    return () => clearInterval(interval);
  }, []);

  const filteredNews = news.filter(item => {
    if (filter === "all") return true;
    if (filter === "high") return item.impact === "high";
    if (filter === "bullish") return item.sentiment === "bullish";
    return true;
  });

  const getImpactColor = (impact: string) => {
    switch (impact) {
      case "high":
        return "bg-red-600/20 text-red-400 border-red-600";
      case "medium":
        return "bg-yellow-600/20 text-yellow-400 border-yellow-600";
      case "low":
        return "bg-blue-600/20 text-blue-400 border-blue-600";
      default:
        return "";
    }
  };

  const getSentimentIcon = (sentiment: string) => {
    switch (sentiment) {
      case "bullish":
        return <TrendingUp className="w-4 h-4 text-green-500" />;
      case "bearish":
        return <TrendingUp className="w-4 h-4 text-red-500 rotate-180" />;
      default:
        return <AlertCircle className="w-4 h-4 text-gray-500" />;
    }
  };

  return (
    <Card className="p-6 bg-gradient-to-br from-gray-900 to-gray-950 border-gray-800">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-bold text-white flex items-center">
          <Newspaper className="w-6 h-6 mr-2 text-blue-500" />
          Real-Time Crypto News
        </h2>
        <div className="flex gap-2">
          <Badge 
            variant={filter === "all" ? "default" : "outline"}
            className="cursor-pointer"
            onClick={() => setFilter("all")}
          >
            All
          </Badge>
          <Badge 
            variant={filter === "high" ? "default" : "outline"}
            className="cursor-pointer"
            onClick={() => setFilter("high")}
          >
            High Impact
          </Badge>
          <Badge 
            variant={filter === "bullish" ? "default" : "outline"}
            className="cursor-pointer"
            onClick={() => setFilter("bullish")}
          >
            Bullish
          </Badge>
        </div>
      </div>

      {/* Live Indicator */}
      <div className="flex items-center gap-2 mb-4">
        <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
        <span className="text-sm text-gray-400">Live Feed Active</span>
        <Zap className="w-4 h-4 text-yellow-500 ml-auto" />
      </div>

      {/* News Feed */}
      <div className="space-y-3 max-h-[600px] overflow-y-auto">
        {filteredNews.map((item) => (
          <div
            key={item.id}
            className="p-4 bg-gray-900/50 rounded-lg hover:bg-gray-800/50 transition-all duration-200 border border-gray-800 hover:border-gray-700"
          >
            <div className="flex items-start justify-between gap-4">
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-2">
                  <Badge variant="outline" className={getImpactColor(item.impact)}>
                    {item.impact.toUpperCase()}
                  </Badge>
                  <Badge variant="outline" className="text-xs">
                    {item.category}
                  </Badge>
                  {getSentimentIcon(item.sentiment)}
                </div>
                <h3 className="font-semibold text-white mb-1 hover:text-blue-400 cursor-pointer">
                  {item.title}
                </h3>
                <p className="text-sm text-gray-400 mb-2">{item.summary}</p>
                <div className="flex items-center gap-4 text-xs text-gray-500">
                  <span className="flex items-center">
                    <Clock className="w-3 h-3 mr-1" />
                    {item.time}
                  </span>
                  <span>{item.source}</span>
                  <a href="#" className="flex items-center text-blue-400 hover:text-blue-300">
                    Read more
                    <ExternalLink className="w-3 h-3 ml-1" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Breaking News Alert */}
      <div className="mt-4 p-3 bg-gradient-to-r from-red-900/20 to-orange-900/20 rounded-lg border border-red-700/50">
        <div className="flex items-center">
          <AlertCircle className="w-5 h-5 text-red-500 mr-2 animate-pulse" />
          <span className="text-sm font-semibold text-red-400">
            BREAKING: Major announcement expected in 30 minutes
          </span>
        </div>
      </div>
    </Card>
  );
}