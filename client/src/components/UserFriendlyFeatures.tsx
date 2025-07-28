import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';

const UserFriendlyFeatures: React.FC = () => {
  const features = [
    {
      icon: "🎯",
      title: "One-Click Trading",
      description: "Simple interface that makes complex derivatives trading accessible to everyone",
      benefit: "No confusing menus or hidden options"
    },
    {
      icon: "📱",
      title: "Mobile Optimized",
      description: "Trade from anywhere with our responsive design that works on all devices",
      benefit: "Full functionality on phone, tablet, or desktop"
    },
    {
      icon: "🔄",
      title: "Real-Time Updates",
      description: "Live prices, instant notifications, and real-time chat keep you connected",
      benefit: "Never miss a market opportunity"
    },
    {
      icon: "🎮",
      title: "Gamified Experience",
      description: "Play chess, earn rewards, join the community - trading made fun and social",
      benefit: "Entertainment while you trade"
    },
    {
      icon: "📚",
      title: "Built-in Learning",
      description: "Tooltips, guides, and helpful hints throughout the platform",
      benefit: "Learn as you go with contextual help"
    },
    {
      icon: "⚡",
      title: "Lightning Fast",
      description: "Optimized for speed with instant wallet connections and quick transactions",
      benefit: "Trade at the speed of thought"
    }
  ];

  return (
    <Card className="bg-gradient-to-br from-green-900/40 to-emerald-900/40 border-2 border-green-400/70 shadow-2xl shadow-green-500/30 backdrop-blur-sm">
      <CardHeader className="pb-4">
        <div className="text-center">
          <Badge className="bg-green-600 text-white px-4 py-2 text-lg font-bold mb-4">
            🌟 USER-FRIENDLY DESIGN 🌟
          </Badge>
          <CardTitle className="text-3xl font-bold text-green-200 mb-2">
            Built for Real People, Not Just Experts
          </CardTitle>
          <p className="text-green-100">
            We've designed every feature with your experience in mind
          </p>
        </div>
      </CardHeader>
      
      <CardContent className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {features.map((feature, index) => (
            <div
              key={index}
              className="bg-green-800/30 border border-green-400/50 rounded-xl p-4 hover:bg-green-700/30 hover:border-green-400/70 transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-green-500/20"
            >
              <div className="text-center mb-3">
                <span className="text-4xl block mb-2">{feature.icon}</span>
                <h4 className="text-green-100 font-bold text-lg">
                  {feature.title}
                </h4>
              </div>
              <p className="text-green-200 text-sm mb-3 text-center">
                {feature.description}
              </p>
              <div className="bg-green-600/20 border border-green-400/40 rounded-lg p-2">
                <p className="text-green-100 text-xs text-center">
                  ✨ <strong>{feature.benefit}</strong>
                </p>
              </div>
            </div>
          ))}
        </div>
        
        <div className="text-center mt-8 p-6 bg-gradient-to-r from-green-600/20 to-emerald-600/20 border border-green-400/50 rounded-xl">
          <h3 className="text-green-200 text-xl font-bold mb-3">
            🎯 Our Promise to You
          </h3>
          <p className="text-green-100 text-lg mb-4">
            "If it's not easy to use, we haven't finished building it yet."
          </p>
          <p className="text-green-200 text-sm">
            Every feature is tested by real traders to ensure it makes sense and works smoothly.
          </p>
        </div>
      </CardContent>
    </Card>
  );
};

export default UserFriendlyFeatures;