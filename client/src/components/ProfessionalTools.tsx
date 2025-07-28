import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

const ProfessionalTools: React.FC = () => {
  const tools = [
    {
      category: "Trading Tools",
      icon: "⚡",
      items: [
        "Advanced Order Types (OCO, Trailing Stop)",
        "Portfolio Rebalancing",
        "DCA (Dollar Cost Averaging)",
        "Copy Trading from Top Performers",
        "Automated Trading Bots",
        "Risk Management Calculator"
      ]
    },
    {
      category: "Analytics Suite",
      icon: "📈",
      items: [
        "Technical Analysis Indicators (100+)",
        "On-Chain Data Analysis",
        "Social Sentiment Tracking",
        "Whale Movement Alerts",
        "Market Correlation Matrix",
        "Backtesting Engine"
      ]
    },
    {
      category: "DeFi Integration",
      icon: "🔗",
      items: [
        "Yield Farming Optimizer",
        "Liquidity Pool Analytics",
        "Cross-Chain Bridge",
        "NFT Marketplace Integration",
        "Staking Rewards Calculator",
        "Gas Fee Optimization"
      ]
    },
    {
      category: "Research Center",
      icon: "🔍",
      items: [
        "Real-Time News Aggregation",
        "Fundamental Analysis Reports",
        "Token Audit Scanner",
        "Roadmap Tracker",
        "Team & Partnership Analysis",
        "Regulatory Impact Assessment"
      ]
    }
  ];

  return (
    <Card className="bg-gradient-to-br from-emerald-900/40 to-teal-900/40 border-2 border-emerald-400/70 shadow-2xl shadow-emerald-500/30">
      <CardHeader>
        <div className="text-center">
          <Badge className="bg-emerald-600 text-white px-4 py-2 text-lg font-bold mb-4">
            🏆 PROFESSIONAL GRADE TOOLS 🏆
          </Badge>
          <CardTitle className="text-3xl font-bold text-emerald-200 mb-2">
            Everything You Need to Dominate Crypto
          </CardTitle>
          <p className="text-emerald-100">
            Institutional-level tools available to everyone
          </p>
        </div>
      </CardHeader>
      
      <CardContent className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {tools.map((tool, index) => (
            <div
              key={index}
              className="bg-emerald-800/30 border border-emerald-400/50 rounded-xl p-6 hover:bg-emerald-700/30 transition-all duration-300"
            >
              <div className="flex items-center gap-3 mb-4">
                <span className="text-3xl">{tool.icon}</span>
                <h3 className="text-emerald-200 font-bold text-xl">{tool.category}</h3>
              </div>
              <div className="space-y-2">
                {tool.items.map((item, itemIndex) => (
                  <div key={itemIndex} className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-emerald-400 rounded-full"></div>
                    <span className="text-emerald-100 text-sm">{item}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Coming Soon Features */}
        <div className="bg-gradient-to-r from-emerald-600/20 to-teal-600/20 border border-emerald-400/50 rounded-xl p-6">
          <h3 className="text-emerald-200 text-xl font-bold mb-4 text-center">
            🚀 Coming Soon - Next-Level Features
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="text-center">
              <div className="text-2xl mb-2">🤖</div>
              <div className="text-emerald-200 font-bold">AI Trading Assistant</div>
              <div className="text-emerald-300 text-sm">GPT-powered market analysis</div>
            </div>
            <div className="text-center">
              <div className="text-2xl mb-2">📱</div>
              <div className="text-emerald-200 font-bold">Mobile App</div>
              <div className="text-emerald-300 text-sm">Trade on the go</div>
            </div>
            <div className="text-center">
              <div className="text-2xl mb-2">🎮</div>
              <div className="text-emerald-200 font-bold">Trading Tournaments</div>
              <div className="text-emerald-300 text-sm">Compete for prizes</div>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default ProfessionalTools;