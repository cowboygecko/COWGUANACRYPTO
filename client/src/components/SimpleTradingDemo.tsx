import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import HelpTooltip from '@/components/HelpTooltip';

const SimpleTradingDemo: React.FC = () => {
  const [asset, setAsset] = useState('BTC');
  const [direction, setDirection] = useState('BUY');
  const [amount, setAmount] = useState(100);
  const [leverage, setLeverage] = useState(1);
  const [tradeLog, setTradeLog] = useState<string[]>([]);

  const prices = {
    BTC: 63000,
    ETH: 3400,
    SOL: 187,
    XRP: 3.17
  };

  const handleTrade = () => {
    const entryPrice = prices[asset as keyof typeof prices];
    const size = (amount * leverage) / entryPrice;
    const timestamp = new Date().toLocaleTimeString();
    
    const logEntry = `[${timestamp}] ${direction === 'BUY' ? '🟢 LONG' : '🔴 SHORT'} ${asset}/USDT - $${amount} at $${entryPrice} (${leverage}x leverage), size: ${size.toFixed(4)} ${asset}`;
    
    setTradeLog(prev => [logEntry, ...prev.slice(0, 9)]); // Keep last 10 trades
  };

  return (
    <Card className="bg-gradient-to-br from-amber-900/80 via-orange-900/80 to-red-900/80 border-3 border-amber-500 shadow-2xl shadow-amber-500/50">
      <CardHeader className="pb-4">
        <div className="text-center">
          <Badge className="bg-gradient-to-r from-amber-600 to-orange-600 text-white px-6 py-3 text-xl font-bold mb-4 animate-pulse">
            🤠 COWGUANA TRADIN' DEMO 🌵
          </Badge>
          <CardTitle className="text-4xl font-bold text-amber-100 mb-2 font-western">
            Quick Draw Trading Range
          </CardTitle>
          <p className="text-amber-200 text-lg">
            Practice your tradin' skills at the Cowguana corral, partner!
          </p>
        </div>
      </CardHeader>
      
      <CardContent className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Trading Form */}
          <div className="space-y-4">
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <Label className="text-amber-200 font-medium font-western">Choose Your Asset</Label>
                <HelpTooltip content="Pick your digital gold to trade, partner" />
              </div>
              <Select value={asset} onValueChange={setAsset}>
                <SelectTrigger className="bg-amber-900/50 border-amber-600 text-white">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent className="bg-amber-900 border-amber-600">
                  <SelectItem value="BTC">BTC/USDT 🥇</SelectItem>
                  <SelectItem value="ETH">ETH/USDT 💎</SelectItem>
                  <SelectItem value="SOL">SOL/USDT ☀️</SelectItem>
                  <SelectItem value="XRP">XRP/USDT 🌊</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <Label className="text-amber-200 font-medium font-western">Trade Direction</Label>
                <HelpTooltip content="Long = ridin' high, Short = bettin' on a fall" />
              </div>
              <Select value={direction} onValueChange={setDirection}>
                <SelectTrigger className="bg-amber-900/50 border-amber-600 text-white">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent className="bg-amber-900 border-amber-600">
                  <SelectItem value="BUY">🟢 Buy (Long) - Ride 'em High!</SelectItem>
                  <SelectItem value="SELL">🔴 Sell (Short) - Bear Market</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <Label className="text-amber-200 font-medium font-western">Stake Amount (USDT)</Label>
                <HelpTooltip content="How many dollars you're puttin' on the table" />
              </div>
              <Input
                type="number"
                value={amount}
                onChange={(e) => setAmount(parseFloat(e.target.value) || 0)}
                className="bg-amber-900/50 border-amber-600 text-white placeholder-amber-400/50"
                placeholder="Enter your stake"
              />
            </div>

            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <Label className="text-amber-200 font-medium font-western">Leverage Power</Label>
                <HelpTooltip content="How wild you want to ride - higher = more risk & reward" />
              </div>
              <Select value={leverage.toString()} onValueChange={(value) => setLeverage(parseInt(value))}>
                <SelectTrigger className="bg-amber-900/50 border-amber-600 text-white">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent className="bg-amber-900 border-amber-600">
                  <SelectItem value="1">1x - Safe Trail 🐢</SelectItem>
                  <SelectItem value="5">5x - Steady Gallop 🐎</SelectItem>
                  <SelectItem value="10">10x - Wild Ride 🏇</SelectItem>
                  <SelectItem value="20">20x - Bronco Bustin' 🤠</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <Button
              onClick={handleTrade}
              className="w-full bg-gradient-to-r from-amber-600 to-orange-600 hover:from-amber-700 hover:to-orange-700 text-white font-bold text-lg py-3 font-western"
            >
              Submit Trade - Yeehaw! 🤠
            </Button>
          </div>

          {/* Current Prices */}
          <div className="space-y-4">
            <h3 className="text-white font-bold text-lg">Current Prices</h3>
            {Object.entries(prices).map(([symbol, price]) => (
              <div
                key={symbol}
                className={`p-3 rounded-lg border transition-all ${
                  asset === symbol 
                    ? 'bg-amber-600/20 border-amber-400/60' 
                    : 'bg-gray-800/50 border-gray-600/50'
                }`}
              >
                <div className="flex justify-between items-center">
                  <span className="text-white font-medium">{symbol}/USDT</span>
                  <span className="text-green-400 font-bold">${price.toLocaleString()}</span>
                </div>
              </div>
            ))}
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