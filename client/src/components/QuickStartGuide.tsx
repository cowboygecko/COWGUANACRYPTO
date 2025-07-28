import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { ChevronRight, ChevronDown } from 'lucide-react';

const QuickStartGuide: React.FC = () => {
  const [isExpanded, setIsExpanded] = useState(false);

  const steps = [
    {
      icon: "🔗",
      title: "Connect Your Wallet",
      description: "Click 'Connect Wallet' and choose Phantom (SOL), MetaMask (ETH), or XUMM (XRP)",
      tip: "Your wallet is your login - no passwords needed!"
    },
    {
      icon: "🎯",
      title: "Select a Trading Pair",
      description: "Choose from BTC/USDT, ETH/USDT, SOL/USDT, XRP/USDT, or others in the left sidebar",
      tip: "Each pair shows real-time prices and 24h changes"
    },
    {
      icon: "📊",
      title: "Analyze the Chart",
      description: "Use the TradingView chart to analyze price movements and technical indicators",
      tip: "Charts show live market data with MACD and RSI indicators"
    },
    {
      icon: "⚡",
      title: "Place Your Trade",
      description: "Enter amount, choose leverage (up to 200x), select Long or Short, then confirm",
      tip: "Start with lower leverage if you're new to derivatives trading"
    },
    {
      icon: "👥",
      title: "Join the Community",
      description: "Chat with other traders in the Saloon, play chess, and follow updates",
      tip: "Our Discord and X communities are great for tips and support"
    }
  ];

  return (
    <Card className="bg-gradient-to-br from-blue-900/40 to-purple-900/40 border-2 border-blue-400/70 shadow-2xl shadow-blue-500/30 backdrop-blur-sm">
      <CardHeader className="pb-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Badge className="bg-blue-600 text-white px-3 py-1">
              🚀 NEW USER?
            </Badge>
            <CardTitle className="text-blue-200 text-xl font-bold">
              Quick Start Guide
            </CardTitle>
          </div>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setIsExpanded(!isExpanded)}
            className="text-blue-300 hover:text-blue-100"
          >
            {isExpanded ? <ChevronDown className="h-4 w-4" /> : <ChevronRight className="h-4 w-4" />}
          </Button>
        </div>
      </CardHeader>
      
      {isExpanded && (
        <CardContent className="space-y-4">
          {steps.map((step, index) => (
            <div
              key={index}
              className="flex items-start gap-4 p-4 bg-blue-500/20 border border-blue-400/50 rounded-lg hover:bg-blue-500/30 transition-all duration-300"
            >
              <div className="flex-shrink-0">
                <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center text-white font-bold text-sm">
                  {index + 1}
                </div>
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-xl">{step.icon}</span>
                  <h4 className="text-blue-100 font-bold">{step.title}</h4>
                </div>
                <p className="text-blue-200 text-sm mb-2">{step.description}</p>
                <div className="bg-blue-600/30 border border-blue-400/50 rounded px-3 py-1">
                  <p className="text-blue-100 text-xs">💡 <strong>Tip:</strong> {step.tip}</p>
                </div>
              </div>
            </div>
          ))}
          
          <div className="text-center mt-6 p-4 bg-gradient-to-r from-blue-600/20 to-purple-600/20 border border-blue-400/50 rounded-xl">
            <p className="text-blue-200 text-sm mb-3">
              Need help? Our community is here for you!
            </p>
            <div className="flex justify-center gap-3">
              <a href="https://discord.gg/zJ7caaP5" target="_blank" rel="noopener noreferrer">
                <Button size="sm" className="bg-indigo-600 hover:bg-indigo-500 text-white">
                  💬 Discord Support
                </Button>
              </a>
              <a href="https://x.com/cowboygecko" target="_blank" rel="noopener noreferrer">
                <Button size="sm" className="bg-blue-600 hover:bg-blue-500 text-white">
                  🐦 Follow @cowboygecko
                </Button>
              </a>
            </div>
          </div>
        </CardContent>
      )}
    </Card>
  );
};

export default QuickStartGuide;