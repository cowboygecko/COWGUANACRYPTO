import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import HelpTooltip from '@/components/HelpTooltip';
import { useQuery } from '@tanstack/react-query';
import { formatPrice } from '@shared/utils';
import type { Token } from '@shared/schema';

const SimpleTradingDemo: React.FC = () => {
  const [asset, setAsset] = useState('BTC');
  const [direction, setDirection] = useState('BUY');
  const [amount, setAmount] = useState(100);
  const [leverage, setLeverage] = useState(1);
  const [tradeLog, setTradeLog] = useState<string[]>([]);

  // Fetch real token prices
  const { data: tokens } = useQuery<Token[]>({ 
    queryKey: ['/api/tokens'],
    refetchInterval: 10000 // Refetch every 10 seconds for real-time updates
  });

  // Get specific token data
  const btcToken = tokens?.find(t => t.name === "Sheriff's Badge");
  const ethToken = tokens?.find(t => t.name === "Cowboy Boots");
  const solToken = tokens?.find(t => t.name === "Golden Lasso");
  const xrpToken = tokens?.find(t => t.name === "Desert Cactus");

  const prices = {
    BTC: btcToken?.currentPrice || 118000,
    ETH: ethToken?.currentPrice || 3780,
    SOL: solToken?.currentPrice || 183,
    XRP: xrpToken?.currentPrice || 3.13
  };

  const handleTrade = () => {
    const entryPrice = prices[asset as keyof typeof prices];
    const size = (amount * leverage) / entryPrice;
    const timestamp = new Date().toLocaleTimeString();
    
    const logEntry = `[${timestamp}] ${direction === 'BUY' ? '🟢 LONG' : '🔴 SHORT'} ${asset}/USDT - $${amount} at $${entryPrice.toLocaleString()} (${leverage}x leverage), size: ${size.toFixed(4)} ${asset}`;
    
    setTradeLog(prev => [logEntry, ...prev.slice(0, 9)]); // Keep last 10 trades
  };

  return (
    <Card className="bg-gradient-to-br from-amber-900/80 via-orange-900/80 to-red-900/80 border-3 border-amber-500 shadow-2xl shadow-amber-500/50">
      <CardHeader className="pb-4">
        <div className="text-center">
          <Badge className="bg-gradient-to-r from-red-800 to-amber-700 text-white px-8 py-4 text-2xl font-bold mb-4 shadow-2xl border-2 border-amber-500">
            ⚔️ OUTLAW TRADING ARENA ⚔️
          </Badge>
          <CardTitle className="text-5xl font-bold text-amber-100 mb-2 font-western uppercase tracking-wider">
            GUNSLINGER'S TRADING POST
          </CardTitle>
          <p className="text-amber-200 text-xl font-bold">
            Where real men trade crypto. No mercy, no fear.
          </p>
        </div>
      </CardHeader>
      
      <CardContent className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Trading Form */}
          <div className="space-y-4">
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <Label className="text-amber-100 font-bold font-western text-lg">CHOOSE YOUR WEAPON</Label>
                <HelpTooltip content="Pick your crypto arsenal. Fortune favors the bold." />
              </div>
              <Select value={asset} onValueChange={setAsset}>
                <SelectTrigger className="bg-amber-900/50 border-amber-600 text-white">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent className="bg-amber-900 border-amber-600">
                  <SelectItem value="BTC">BTC - THE BULL 🔥</SelectItem>
                  <SelectItem value="ETH">ETH - SILVER BULLET ⚡</SelectItem>
                  <SelectItem value="SOL">SOL - DESERT EAGLE 🦅</SelectItem>
                  <SelectItem value="XRP">XRP - WILD MUSTANG 🐎</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <Label className="text-amber-100 font-bold font-western text-lg">BATTLE STANCE</Label>
                <HelpTooltip content="Bulls charge forward. Bears strike down." />
              </div>
              <Select value={direction} onValueChange={setDirection}>
                <SelectTrigger className="bg-amber-900/50 border-amber-600 text-white">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent className="bg-amber-900 border-amber-600">
                  <SelectItem value="BUY">⚔️ LONG - CHARGE INTO BATTLE</SelectItem>
                  <SelectItem value="SELL">🔥 SHORT - STRIKE THEM DOWN</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <Label className="text-amber-100 font-bold font-western text-lg">WAR CHEST (USDT)</Label>
                <HelpTooltip content="Size of your ammunition. Go big or go home." />
              </div>
              <Input
                type="number"
                value={amount}
                onChange={(e) => setAmount(parseFloat(e.target.value) || 0)}
                className="bg-amber-900/50 border-amber-600 text-white placeholder-amber-400/50"
                placeholder="Load your bullets"
              />
            </div>

            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <Label className="text-amber-100 font-bold font-western text-lg">FIREPOWER</Label>
                <HelpTooltip content="Multiplier for warriors. Higher stakes, bigger glory." />
              </div>
              <Select value={leverage.toString()} onValueChange={(value) => setLeverage(parseInt(value))}>
                <SelectTrigger className="bg-amber-900/50 border-amber-600 text-white">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent className="bg-amber-900 border-amber-600">
                  <SelectItem value="1">1x - ROOKIE RANGER 🎯</SelectItem>
                  <SelectItem value="5">5x - GUNSLINGER ⚔️</SelectItem>
                  <SelectItem value="10">10x - OUTLAW LEGEND 🔥</SelectItem>
                  <SelectItem value="20">20x - DEATH RIDER 💀</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <Button
              onClick={handleTrade}
              className="w-full bg-gradient-to-r from-amber-600 to-orange-600 hover:from-amber-700 hover:to-orange-700 text-white font-bold text-lg py-3 font-western"
            >
              PULL THE TRIGGER 🔫
            </Button>
          </div>

          {/* Current Prices */}
          <div className="space-y-4">
            <h3 className="text-amber-100 font-bold text-xl font-western flex items-center gap-2">
              <span className="text-2xl">💰</span> LIVE BOUNTY BOARD
            </h3>
            <div className="bg-gradient-to-br from-amber-900/30 to-orange-900/30 border-2 border-amber-400/50 rounded-lg p-4">
              {Object.entries(prices).map(([symbol, price]) => (
                <div
                  key={symbol}
                  className={`p-4 rounded-lg border-2 transition-all transform hover:scale-105 mb-3 ${
                    asset === symbol 
                      ? 'bg-gradient-to-r from-amber-600/40 to-orange-600/40 border-amber-400 shadow-lg shadow-amber-500/30' 
                      : 'bg-amber-800/20 border-amber-600/30 hover:border-amber-500/50'
                  }`}
                >
                  <div className="flex justify-between items-center">
                    <span className="text-amber-100 font-bold font-western text-lg">{symbol}/USDT</span>
                    <div className="text-right">
                      <span className="text-amber-100 font-black text-2xl">${formatPrice(price)}</span>
                      {tokens && (
                        <div className="text-xs text-amber-300">
                          {symbol === 'BTC' && btcToken?.priceChange24h && (
                            <span className={btcToken.priceChange24h >= 0 ? 'text-green-400' : 'text-red-400'}>
                              {btcToken.priceChange24h >= 0 ? '+' : ''}{btcToken.priceChange24h.toFixed(2)}%
                            </span>
                          )}
                          {symbol === 'ETH' && ethToken?.priceChange24h && (
                            <span className={ethToken.priceChange24h >= 0 ? 'text-green-400' : 'text-red-400'}>
                              {ethToken.priceChange24h >= 0 ? '+' : ''}{ethToken.priceChange24h.toFixed(2)}%
                            </span>
                          )}
                          {symbol === 'SOL' && solToken?.priceChange24h && (
                            <span className={solToken.priceChange24h >= 0 ? 'text-green-400' : 'text-red-400'}>
                              {solToken.priceChange24h >= 0 ? '+' : ''}{solToken.priceChange24h.toFixed(2)}%
                            </span>
                          )}
                          {symbol === 'XRP' && xrpToken?.priceChange24h && (
                            <span className={xrpToken.priceChange24h >= 0 ? 'text-green-400' : 'text-red-400'}>
                              {xrpToken.priceChange24h >= 0 ? '+' : ''}{xrpToken.priceChange24h.toFixed(2)}%
                            </span>
                          )}
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              ))}
              <div className="text-center mt-4 text-amber-300 text-sm font-bold">
                🔄 Prices update every 10 seconds
              </div>
            </div>
          </div>
        </div>

        {/* Trade Log */}
        {tradeLog.length > 0 && (
          <div className="space-y-2">
            <h3 className="text-white font-bold text-lg">Recent Demo Trades</h3>
            <div className="bg-gray-800/50 p-4 rounded-lg max-h-60 overflow-y-auto space-y-2">
              {tradeLog.map((log, index) => (
                <div key={index} className="text-green-300 text-sm font-mono">
                  {log}
                </div>
              ))}
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
};

export default SimpleTradingDemo;