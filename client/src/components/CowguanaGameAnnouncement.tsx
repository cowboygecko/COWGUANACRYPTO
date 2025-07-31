import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Gamepad2, Trophy, Coins, Map, Users, Zap } from 'lucide-react';

export default function CowguanaGameAnnouncement() {
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0
  });

  useEffect(() => {
    const launchDate = new Date("2025-09-01T00:00:00Z");

    const updateCountdown = () => {
      const now = new Date();
      const diff = launchDate.getTime() - now.getTime();

      if (diff <= 0) {
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 });
        return;
      }

      const days = Math.floor(diff / (1000 * 60 * 60 * 24));
      const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
      const minutes = Math.floor((diff / (1000 * 60)) % 60);
      const seconds = Math.floor((diff / 1000) % 60);

      setTimeLeft({ days, hours, minutes, seconds });
    };

    updateCountdown();
    const interval = setInterval(updateCountdown, 1000);

    return () => clearInterval(interval);
  }, []);

  const isLive = timeLeft.days === 0 && timeLeft.hours === 0 && timeLeft.minutes === 0 && timeLeft.seconds === 0;

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900/20 via-black to-blue-900/20 py-12 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Main Announcement Card */}
        <Card className="bg-gradient-to-br from-purple-900/50 to-blue-900/50 border-2 border-purple-500 shadow-2xl mb-8">
          <CardHeader className="text-center pb-4">
            <div className="text-6xl mb-4 animate-pulse">🐊</div>
            <CardTitle className="text-5xl font-bold bg-gradient-to-r from-yellow-400 to-orange-400 bg-clip-text text-transparent">
              Cowguana City
            </CardTitle>
            <p className="text-2xl text-blue-300 mt-2">
              Open World Reptile GTA Game + NFT Live Trading
            </p>
          </CardHeader>
          <CardContent className="text-center">
            {/* Countdown Timer */}
            <div className="bg-slate-900/80 rounded-xl p-6 mb-6 border border-purple-500/30">
              {isLive ? (
                <div className="text-3xl text-green-400 font-bold animate-pulse">
                  🚀 Cowguana Game is Live!
                </div>
              ) : (
                <>
                  <p className="text-purple-300 mb-4 text-lg">Game Launch Countdown</p>
                  <div className="grid grid-cols-4 gap-4">
                    <div className="bg-purple-900/50 rounded-lg p-4">
                      <div className="text-3xl font-bold text-yellow-400">{timeLeft.days}</div>
                      <div className="text-purple-300 text-sm">Days</div>
                    </div>
                    <div className="bg-purple-900/50 rounded-lg p-4">
                      <div className="text-3xl font-bold text-yellow-400">{timeLeft.hours}</div>
                      <div className="text-purple-300 text-sm">Hours</div>
                    </div>
                    <div className="bg-purple-900/50 rounded-lg p-4">
                      <div className="text-3xl font-bold text-yellow-400">{timeLeft.minutes}</div>
                      <div className="text-purple-300 text-sm">Minutes</div>
                    </div>
                    <div className="bg-purple-900/50 rounded-lg p-4">
                      <div className="text-3xl font-bold text-yellow-400">{timeLeft.seconds}</div>
                      <div className="text-purple-300 text-sm">Seconds</div>
                    </div>
                  </div>
                </>
              )}
            </div>

            {/* Game Features */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
              <div className="bg-purple-800/30 rounded-lg p-4 border border-purple-500/30">
                <Map className="h-8 w-8 text-purple-400 mb-2 mx-auto" />
                <h3 className="text-purple-300 font-bold mb-1">Open World</h3>
                <p className="text-purple-400 text-sm">Massive reptilian city to explore</p>
              </div>
              <div className="bg-purple-800/30 rounded-lg p-4 border border-purple-500/30">
                <Coins className="h-8 w-8 text-yellow-400 mb-2 mx-auto" />
                <h3 className="text-yellow-300 font-bold mb-1">NFT Trading</h3>
                <p className="text-yellow-400 text-sm">Live marketplace integration</p>
              </div>
              <div className="bg-purple-800/30 rounded-lg p-4 border border-purple-500/30">
                <Gamepad2 className="h-8 w-8 text-blue-400 mb-2 mx-auto" />
                <h3 className="text-blue-300 font-bold mb-1">GTA-Style Action</h3>
                <p className="text-blue-400 text-sm">Missions, heists & mayhem</p>
              </div>
              <div className="bg-purple-800/30 rounded-lg p-4 border border-purple-500/30">
                <Users className="h-8 w-8 text-green-400 mb-2 mx-auto" />
                <h3 className="text-green-300 font-bold mb-1">Multiplayer</h3>
                <p className="text-green-400 text-sm">Play with friends online</p>
              </div>
              <div className="bg-purple-800/30 rounded-lg p-4 border border-purple-500/30">
                <Trophy className="h-8 w-8 text-orange-400 mb-2 mx-auto" />
                <h3 className="text-orange-300 font-bold mb-1">Earn Rewards</h3>
                <p className="text-orange-400 text-sm">Complete missions for crypto</p>
              </div>
              <div className="bg-purple-800/30 rounded-lg p-4 border border-purple-500/30">
                <Zap className="h-8 w-8 text-pink-400 mb-2 mx-auto" />
                <h3 className="text-pink-300 font-bold mb-1">Fast & Furious</h3>
                <p className="text-pink-400 text-sm">High-speed reptile racing</p>
              </div>
            </div>

            {/* Call to Actions */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-6">
              <Button 
                className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-500 hover:to-blue-500 text-white font-bold py-3 px-8 text-lg"
                onClick={() => window.open('https://twitter.com/Cowguana', '_blank')}
              >
                Follow @Cowguana for Updates
              </Button>
              <Button 
                variant="outline" 
                className="border-purple-500 text-purple-300 hover:bg-purple-900/50 font-bold py-3 px-8 text-lg"
                onClick={() => window.location.href = '/'}
              >
                Back to Trading Platform
              </Button>
            </div>

            {/* Alpha Drops Notice */}
            <div className="bg-gradient-to-r from-purple-900/50 to-pink-900/50 rounded-lg p-4 border border-purple-500">
              <Badge className="bg-purple-600 text-white mb-2">ALPHA DROPS</Badge>
              <p className="text-purple-200 text-sm">
                Early access codes dropping weekly on Twitter/X @Cowguana
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Game Preview Images */}
        <Card className="bg-black/50 border border-purple-500/30">
          <CardHeader>
            <CardTitle className="text-2xl text-purple-300">Game Preview</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="bg-purple-900/20 rounded-lg p-6 text-center">
                <div className="text-4xl mb-4">🌆</div>
                <h3 className="text-purple-300 font-bold mb-2">Cowguana City</h3>
                <p className="text-purple-400 text-sm">
                  Explore a massive reptilian metropolis with unique districts
                </p>
              </div>
              <div className="bg-purple-900/20 rounded-lg p-6 text-center">
                <div className="text-4xl mb-4">🔫</div>
                <h3 className="text-purple-300 font-bold mb-2">Weapons & Vehicles</h3>
                <p className="text-purple-400 text-sm">
                  Custom reptile-themed weapons and high-speed vehicles
                </p>
              </div>
              <div className="bg-purple-900/20 rounded-lg p-6 text-center">
                <div className="text-4xl mb-4">💎</div>
                <h3 className="text-purple-300 font-bold mb-2">NFT Integration</h3>
                <p className="text-purple-400 text-sm">
                  Own unique in-game assets as tradeable NFTs
                </p>
              </div>
              <div className="bg-purple-900/20 rounded-lg p-6 text-center">
                <div className="text-4xl mb-4">🎮</div>
                <h3 className="text-purple-300 font-bold mb-2">Cross-Platform</h3>
                <p className="text-purple-400 text-sm">
                  Available on PC, Mobile, and Web browsers
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}