import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

const SecurityFeatures: React.FC = () => {
  const features = [
    {
      icon: "🧾",
      title: "No email or KYC needed",
      description: "all you need is your wallet."
    },
    {
      icon: "🔐",
      title: "Wallet-based login",
      description: "your keys, your crypto, always."
    },
    {
      icon: "🤝",
      title: "100% Non-Custodial",
      description: "Cowguana never holds your funds."
    },
    {
      icon: "📜",
      title: "Open-source code",
      description: "nothing hidden, everything transparent."
    },
    {
      icon: "🚫",
      title: "No trackers or analytics",
      description: "we respect your privacy."
    },
    {
      icon: "🛍️",
      title: "Self-claim NFTs on XRP.cafe",
      description: "no middlemen."
    },
    {
      icon: "🌍",
      title: "People-powered DeFi",
      description: "built by traders, for traders."
    },
    {
      icon: "🪙",
      title: "Transparent fees",
      description: "viewable before any trade."
    },
    {
      icon: "🌈",
      title: "Decentralized forever",
      description: "no CEO, no shutdown switch."
    }
  ];

  return (
    <Card className="bg-gradient-to-br from-gray-900/80 to-black/80 border-2 border-amber-400/60 shadow-2xl shadow-amber-500/20 backdrop-blur-sm">
      <CardHeader className="pb-4">
        <div className="text-center">
          <Badge className="bg-amber-600 text-white px-4 py-2 text-lg font-bold mb-4">
            🔐 SECURITY FIRST 🔐
          </Badge>
          <CardTitle className="text-3xl font-bold text-white mb-2">
            Why Cowguana is Safer Than Any Other DeFi Project
          </CardTitle>
        </div>
      </CardHeader>
      
      <CardContent className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {features.map((feature, index) => (
            <div
              key={index}
              className="bg-gray-800/50 border border-amber-400/30 rounded-lg p-4 hover:bg-gray-700/50 hover:border-amber-400/60 transition-all duration-300 hover:scale-105"
            >
              <div className="flex items-start gap-3">
                <span className="text-2xl flex-shrink-0">{feature.icon}</span>
                <div>
                  <h4 className="text-white font-bold text-lg mb-1">
                    {feature.title}
                  </h4>
                  <p className="text-gray-300 text-sm">
                    {feature.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
        
        <div className="text-center mt-8 p-6 bg-gradient-to-r from-amber-600/20 to-orange-600/20 border border-amber-400/50 rounded-xl">
          <p className="text-white text-xl font-semibold">
            At Cowguana, we're not just DeFi — we're{' '}
            <span className="text-amber-300 font-bold">for the people</span>. 🐄🦎🤠
          </p>
        </div>
      </CardContent>
    </Card>
  );
};

export default SecurityFeatures;