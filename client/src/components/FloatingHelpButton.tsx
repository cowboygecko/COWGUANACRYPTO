import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { X, HelpCircle } from 'lucide-react';

const FloatingHelpButton: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);

  const helpTopics = [
    {
      title: "🔗 How to Connect Wallet",
      content: "Click the wallet icon in the header and select your preferred wallet (Phantom for SOL, MetaMask for ETH/USDT, XUMM for XRP)."
    },
    {
      title: "📊 Reading the Charts",
      content: "Our TradingView charts show real-time prices. Green candles = price went up, red candles = price went down. Use MACD and RSI indicators for technical analysis."
    },
    {
      title: "⚡ Placing Trades",
      content: "Choose Long (bet price goes up) or Short (bet price goes down). Set your amount and leverage. Higher leverage = higher risk and reward."
    },
    {
      title: "💰 Understanding Leverage",
      content: "Leverage multiplies your buying power. 10x leverage means $100 controls $1000 worth of crypto. Use carefully - losses are also multiplied!"
    },
    {
      title: "🔄 Managing Positions",
      content: "Monitor your open positions in the Positions tab. Green = profit, red = loss. You can close positions anytime during market hours."
    },
    {
      title: "💬 Getting Support",
      content: "Join our Discord (discord.gg/zJ7caaP5) or follow @cowboygecko on X for live support and community help."
    }
  ];

  return (
    <>
      {/* Floating Help Button */}
      <div className="fixed bottom-6 right-6 z-50">
        <Button
          onClick={() => setIsOpen(true)}
          className="w-14 h-14 rounded-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-110"
          size="sm"
        >
          <HelpCircle className="h-6 w-6" />
        </Button>
      </div>

      {/* Help Modal */}
      {isOpen && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <Card className="w-full max-w-2xl max-h-[80vh] overflow-y-auto bg-gradient-to-br from-gray-900 to-black border-2 border-blue-400/70 shadow-2xl">
            <CardHeader className="flex flex-row items-center justify-between pb-4">
              <CardTitle className="text-blue-200 text-2xl font-bold flex items-center gap-2">
                <HelpCircle className="h-6 w-6" />
                Quick Help Guide
              </CardTitle>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setIsOpen(false)}
                className="text-gray-400 hover:text-white"
              >
                <X className="h-5 w-5" />
              </Button>
            </CardHeader>
            
            <CardContent className="space-y-4">
              {helpTopics.map((topic, index) => (
                <div
                  key={index}
                  className="bg-gray-800/50 border border-gray-600/50 rounded-lg p-4 hover:bg-gray-700/50 transition-colors"
                >
                  <h3 className="text-white font-bold text-lg mb-2">{topic.title}</h3>
                  <p className="text-gray-300 text-sm leading-relaxed">{topic.content}</p>
                </div>
              ))}
              
              <div className="text-center pt-4 border-t border-gray-600">
                <p className="text-gray-400 text-sm mb-4">Still need help?</p>
                <div className="flex justify-center gap-3">
                  <a href="https://discord.gg/zJ7caaP5" target="_blank" rel="noopener noreferrer">
                    <Button className="bg-indigo-600 hover:bg-indigo-500 text-white">
                      💬 Discord Support
                    </Button>
                  </a>
                  <a href="https://x.com/cowboygecko" target="_blank" rel="noopener noreferrer">
                    <Button className="bg-blue-600 hover:bg-blue-500 text-white">
                      🐦 @cowboygecko
                    </Button>
                  </a>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </>
  );
};

export default FloatingHelpButton;