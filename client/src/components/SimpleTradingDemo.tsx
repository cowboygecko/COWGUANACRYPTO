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
    <Card className="bg-gradient-to-br from-gray-900/80 to-black/80 border-2 border-amber-400/60 shadow-2xl shadow-amber-500/20 backdrop-blur-sm">
      <CardHeader className="pb-4">
        <div className="text-center">
          <Badge className="bg-amber-600 text-white px-4 py-2 text-lg font-bold mb-4">
            📈 SIMPLE TRADING DEMO 📈
          </Badge>
          <CardTitle className="text-3xl font-bold text-white mb-2">
            Quick Trading Interface
          </CardTitle>
          <p className="text-gray-300">
            Practice trading with our simplified interface
          </p>
        </div>
      </CardHeader>
      
      <CardContent className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Trading Form */}
          <div className="space-y-4">
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <Label className="text-white font-medium">Choose Asset</Label>
                <HelpTooltip content="Select the cryptocurrency pair you want to trade" />
              </div>
              <Select value={asset} onValueChange={setAsset}>
                <SelectTrigger className="bg-gray-800 border-gray-600 text-white">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent className="bg-gray-800 border-gray-600">
                  <SelectItem value="BTC">BTC/USDT</SelectItem>
                  <SelectItem value="ETH">ETH/USDT</SelectItem>
                  <SelectItem value="SOL">SOL/USDT</SelectItem>
                  <SelectItem value="XRP">XRP/USDT</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <Label className="text-white font-medium">Trade Direction</Label>
                <HelpTooltip content="Long = bet price goes up, Short = bet price goes down" />
              </div>
              <Select value={direction} onValueChange={setDirection}>
                <SelectTrigger className="bg-gray-800 border-gray-600 text-white">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent className="bg-gray-800 border-gray-600">
                  <SelectItem value="BUY">🟢 Buy (Long)</SelectItem>
                  <SelectItem value="SELL">🔴 Sell (Short)</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <Label className="text-white font-medium">Amount (USDT)</Label>
                <HelpTooltip content="The amount of USDT you want to trade" />
              </div>
              <Input
                type="number"
                value={amount}
                onChange={(e) => setAmount(parseFloat(e.target.value) || 0)}
                className="bg-gray-800 border-gray-600 text-white"
                placeholder="Enter amount"
              />
            </div>

            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <Label className="text-white font-medium">Leverage</Label>
                <HelpTooltip content="Leverage multiplies your position. Higher leverage = higher risk" />
              </div>
              <Select value={leverage.toString()} onValueChange={(value) => setLeverage(parseInt(value))}>
                <SelectTrigger className="bg-gray-800 border-gray-600 text-white">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent className="bg-gray-800 border-gray-600">
                  <SelectItem value="1">1x (No Leverage)</SelectItem>
                  <SelectItem value="5">5x (Conservative)</SelectItem>
                  <SelectItem value="10">10x (Moderate)</SelectItem>
                  <SelectItem value="20">20x (Aggressive)</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <Button
              onClick={handleTrade}
              className="w-full bg-gradient-to-r from-amber-600 to-orange-600 hover:from-amber-700 hover:to-orange-700 text-white font-bold text-lg py-3"
            >
              Submit Demo Trade 🚀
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