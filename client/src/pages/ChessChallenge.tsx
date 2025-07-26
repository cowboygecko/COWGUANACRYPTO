import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { useToast } from '@/hooks/use-toast';
import LiveCountdownTimer from '@/components/LiveCountdownTimer';

const ChessChallenge: React.FC = () => {
  const [countdown, setCountdown] = useState('');
  const [gameStats, setGameStats] = useState({
    totalGames: 0,
    playerWins: 0,
    aiWins: 0,
    currentPot: 0.1
  });
  const { toast } = useToast();

  useEffect(() => {
    // Fixed countdown to August 9, 2025 for live platform launch
    const countDownDate = new Date('2025-08-09T00:00:00');

    const updateCountdown = () => {
      const now = new Date().getTime();
      const distance = countDownDate.getTime() - now;

      const days = Math.floor(distance / (1000 * 60 * 60 * 24));
      const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((distance % (1000 * 60)) / 1000);

      if (distance < 0) {
        setCountdown("LIVE NOW!");
      } else {
        setCountdown(`${days}d ${hours}h ${minutes}m ${seconds}s`);
      }
    };

    const timer = setInterval(updateCountdown, 1000);
    updateCountdown();

    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    // Update game stats (demo values)
    const updateStats = () => {
      setGameStats({
        totalGames: Math.floor(Math.random() * 50) + 20,
        playerWins: Math.floor(Math.random() * 25) + 5,
        aiWins: Math.floor(Math.random() * 20) + 10,
        currentPot: Number((0.1 + Math.random() * 0.5).toFixed(3))
      });
    };

    updateStats();
    const statsTimer = setInterval(updateStats, 30000);

    return () => clearInterval(statsTimer);
  }, []);

  const recordGameResult = async (result: 'win' | 'lose' | 'draw', opponent: 'gecko' | 'iguana' | 'player' = 'gecko') => {
    try {
      let solDestination = '';
      let message = '';
      
      if (opponent === 'gecko' || opponent === 'iguana') {
        switch(result) {
          case 'win':
            solDestination = 'your wallet';
            message = `🎉 Victory against Cowboy ${opponent.charAt(0).toUpperCase() + opponent.slice(1)}! SOL goes to ${solDestination}`;
            break;
          case 'lose':
            solDestination = 'community wallet (9WzDXwBbmkg8ZTbNMqUxvQRAyrZzDsGYdLVL9zYtAWWM)';
            message = `😞 Lost to Cowboy ${opponent.charAt(0).toUpperCase() + opponent.slice(1)}. SOL goes to ${solDestination}`;
            break;  
          case 'draw':
            solDestination = 'both players (returned)';
            message = `🤝 Draw with Cowboy ${opponent.charAt(0).toUpperCase() + opponent.slice(1)}! SOL returns to ${solDestination}`;
            break;
        }
      } else {
        switch(result) {
          case 'win':
            solDestination = 'your wallet';
            message = `🎉 Victory against player! SOL goes to ${solDestination}`;
            break;
          case 'lose':
            solDestination = 'opponent wallet';
            message = `😞 Lost to player. SOL goes to ${solDestination}`;
            break;
          case 'draw':
            solDestination = 'both players (returned)';
            message = `🤝 Draw with player! SOL returns to ${solDestination}`;
            break;
        }
      }

      await fetch('/api/save-user', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          wallet: 'chess_demo',
          chain: 'solana',
          gameResult: result,
          opponent: opponent,
          solDestination: solDestination,
          timestamp: new Date().toISOString()
        })
      });

      toast({
        title: "Game Result Recorded",
        description: message,
      });
    } catch (error) {
      console.error('Failed to record game result:', error);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-amber-900 text-white">
      <div className="container mx-auto px-4 py-8">
        {/* Live Platform Launch Countdown */}
        <LiveCountdownTimer />
        
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-5xl font-bold text-amber-600 mb-4 text-shadow-lg">
            🤠 Chess Challenge - Cowguana
          </h1>
          <p className="text-xl text-amber-400">Outsmart the AI and Keep Your SOL!</p>
        </div>

        {/* Demo Warning */}
        <Card className="bg-gradient-to-r from-orange-600 to-red-600 border-amber-600 mb-8 max-w-2xl mx-auto">
          <CardContent className="p-6 text-center">
            <div className="text-xl font-bold">🚨 DEMO MODE ACTIVE</div>
            <div className="text-lg mt-2">
              Full platform launches in <span className="font-mono text-yellow-300">{countdown}</span>
            </div>
          </CardContent>
        </Card>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Game Rules */}
          <Card className="bg-black/50 border-amber-600">
            <CardHeader>
              <CardTitle className="text-amber-600">Game Rules</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-3">
                <div className="bg-amber-900/30 p-3 rounded-lg">
                  <div className="font-bold text-amber-400 mb-2">🤠 vs Cowboy Gecko/Iguana:</div>
                  <div className="space-y-1 text-sm">
                    <div className="flex items-center space-x-2">
                      <Badge className="bg-green-600">Win</Badge>
                      <span>SOL goes to your wallet</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Badge variant="destructive">Lose</Badge>
                      <span>SOL goes to community wallet</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Badge variant="secondary">Draw</Badge>
                      <span>SOL returns to both players</span>
                    </div>
                  </div>
                </div>
                <div className="bg-blue-900/30 p-3 rounded-lg">
                  <div className="font-bold text-blue-400 mb-2">👥 Player vs Player:</div>
                  <div className="space-y-1 text-sm">
                    <div className="flex items-center space-x-2">
                      <Badge className="bg-green-600">Win</Badge>
                      <span>SOL goes to winner's wallet</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Badge variant="secondary">Draw</Badge>
                      <span>SOL returns to both players</span>
                    </div>
                  </div>
                </div>
                <div className="flex items-center justify-center space-x-2 pt-2">
                  <Badge className="bg-amber-600">Standard Bet</Badge>
                  <span className="text-sm font-bold">0.1 SOL per game</span>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Chess Game */}
          <Card className="bg-black/50 border-amber-600">
            <CardHeader>
              <CardTitle className="text-amber-600 text-center">♟️ Battle the Chess AI</CardTitle>
            </CardHeader>
            <CardContent className="text-center">
              <div className="bg-amber-100 rounded-lg p-4 mb-4 text-center">
                <div className="text-amber-800 font-bold text-lg mb-4">
                  Choose Your Chess Platform
                </div>
                <div className="space-y-3">
                  <a 
                    href="https://lichess.org/" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="block bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-lg font-bold transition-colors"
                  >
                    🏆 Play on Lichess (Free)
                  </a>
                  <a 
                    href="https://www.chess.com/" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="block bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-bold transition-colors"
                  >
                    ♔ Play on Chess.com
                  </a>
                  <Button 
                    onClick={() => toast({ title: "Coming Soon!", description: "Local chess game will be available in the full platform launch" })}
                    className="w-full bg-amber-600 hover:bg-amber-700"
                  >
                    🎯 Local Chess (Coming Soon)
                  </Button>
                </div>
                <div className="mt-4 text-sm text-amber-700">
                  Play your games on these platforms, then record your results below
                </div>
              </div>
              <div className="space-y-3">
                <div className="text-sm font-bold text-amber-400 mb-2">Record vs Cowboy Gecko:</div>
                <div className="grid grid-cols-3 gap-2">
                  <Button 
                    onClick={() => recordGameResult('win', 'gecko')} 
                    className="bg-green-600 hover:bg-green-700 text-xs"
                  >
                    Win
                  </Button>
                  <Button 
                    onClick={() => recordGameResult('lose', 'gecko')} 
                    variant="destructive" 
                    className="text-xs"
                  >
                    Loss
                  </Button>
                  <Button 
                    onClick={() => recordGameResult('draw', 'gecko')} 
                    variant="secondary" 
                    className="text-xs"
                  >
                    Draw
                  </Button>
                </div>
                
                <div className="text-sm font-bold text-amber-400 mb-2">Record vs Cowboy Iguana:</div>
                <div className="grid grid-cols-3 gap-2">
                  <Button 
                    onClick={() => recordGameResult('win', 'iguana')} 
                    className="bg-green-600 hover:bg-green-700 text-xs"
                  >
                    Win
                  </Button>
                  <Button 
                    onClick={() => recordGameResult('lose', 'iguana')} 
                    variant="destructive" 
                    className="text-xs"
                  >
                    Loss
                  </Button>
                  <Button 
                    onClick={() => recordGameResult('draw', 'iguana')} 
                    variant="secondary" 
                    className="text-xs"
                  >
                    Draw
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Game Stats & Wallet */}
          <div className="space-y-4">
            <Card className="bg-black/50 border-amber-600">
              <CardHeader>
                <CardTitle className="text-amber-600">Game Statistics</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-green-400">{gameStats.totalGames}</div>
                    <div className="text-sm text-gray-400">Total Games</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-blue-400">{gameStats.playerWins}</div>
                    <div className="text-sm text-gray-400">Player Wins</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-red-400">{gameStats.aiWins}</div>
                    <div className="text-sm text-gray-400">AI Wins</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-amber-400">{gameStats.currentPot}</div>
                    <div className="text-sm text-gray-400">SOL Pot</div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-black/50 border-green-500">
              <CardHeader>
                <CardTitle className="text-green-400">Community SOL Wallet</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <div className="font-mono text-sm text-green-400 break-all bg-black/30 p-3 rounded">
                    9WzDXwBbmkg8ZTbNMqUxvQRAyrZzDsGYdLVL9zYtAWWM
                  </div>
                  <div className="text-sm text-green-400 font-bold">
                    ✅ All chess game profits & losing bets go to this wallet
                  </div>
                  <p className="text-xs text-gray-400">
                    Demo mode - Real transactions start when platform goes live
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Back Link */}
        <div className="text-center mt-8">
          <Button 
            onClick={() => window.location.href = '/'} 
            className="bg-amber-600 hover:bg-amber-700"
          >
            ← Back to Trading Platform
          </Button>
        </div>
      </div>
    </div>
  );
};

export default ChessChallenge;