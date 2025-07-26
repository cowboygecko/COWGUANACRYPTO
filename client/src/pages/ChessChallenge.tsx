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
    // Countdown timer to 2 weeks from now
    const countDownDate = new Date(new Date().getTime() + 14 * 24 * 60 * 60 * 1000);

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

  const recordGameResult = async (result: 'win' | 'lose' | 'draw') => {
    try {
      await fetch('/api/save-user', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          wallet: 'chess_demo',
          chain: 'solana',
          gameResult: result,
          timestamp: new Date().toISOString()
        })
      });

      toast({
        title: "Game Result Recorded",
        description: `Result: ${result.toUpperCase()}`,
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
              <div className="space-y-2">
                <div className="flex items-center space-x-2">
                  <Badge className="bg-green-600">Win</Badge>
                  <span className="text-sm">Keep your SOL + bragging rights</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Badge variant="destructive">Lose</Badge>
                  <span className="text-sm">Pot goes to community wallet</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Badge variant="secondary">Draw</Badge>
                  <span className="text-sm">Everyone wins, pot stays</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Badge className="bg-amber-600">Pot</Badge>
                  <span className="text-sm">0.1 SOL per game</span>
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
              <div className="space-y-2">
                <Button 
                  onClick={() => recordGameResult('win')} 
                  className="bg-green-600 hover:bg-green-700 w-full"
                >
                  Record Win
                </Button>
                <Button 
                  onClick={() => recordGameResult('lose')} 
                  variant="destructive" 
                  className="w-full"
                >
                  Record Loss
                </Button>
                <Button 
                  onClick={() => recordGameResult('draw')} 
                  variant="secondary" 
                  className="w-full"
                >
                  Record Draw
                </Button>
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
                  <p className="text-xs text-gray-400">
                    Demo wallet - Real game launches with platform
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