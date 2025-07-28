import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';

const MobileOptimized: React.FC = () => {
  const mobileFeatures = [
    {
      icon: "📱",
      title: "Native Mobile Apps",
      description: "iOS & Android apps with full trading functionality"
    },
    {
      icon: "👆",
      title: "Touch-Optimized Trading",
      description: "Swipe to trade, pinch to zoom charts"
    },
    {
      icon: "🔔",
      title: "Push Notifications",
      description: "Real-time price alerts and market updates"
    },
    {
      icon: "📶",
      title: "Offline Mode",
      description: "View portfolios and charts without internet"
    },
    {
      icon: "🎯",
      title: "One-Tap Trading",
      description: "Execute trades with a single tap"
    },
    {
      icon: "📊",
      title: "Mobile Charts",
      description: "Full TradingView charts optimized for mobile"
    }
  ];

  return (
    <Card className="bg-gradient-to-br from-pink-900/40 to-rose-900/40 border-2 border-pink-400/70 shadow-2xl shadow-pink-500/30">
      <CardHeader>
        <div className="text-center">
          <Badge className="bg-pink-600 text-white px-4 py-2 text-lg font-bold mb-4">
            📱 MOBILE FIRST DESIGN 📱
          </Badge>
          <CardTitle className="text-3xl font-bold text-pink-200 mb-2">
            Trade Anywhere, Anytime
          </CardTitle>
          <p className="text-pink-100">
            Fully optimized for mobile trading on the go
          </p>
        </div>
      </CardHeader>
      
      <CardContent className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {mobileFeatures.map((feature, index) => (
            <div
              key={index}
              className="bg-pink-800/30 border border-pink-400/50 rounded-lg p-4 text-center hover:bg-pink-700/30 transition-all"
            >
              <div className="text-4xl mb-3">{feature.icon}</div>
              <h3 className="text-pink-200 font-bold text-lg mb-2">{feature.title}</h3>
              <p className="text-pink-100 text-sm">{feature.description}</p>
            </div>
          ))}
        </div>

        <div className="bg-gradient-to-r from-pink-600/20 to-rose-600/20 border border-pink-400/50 rounded-xl p-6 text-center">
          <h3 className="text-pink-200 font-bold text-xl mb-4">
            🚀 Coming Soon: Mobile Apps
          </h3>
          <p className="text-pink-100 mb-4">
            Get notified when our mobile apps launch with exclusive early access
          </p>
          <Button className="bg-pink-600 hover:bg-pink-500 text-white px-6 py-2">
            Join Mobile Beta
          </Button>
        </div>
      </CardContent>
    </Card>
  );
};

export default MobileOptimized;