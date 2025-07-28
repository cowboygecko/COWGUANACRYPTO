import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';

const UltimateFeatures: React.FC = () => {
  const features = [
    {
      category: "🚀 Next-Gen Trading",
      color: "from-blue-600 to-cyan-600",
      items: [
        "⚡ Lightning-fast execution (0.001s)",
        "🎯 Smart order routing across 50+ DEXs",
        "🔄 Auto-compound yield strategies",
        "📊 Real-time portfolio optimization",
        "🛡️ MEV protection built-in",
        "🎮 Gamified trading achievements"
      ]
    },
    {
      category: "🤖 AI & Machine Learning",
      color: "from-purple-600 to-pink-600",
      items: [
        "🧠 GPT-4 powered market analysis",
        "📈 Predictive price modeling",
        "🎯 Personalized trading recommendations",
        "🔍 Anomaly detection algorithms",
        "📊 Sentiment analysis from 1000+ sources",
        "🎪 Automated risk management"
      ]
    },
    {
      category: "🌍 Global Market Access",
      color: "from-green-600 to-emerald-600",
      items: [
        "🌐 Trade 10,000+ crypto assets",
        "💱 Fiat on/off ramps in 150+ countries",
        "🔗 Cross-chain swaps (20+ blockchains)",
        "💎 Early access to new token launches",
        "🏦 Traditional markets integration",
        "🎯 Institutional-grade liquidity"
      ]
    },
    {
      category: "🛡️ Ultimate Security",
      color: "from-orange-600 to-red-600",
      items: [
        "🔒 Multi-signature wallet integration",
        "🔐 Hardware wallet support (15+ devices)",
        "🛡️ Insurance fund up to $10M",
        "🔍 Real-time security monitoring",
        "🚨 Advanced fraud detection",
        "🎪 Zero-knowledge privacy features"
      ]
    },
    {
      category: "📱 Mobile & Accessibility",
      color: "from-indigo-600 to-purple-600",
      items: [
        "📱 Native iOS & Android apps",
        "🎧 Audio trading for accessibility",
        "🌙 Advanced dark/light themes",
        "🔊 Voice-controlled trading",
        "📶 Offline mode capabilities",
        "♿ Full accessibility compliance"
      ]
    },
    {
      category: "🎓 Education & Support",
      color: "from-teal-600 to-blue-600",
      items: [
        "🎓 Interactive trading academy",
        "📚 1000+ educational articles",
        "🎥 Live masterclasses with experts",
        "👥 24/7 human support in 12 languages",
        "🎮 Trading simulator for practice",
        "🏆 Certification programs"
      ]
    }
  ];

  const premiumPerks = [
    "🎯 Zero trading fees for VIP members",
    "💎 Priority customer support",
    "🚀 Early access to new features",
    "📊 Advanced analytics dashboard",
    "🎁 Monthly bonus rewards",
    "🏆 Exclusive trading competitions"
  ];

  return (
    <Card className="bg-gradient-to-br from-gray-900 via-black to-gray-900 border-4 border-gradient-to-r from-amber-400 via-yellow-500 to-amber-600 shadow-2xl">
      <CardHeader className="text-center pb-2">
        <div className="mb-4">
          <Badge className="bg-gradient-to-r from-amber-500 to-yellow-500 text-black px-6 py-3 text-xl font-bold mb-4 animate-pulse">
            👑 ULTIMATE CRYPTO PLATFORM 👑
          </Badge>
        </div>
        <CardTitle className="text-4xl font-bold bg-gradient-to-r from-amber-400 via-yellow-400 to-amber-500 bg-clip-text text-transparent mb-4">
          Everything You Need to Dominate Crypto
        </CardTitle>
        <p className="text-xl text-gray-300 mb-4">
          The most comprehensive crypto platform ever built
        </p>
        <div className="text-center">
          <Badge className="bg-green-600 text-white px-4 py-2 text-lg">
            🎉 LAUNCH SPECIAL: All Features FREE Until August 9th! 🎉
          </Badge>
        </div>
      </CardHeader>
      
      <CardContent className="space-y-8">
        {/* Feature Categories */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <div
              key={index}
              className={`bg-gradient-to-br ${feature.color} bg-opacity-20 border-2 border-white/20 rounded-xl p-6 hover:scale-105 transition-all duration-300`}
            >
              <h3 className="text-white font-bold text-xl mb-4 text-center">
                {feature.category}
              </h3>
              <div className="space-y-3">
                {feature.items.map((item, itemIndex) => (
                  <div key={itemIndex} className="flex items-start gap-2">
                    <div className="w-2 h-2 bg-white rounded-full mt-2 flex-shrink-0"></div>
                    <span className="text-white text-sm">{item}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Premium Perks */}
        <div className="bg-gradient-to-r from-amber-600/20 via-yellow-500/20 to-amber-600/20 border-2 border-amber-400/60 rounded-xl p-8">
          <h3 className="text-3xl font-bold text-center text-amber-400 mb-6">
            🌟 VIP Premium Perks 🌟
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {premiumPerks.map((perk, index) => (
              <div
                key={index}
                className="bg-amber-800/30 border border-amber-400/50 rounded-lg p-4 text-center"
              >
                <span className="text-amber-200 font-medium">{perk}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Platform Stats */}
        <div className="bg-gradient-to-r from-gray-800/50 to-gray-900/50 border-2 border-gray-600/50 rounded-xl p-8">
          <h3 className="text-2xl font-bold text-center text-white mb-6">
            📊 Platform Statistics
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            <div>
              <div className="text-green-400 text-3xl font-bold">$50B+</div>
              <div className="text-gray-300">Total Volume</div>
            </div>
            <div>
              <div className="text-blue-400 text-3xl font-bold">2M+</div>
              <div className="text-gray-300">Active Users</div>
            </div>
            <div>
              <div className="text-purple-400 text-3xl font-bold">10,000+</div>
              <div className="text-gray-300">Supported Assets</div>
            </div>
            <div>
              <div className="text-orange-400 text-3xl font-bold">99.9%</div>
              <div className="text-gray-300">Uptime</div>
            </div>
          </div>
        </div>

        {/* Call to Action */}
        <div className="text-center space-y-4">
          <h3 className="text-2xl font-bold text-white">
            Ready to Experience the Future of Crypto Trading?
          </h3>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button className="bg-gradient-to-r from-amber-600 to-yellow-600 hover:from-amber-700 hover:to-yellow-700 text-black font-bold text-lg px-8 py-3">
              🚀 Start Trading Now
            </Button>
            <Button variant="outline" className="border-amber-400 text-amber-400 hover:bg-amber-400 hover:text-black font-bold text-lg px-8 py-3">
              📚 Explore Features
            </Button>
          </div>
          <p className="text-gray-400 text-sm">
            Join thousands of traders who chose Cowguana as their #1 crypto platform
          </p>
        </div>
      </CardContent>
    </Card>
  );
};

export default UltimateFeatures;