import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Badge } from '@/components/ui/badge';
import { useToast } from '@/hooks/use-toast';

interface SimulatedTradingPanelProps {
  selectedToken?: {
    id: number;
    name: string;
    currentPrice: number;
    priceChange24h: number;
  };
}

interface Trade {
  id: string;
  symbol: string;
  side: 'BUY' | 'SELL';
  quantity: number;
  price: number;
  timestamp: Date;
  status: 'FILLED' | 'PENDING' | 'CANCELLED';
}

const SimulatedTradingPanel: React.FC<SimulatedTradingPanelProps> = ({ selectedToken }) => {
  const [tradeSymbol, setTradeSymbol] = useState('NASDAQ:AAPL');
  const [quantity, setQuantity] = useState(1);
  const [side, setSide] = useState<'BUY' | 'SELL'>('BUY');
  const [trades, setTrades] = useState<Trade[]>([]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { toast } = useToast();

  // Map tokens to trading symbols
  const getSymbolForToken = (tokenName: string) => {
    const symbolMap: { [key: string]: string } = {
      'SOL/USDT': 'BINANCE:SOLUSDT',
      'BTC/USDT': 'BINANCE:BTCUSDT',
      'ETH/USDT': 'BINANCE:ETHUSDT',
      'XRP/USDT': 'BINANCE:XRPUSDT',
      'DOGE/USDT': 'BINANCE:DOGEUSDT',
      'ADA/USDT': 'BINANCE:ADAUSDT',
      'Sheriff\'s Badge': 'BINANCE:BTCUSDT',
      'Cowboy Boots': 'BINANCE:ETHUSDT',
      'Golden Lasso': 'BINANCE:XRPUSDT',
      'Wild Stallion': 'BINANCE:DOGEUSDT',
      'Desert Cactus': 'BINANCE:ADAUSDT',
      'Outlaw\'s Bounty': 'BINANCE:SOLUSDT'
    };
    return symbolMap[tokenName] || 'NASDAQ:AAPL';
  };

  // Update symbol when token changes
  useEffect(() => {
    if (selectedToken) {
      setTradeSymbol(getSymbolForToken(selectedToken.name));
    }
  }, [selectedToken]);

  const submitTrade = async () => {
    if (!tradeSymbol || quantity <= 0) {
      toast({
        title: "Invalid Trade",
        description: "Please enter a valid symbol and quantity",
        variant: "destructive",
      });
      return;
    }

    setIsSubmitting(true);

    try {
      // Simulate trade execution
      const simulatedPrice = selectedToken?.currentPrice || Math.random() * 1000 + 100;
      
      const newTrade: Trade = {
        id: Date.now().toString(),
        symbol: tradeSymbol,
        side,
        quantity,
        price: simulatedPrice,
        timestamp: new Date(),
        status: 'FILLED'
      };

      // Add to trades list
      setTrades(prev => [newTrade, ...prev.slice(0, 9)]); // Keep last 10 trades

      // Send to server for tracking
      await fetch('/api/save-user', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          wallet: 'trading_demo',
          chain: 'simulation',
          trade: newTrade
        })
      });

      toast({
        title: "Trade Executed!",
        description: `${side} ${quantity} ${tradeSymbol} at $${simulatedPrice.toFixed(2)}`,
      });

    } catch (error) {
      toast({
        title: "Trade Failed",
        description: "Failed to execute trade",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="space-y-4">
      {/* Trading Panel */}
      <Card className="bg-card border border-border">
        <CardHeader className="pb-3">
          <CardTitle className="text-lg flex items-center gap-2">
            <div className="h-3 w-3 bg-green-500 rounded-full animate-pulse"></div>
            Simulated Trading Panel
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="tradeSymbol">Trade Symbol</Label>
              <Input
                id="tradeSymbol"
                value={tradeSymbol}
                onChange={(e) => setTradeSymbol(e.target.value)}
                placeholder="e.g., BINANCE:BTCUSDT"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="quantity">Quantity</Label>
              <Input
                id="quantity"
                type="number"
                min="0.001"
                step="0.001"
                value={quantity}
                onChange={(e) => setQuantity(parseFloat(e.target.value) || 0)}
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label>Buy/Sell</Label>
            <Select value={side} onValueChange={(value: 'BUY' | 'SELL') => setSide(value)}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="BUY">BUY</SelectItem>
                <SelectItem value="SELL">SELL</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {selectedToken && (
            <Alert>
              <AlertDescription>
                <strong>Current Price:</strong> ${selectedToken.currentPrice.toFixed(4)} 
                <span className={selectedToken.priceChange24h >= 0 ? 'text-green-400 ml-2' : 'text-red-400 ml-2'}>
                  ({selectedToken.priceChange24h >= 0 ? '+' : ''}{selectedToken.priceChange24h.toFixed(2)}%)
                </span>
              </AlertDescription>
            </Alert>
          )}

          <Button 
            onClick={submitTrade} 
            disabled={isSubmitting}
            className={`w-full ${side === 'BUY' ? 'bg-green-600 hover:bg-green-700' : 'bg-red-600 hover:bg-red-700'}`}
          >
            {isSubmitting ? 'Executing...' : `${side} ${quantity} ${tradeSymbol.split(':')[1] || tradeSymbol}`}
          </Button>
        </CardContent>
      </Card>

      {/* Recent Trades */}
      {trades.length > 0 && (
        <Card className="bg-card border border-border">
          <CardHeader className="pb-3">
            <CardTitle className="text-base">Recent Trades</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2 max-h-60 overflow-y-auto">
              {trades.map((trade) => (
                <div key={trade.id} className="flex items-center justify-between p-2 bg-muted/20 rounded">
                  <div className="flex items-center gap-2">
                    <Badge variant={trade.side === 'BUY' ? 'default' : 'destructive'} className="text-xs">
                      {trade.side}
                    </Badge>
                    <span className="text-sm font-mono">{trade.symbol.split(':')[1] || trade.symbol}</span>
                    <span className="text-sm text-muted-foreground">×{trade.quantity}</span>
                  </div>
                  <div className="text-right">
                    <div className="text-sm font-mono">${trade.price.toFixed(2)}</div>
                    <div className="text-xs text-muted-foreground">
                      {trade.timestamp.toLocaleTimeString()}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
};

export default SimulatedTradingPanel;