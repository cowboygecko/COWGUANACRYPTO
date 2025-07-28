import React, { useState, useEffect } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

const LiveCountdownTimer: React.FC = () => {
  const [timeLeft, setTimeLeft] = useState('');
  const [isLive, setIsLive] = useState(false);

  useEffect(() => {
    // Fixed launch date: 2 weeks from July 26, 2025 = August 9, 2025
    const targetDate = new Date('2025-08-09T00:00:00');

    const updateCountdown = () => {
      const now = new Date().getTime();
      const distance = targetDate.getTime() - now;

      if (distance < 0) {
        setTimeLeft("LIVE NOW!");
        setIsLive(true);
        return;
      }

      const days = Math.floor(distance / (1000 * 60 * 60 * 24));
      const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((distance % (1000 * 60)) / 1000);

      setTimeLeft(`${days}d ${hours}h ${minutes}m ${seconds}s`);
    };

    updateCountdown();
    const timer = setInterval(updateCountdown, 1000);

    return () => clearInterval(timer);
  }, []);

  return (
    <div className="space-y-4">
      <Card className="bg-gradient-to-r from-amber-100 to-yellow-100 border-2 border-amber-400 shadow-lg">
        <CardContent className="p-4">
          <div className="flex flex-col md:flex-row items-center justify-between">
            <div className="flex items-center space-x-3 mb-2 md:mb-0">
              <div className="text-2xl">🚀</div>
              <div>
                <h3 className="font-bold text-amber-800 text-lg">
                  Live Platform Launch
                </h3>
                <p className="text-amber-700 text-sm">
                  Full trading & chess functionality
                </p>
              </div>
            </div>
          
          <div className="text-center">
            {isLive ? (
              <Badge className="bg-green-500 text-white text-xl px-4 py-2 animate-pulse">
                🎉 LIVE NOW! 🎉
              </Badge>
            ) : (
              <div className="bg-amber-800 text-white px-4 py-2 rounded-lg">
                <div className="font-mono text-xl font-bold">
                  {timeLeft}
                </div>
                <div className="text-xs opacity-90">
                  Until Full Launch
                </div>
              </div>
            )}
          </div>
          
          <div className="flex space-x-2 mt-2 md:mt-0">
            <Badge variant="outline" className="text-amber-700 border-amber-400">
              💹 Live Trading
            </Badge>
            <Badge variant="outline" className="text-amber-700 border-amber-400">
              ♟️ Live Chess
            </Badge>
          </div>
        </div>
      </CardContent>
    </Card>

    {/* NFT Announcement */}
    <Card className="bg-gradient-to-r from-cyan-400/40 to-blue-400/40 border-2 border-cyan-300 shadow-lg">
      <CardContent className="p-4">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-cyan-100 mb-2">
            🤠 Cowguana DEX Aggregator
          </h1>
          <p className="text-lg text-white">
            🚨 <strong className="text-cyan-200">Cowguana NFTs</strong> will drop on{' '}
            <a 
              href="https://xrp.cafe" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-cyan-300 underline hover:text-cyan-100 transition-colors"
            >
              XRP.cafe
            </a>{' '}
            as soon as the live trading timer hits zero!
          </p>
        </div>
      </CardContent>
    </Card>
  </div>
  );
};

export default LiveCountdownTimer;