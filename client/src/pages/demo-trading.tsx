import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { ScrollArea } from '@/components/ui/scroll-area';
import axios from 'axios';
import { formatPrice } from '@/lib/utils';

interface TradeLog {
  id: string;
  timestamp: string;
  mode: string;
  side: string;
  pair: string;
  size: string;
  entryPrice: string;
  leverage: string;
}

const DemoTrading: React.FC = () => {
  const [mode, setMode] = useState('spot');
  const [pair, setPair] = useState('BTCUSDT');
  const [side, setSide] = useState('BUY');
  const [amount, setAmount] = useState('');
  const [leverage, setLeverage] = useState('1');
  const [tradeLogs, setTradeLogs] = useState<TradeLog[]>([]);
  const [loading, setLoading] = useState(false);

  const fetchPrice = async (pair: string, isPerp: boolean = false) => {
    try {
      const endpoint = isPerp
        ? `https://fapi.binance.com/fapi/v1/ticker/price?symbol=${pair}`
        : `https://api.binance.com/api/v3/ticker/price?symbol=${pair}`;
      
      const response = await axios.get(endpoint);
      return parseFloat(response.data.price);
    } catch (error) {
      console.error('Error fetching price:', error);
      return null;
    }
  };

  const placeDemo = async () => {
    const parsedAmount = parseFloat(amount);
    
    if (!parsedAmount || parsedAmount <= 0) {
      alert('Enter a valid amount');
      return;
    }

    setLoading(true);
    
    try {
      const price = await fetchPrice(pair, mode === 'perp');
      
      if (!price) {
        alert('Price fetch failed');
        setLoading(false);
        return;
      }

      const leverageValue = parseInt(leverage) || 1;
      let positionSize = (parsedAmount * (mode === 'spot' ? 1 : leverageValue)) / price;
      
      const newLog: TradeLog = {
        id: Date.now().toString(),
        timestamp: new Date().toLocaleTimeString(),
        mode: mode.toUpperCase(),
        side,
        pair,
        size: positionSize.toFixed(6),
        entryPrice: formatPrice(price),
        leverage: mode === 'perp' ? `${leverageValue}x` : '1x'
      };

      setTradeLogs([newLog, ...tradeLogs]);
    } catch (error) {
      console.error('Error placing demo trade:', error);
      alert('Failed to execute demo trade');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-4xl font-bold text-center mb-8 text-amber-200 font-western">
        🤠 Cowguana Spot & Perps Demo
      </h1>

      <Card className="max-w-md mx-auto bg-gradient-to-br from-amber-900/40 to-orange-900/40 border-2 border-amber-400/70 shadow-2xl">
        <CardHeader>
          <CardTitle className="text-2xl text-amber-200">Demo Trading Panel</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <Label htmlFor="mode" className="text-amber-100">Swap Mode:</Label>
            <Select value={mode} onValueChange={setMode}>
              <SelectTrigger id="mode" className="bg-amber-900/30 border-amber-400/50 text-amber-100">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="spot">Spot (no leverage)</SelectItem>
                <SelectItem value="perp">Perpetual Futures</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div>
            <Label htmlFor="pair" className="text-amber-100">Pair:</Label>
            <Select value={pair} onValueChange={setPair}>
              <SelectTrigger id="pair" className="bg-amber-900/30 border-amber-400/50 text-amber-100">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="BTCUSDT">BTC/USDT</SelectItem>
                <SelectItem value="ETHUSDT">ETH/USDT</SelectItem>
                <SelectItem value="SOLUSDT">SOL/USDT</SelectItem>
                <SelectItem value="XRPUSDT">XRP/USDT</SelectItem>
                <SelectItem value="DOGEUSDT">DOGE/USDT</SelectItem>
                <SelectItem value="ADAUSDT">ADA/USDT</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div>
            <Label htmlFor="side" className="text-amber-100">Side:</Label>
            <Select value={side} onValueChange={setSide}>
              <SelectTrigger id="side" className="bg-amber-900/30 border-amber-400/50 text-amber-100">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="BUY">Buy</SelectItem>
                <SelectItem value="SELL">Sell</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div>
            <Label htmlFor="amount" className="text-amber-100">Order Amount (USDT):</Label>
            <Input
              id="amount"
              type="number"
              placeholder="e.g. 100"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              className="bg-amber-900/30 border-amber-400/50 text-amber-100 placeholder-amber-600"
            />
          </div>

          {mode === 'perp' && (
            <div>
              <Label htmlFor="leverage" className="text-amber-100">Leverage:</Label>
              <Input
                id="leverage"
                type="number"
                placeholder="e.g. 5"
                value={leverage}
                onChange={(e) => setLeverage(e.target.value)}
                min="1"
                max="200"
                className="bg-amber-900/30 border-amber-400/50 text-amber-100 placeholder-amber-600"
              />
            </div>
          )}

          <Button 
            onClick={placeDemo} 
            disabled={loading}
            className="w-full bg-gradient-to-r from-amber-600 to-orange-600 hover:from-amber-700 hover:to-orange-700 text-white font-bold"
          >
            {loading ? 'Fetching Live Price...' : 'Execute Demo Trade'}
          </Button>

          <div className="mt-6">
            <h3 className="text-amber-200 font-bold mb-2">Trade Log:</h3>
            <ScrollArea className="h-64 w-full rounded-md border border-amber-400/30 bg-amber-900/20 p-4">
              {tradeLogs.length === 0 ? (
                <p className="text-amber-600 text-center">No trades executed yet</p>
              ) : (
                <div className="space-y-2">
                  {tradeLogs.map((log) => (
                    <div key={log.id} className="text-amber-100 text-sm p-2 bg-amber-800/30 rounded">
                      [{log.timestamp}] MODE: {log.mode} | {log.side} {log.pair} | 
                      Size: {log.size} | Entry Price: {log.entryPrice} | 
                      Leverage: {log.leverage}
                    </div>
                  ))}
                </div>
              )}
            </ScrollArea>
          </div>
        </CardContent>
      </Card>

      <div className="mt-8 max-w-2xl mx-auto">
        <Card className="bg-amber-900/20 border-amber-400/50">
          <CardHeader>
            <CardTitle className="text-xl text-amber-200">100% Accurate Live Pricing</CardTitle>
          </CardHeader>
          <CardContent className="text-amber-100">
            <p className="mb-4">
              This demo uses real-time price data directly from Binance APIs:
            </p>
            <ul className="list-disc list-inside space-y-2">
              <li>Spot prices from Binance Spot API</li>
              <li>Perpetual futures prices from Binance Futures API</li>
              <li>Instant price updates on every trade execution</li>
              <li>Accurate position size calculations based on live market data</li>
            </ul>
            <p className="mt-4 text-amber-300">
              Try it now with different pairs and see real market prices in action!
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default DemoTrading;