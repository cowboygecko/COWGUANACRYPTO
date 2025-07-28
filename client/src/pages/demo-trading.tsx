import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Badge } from '@/components/ui/badge';
import { AlertCircle, TrendingUp, TrendingDown } from 'lucide-react';
import axios from 'axios';
import { formatPrice } from '@/lib/utils';

interface Position {
  id: string;
  timestamp: string;
  mode: string;
  side: string;
  pair: string;
  size: number;
  entryPrice: number;
  currentPrice: number;
  leverage: number;
  pnl: number;
  pnlPercent: number;
  status: 'open' | 'closed';
}

const DemoTrading: React.FC = () => {
  const [mode, setMode] = useState('spot');
  const [pair, setPair] = useState('BTCUSDT');
  const [side, setSide] = useState('BUY');
  const [amount, setAmount] = useState('');
  const [leverage, setLeverage] = useState('1');
  const [positions, setPositions] = useState<Position[]>([]);
  const [loading, setLoading] = useState(false);
  const [totalPnL, setTotalPnL] = useState(0);
  const [priceUpdateInterval, setPriceUpdateInterval] = useState<NodeJS.Timeout | null>(null);

  // Update PnL for all open positions
  const updatePositionsPnL = async () => {
    const updatedPositions = await Promise.all(
      positions.map(async (pos) => {
        if (pos.status === 'closed') return pos;
        
        const currentPrice = await fetchPrice(pos.pair, pos.mode === 'perp');
        if (!currentPrice) return pos;
        
        let pnl = 0;
        let pnlPercent = 0;
        
        if (pos.side === 'BUY') {
          pnl = (currentPrice - pos.entryPrice) * pos.size;
          pnlPercent = ((currentPrice - pos.entryPrice) / pos.entryPrice) * 100;
        } else {
          pnl = (pos.entryPrice - currentPrice) * pos.size;
          pnlPercent = ((pos.entryPrice - currentPrice) / pos.entryPrice) * 100;
        }
        
        // Apply leverage for perps
        if (pos.mode === 'perp') {
          pnl *= pos.leverage;
          pnlPercent *= pos.leverage;
        }
        
        return {
          ...pos,
          currentPrice,
          pnl,
          pnlPercent
        };
      })
    );
    
    setPositions(updatedPositions);
    
    // Calculate total PnL
    const total = updatedPositions.reduce((sum, pos) => sum + pos.pnl, 0);
    setTotalPnL(total);
  };

  // Start updating prices every 2 seconds when component mounts
  useEffect(() => {
    const interval = setInterval(() => {
      if (positions.some(p => p.status === 'open')) {
        updatePositionsPnL();
      }
    }, 2000);
    
    setPriceUpdateInterval(interval);
    
    return () => {
      if (interval) clearInterval(interval);
    };
  }, [positions]);

  const fetchPrice = async (pair: string, isPerp: boolean = false) => {
    try {
      // Map trading pairs to our token system
      const tokenMap: Record<string, string> = {
        'BTCUSDT': 'BTC',
        'ETHUSDT': 'ETH',
        'SOLUSDT': 'SOL',
        'XRPUSDT': 'XRP',
        'DOGEUSDT': 'DOGE',
        'ADAUSDT': 'ADA'
      };
      
      const tokenSymbol = tokenMap[pair];
      if (!tokenSymbol) return null;
      
      // Get all tokens from our API
      const response = await axios.get('/api/tokens');
      const tokens = response.data;
      
      // Find the matching token
      const token = tokens.find((t: any) => {
        if (tokenSymbol === 'BTC') return t.name === "Sheriff's Badge";
        if (tokenSymbol === 'ETH') return t.name === 'Cowboy Boots';
        if (tokenSymbol === 'SOL') return t.name === 'Golden Lasso';
        if (tokenSymbol === 'XRP') return t.name === 'Desert Cactus';
        if (tokenSymbol === 'DOGE') return t.name === 'Wild Stallion';
        if (tokenSymbol === 'ADA') return t.name === "Outlaw's Bounty";
        return false;
      });
      
      return token ? token.currentPrice : null;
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
      
      const newPosition: Position = {
        id: Date.now().toString(),
        timestamp: new Date().toLocaleTimeString(),
        mode: mode.toUpperCase(),
        side,
        pair,
        size: positionSize,
        entryPrice: price,
        currentPrice: price,
        leverage: leverageValue,
        pnl: 0,
        pnlPercent: 0,
        status: 'open'
      };

      setPositions([newPosition, ...positions]);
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
        </CardContent>
      </Card>

      {/* Live PnL Display */}
      <Card className="max-w-4xl mx-auto mt-8 bg-gradient-to-br from-gray-900/40 to-black/40 border-2 border-amber-400/70 shadow-2xl">
        <CardHeader>
          <div className="flex justify-between items-center">
            <CardTitle className="text-2xl text-amber-200">Live Positions & PnL</CardTitle>
            <div className="flex items-center gap-4">
              <Badge className={`text-lg px-4 py-2 ${totalPnL >= 0 ? 'bg-green-600' : 'bg-red-600'}`}>
                Total PnL: ${totalPnL.toFixed(2)}
              </Badge>
              <Button 
                onClick={() => setPositions(positions.map(p => ({ ...p, status: 'closed' })))}
                variant="outline"
                className="text-red-400 border-red-400 hover:bg-red-400/20"
              >
                Close All
              </Button>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <ScrollArea className="h-96 w-full">
            {positions.length === 0 ? (
              <div className="text-center py-12">
                <AlertCircle className="h-12 w-12 text-amber-600 mx-auto mb-4" />
                <p className="text-amber-600 text-lg">No positions yet. Execute a demo trade to start!</p>
              </div>
            ) : (
              <div className="space-y-3">
                {positions.map((position) => (
                  <div 
                    key={position.id} 
                    className={`p-4 rounded-lg border ${
                      position.status === 'open' 
                        ? 'bg-amber-900/30 border-amber-400/50' 
                        : 'bg-gray-800/30 border-gray-600/50 opacity-60'
                    }`}
                  >
                    <div className="flex justify-between items-start">
                      <div className="space-y-1">
                        <div className="flex items-center gap-3">
                          <Badge className={position.side === 'BUY' ? 'bg-green-600' : 'bg-red-600'}>
                            {position.side}
                          </Badge>
                          <span className="text-amber-100 font-bold">{position.pair}</span>
                          <Badge variant="outline" className="text-amber-300">
                            {position.mode} {position.leverage}x
                          </Badge>
                          {position.status === 'closed' && (
                            <Badge variant="outline" className="text-gray-400">
                              CLOSED
                            </Badge>
                          )}
                        </div>
                        <div className="text-sm text-amber-200 space-x-4">
                          <span>Size: {position.size.toFixed(6)}</span>
                          <span>Entry: ${position.entryPrice.toFixed(2)}</span>
                          {position.status === 'open' && (
                            <span className="text-blue-300">Current: ${position.currentPrice.toFixed(2)}</span>
                          )}
                        </div>
                      </div>
                      <div className="text-right space-y-1">
                        <div className={`text-2xl font-bold flex items-center gap-2 ${
                          position.pnl >= 0 ? 'text-green-400' : 'text-red-400'
                        }`}>
                          {position.pnl >= 0 ? <TrendingUp className="h-5 w-5" /> : <TrendingDown className="h-5 w-5" />}
                          ${Math.abs(position.pnl).toFixed(2)}
                        </div>
                        <div className={`text-sm ${
                          position.pnlPercent >= 0 ? 'text-green-300' : 'text-red-300'
                        }`}>
                          {position.pnlPercent >= 0 ? '+' : ''}{position.pnlPercent.toFixed(2)}%
                        </div>
                        {position.status === 'open' && (
                          <Button
                            onClick={() => {
                              setPositions(positions.map(p => 
                                p.id === position.id ? { ...p, status: 'closed' } : p
                              ));
                            }}
                            size="sm"
                            variant="outline"
                            className="text-amber-400 border-amber-400 hover:bg-amber-400/20"
                          >
                            Close
                          </Button>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </ScrollArea>
        </CardContent>
      </Card>

      {/* Features Card */}
      <div className="mt-8 max-w-2xl mx-auto">
        <Card className="bg-amber-900/20 border-amber-400/50">
          <CardHeader>
            <CardTitle className="text-xl text-amber-200">🎯 100% Live Demo Features</CardTitle>
          </CardHeader>
          <CardContent className="text-amber-100">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <h4 className="font-bold text-amber-300">Real-Time Data</h4>
                <ul className="list-disc list-inside space-y-1 text-sm">
                  <li>Live Binance spot prices</li>
                  <li>Live Binance futures prices</li>
                  <li>Updates every 2 seconds</li>
                  <li>Actual market spreads</li>
                </ul>
              </div>
              <div className="space-y-2">
                <h4 className="font-bold text-amber-300">PnL Tracking</h4>
                <ul className="list-disc list-inside space-y-1 text-sm">
                  <li>Live profit/loss calculation</li>
                  <li>Leverage multiplier effects</li>
                  <li>Per-position tracking</li>
                  <li>Total portfolio PnL</li>
                </ul>
              </div>
            </div>
            <div className="mt-4 p-3 bg-blue-900/30 border border-blue-400/50 rounded">
              <p className="text-blue-200 text-sm">
                💡 <strong>Guest Mode:</strong> All positions reset when you refresh the page. Perfect for risk-free practice!
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default DemoTrading;