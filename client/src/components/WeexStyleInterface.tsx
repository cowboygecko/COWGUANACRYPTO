import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { Progress } from '@/components/ui/progress';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';
import { Slider } from '@/components/ui/slider';
import { useToast } from '@/hooks/use-toast';
import { useWallet } from '@/contexts/WalletContext';
import { useMutation, useQueryClient } from '@tanstack/react-query';

interface WeexStyleInterfaceProps {
  selectedToken: {
    id: number;
    name: string;
    currentPrice: number;
    priceChange24h: number;
    markPrice?: number;
    fundingRate?: number;
    openInterest?: number;
    volume24h?: number;
  };
}

const WeexStyleInterface: React.FC<WeexStyleInterfaceProps> = ({ selectedToken }) => {
  const [tradeType, setTradeType] = useState<'buy' | 'sell'>('buy');
  const [orderType, setOrderType] = useState('market');
  const [leverage, setLeverage] = useState([10]);
  const [amount, setAmount] = useState('');
  const [price, setPrice] = useState('');
  const [marginMode, setMarginMode] = useState('cross');
  const [tpslEnabled, setTpslEnabled] = useState(false);
  const [takeProfit, setTakeProfit] = useState('');
  const [stopLoss, setStopLoss] = useState('');
  const [reduceOnly, setReduceOnly] = useState(false);

  const { toast } = useToast();
  const { isConnected } = useWallet();
  const queryClient = useQueryClient();

  // Weex-style calculations
  const calculateMargin = () => {
    if (!amount || !selectedToken) return 0;
    const qty = parseFloat(amount);
    const entryPrice = orderType === 'market' ? selectedToken.currentPrice : parseFloat(price) || selectedToken.currentPrice;
    return (qty * entryPrice) / leverage[0];
  };

  const calculatePnl = (direction: 'long' | 'short', exitPrice: number) => {
    if (!amount || !selectedToken) return 0;
    const qty = parseFloat(amount);
    const entryPrice = selectedToken.currentPrice;
    const priceDiff = direction === 'long' ? exitPrice - entryPrice : entryPrice - exitPrice;
    return qty * priceDiff;
  };

  const calculateLiqPrice = () => {
    if (!amount || !selectedToken) return 0;
    const entryPrice = selectedToken.currentPrice;
    const lev = leverage[0];
    const maintenanceRate = 0.005; // 0.5%
    
    if (tradeType === 'buy') {
      return entryPrice * (1 - (1/lev) + maintenanceRate);
    } else {
      return entryPrice * (1 + (1/lev) - maintenanceRate);
    }
  };

  const createOrder = useMutation({
    mutationFn: async (orderData: any) => {
      const response = await fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(orderData),
      });
      if (!response.ok) throw new Error('Order failed');
      return response.json();
    },
    onSuccess: () => {
      toast({ title: 'Order Placed', description: 'Your order has been successfully placed.' });
      queryClient.invalidateQueries({ queryKey: ['/api/positions'] });
      setAmount('');
      setPrice('');
    },
    onError: () => {
      toast({ title: 'Order Failed', description: 'Failed to place order.', variant: 'destructive' });
    },
  });

  const handleSubmitOrder = () => {
    if (!isConnected) {
      toast({ title: 'Connect Wallet', description: 'Please connect your wallet first.', variant: 'destructive' });
      return;
    }

    if (!amount || parseFloat(amount) <= 0) {
      toast({ title: 'Invalid Amount', description: 'Please enter a valid amount.', variant: 'destructive' });
      return;
    }

    const orderData = {
      tokenId: selectedToken.id,
      side: tradeType.toUpperCase(),
      type: orderType.toUpperCase(),
      quantity: parseFloat(amount),
      price: orderType === 'limit' ? parseFloat(price) : null,
      leverage: leverage[0],
      marginMode,
      reduceOnly,
      timeInForce: 'GTC',
      ...(tpslEnabled && {
        takeProfit: takeProfit ? parseFloat(takeProfit) : null,
        stopLoss: stopLoss ? parseFloat(stopLoss) : null,
      }),
    };

    createOrder.mutate(orderData);
  };

  return (
    <div className="space-y-4">
      {/* Market Info Header */}
      <Card className="bg-card border border-border">
        <CardContent className="p-4">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center space-x-3">
              <h3 className="text-xl font-bold text-foreground">{selectedToken.name}</h3>
              <Badge variant={selectedToken.priceChange24h >= 0 ? 'default' : 'destructive'}>
                {selectedToken.priceChange24h >= 0 ? '+' : ''}{selectedToken.priceChange24h?.toFixed(2)}%
              </Badge>
            </div>
            <div className="text-right">
              <div className="text-2xl font-bold text-foreground">${selectedToken.currentPrice?.toFixed(4)}</div>
              <div className="text-sm text-muted-foreground">Mark Price</div>
            </div>
          </div>
          
          <div className="grid grid-cols-3 gap-4 text-sm">
            <div>
              <div className="text-muted-foreground">Funding Rate</div>
              <div className="font-semibold text-orange-400">0.0100%</div>
            </div>
            <div>
              <div className="text-muted-foreground">Open Interest</div>
              <div className="font-semibold">$2.4M</div>
            </div>
            <div>
              <div className="text-muted-foreground">24h Volume</div>
              <div className="font-semibold">${(selectedToken.volume24h || 1250000).toLocaleString()}</div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Trading Interface */}
      <Card className="bg-card border border-border">
        <CardHeader className="p-4 pb-2">
          <div className="flex items-center justify-between">
            <CardTitle className="text-lg">Place Order</CardTitle>
            <div className="flex items-center space-x-2">
              <Label className="text-sm">Margin:</Label>
              <Select value={marginMode} onValueChange={setMarginMode}>
                <SelectTrigger className="w-20 h-8">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="cross">Cross</SelectItem>
                  <SelectItem value="isolated">Isolated</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardHeader>

        <CardContent className="p-4 space-y-4">
          {/* Order Type Tabs */}
          <Tabs value={orderType} onValueChange={setOrderType}>
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="market">Market</TabsTrigger>
              <TabsTrigger value="limit">Limit</TabsTrigger>
              <TabsTrigger value="stop">Stop</TabsTrigger>
            </TabsList>
          </Tabs>

          {/* Buy/Sell Toggle */}
          <div className="grid grid-cols-2 gap-2">
            <Button
              variant={tradeType === 'buy' ? 'default' : 'outline'}
              onClick={() => setTradeType('buy')}
              className={tradeType === 'buy' ? 'bg-success text-success-foreground' : ''}
            >
              Buy/Long
            </Button>
            <Button
              variant={tradeType === 'sell' ? 'default' : 'outline'}
              onClick={() => setTradeType('sell')}
              className={tradeType === 'sell' ? 'bg-destructive text-destructive-foreground' : ''}
            >
              Sell/Short
            </Button>
          </div>

          {/* Leverage Slider */}
          <div className="space-y-2">
            <div className="flex justify-between">
              <Label>Leverage</Label>
              <span className="text-sm font-bold text-[#00ffa3]">{leverage[0]}x</span>
            </div>
            <Slider
              value={leverage}
              onValueChange={setLeverage}
              max={100}
              min={1}
              step={1}
              className="w-full"
            />
            <div className="flex justify-between text-xs text-muted-foreground">
              <span>1x</span>
              <span>25x</span>
              <span>50x</span>
              <span>100x</span>
            </div>
          </div>

          {/* Price Input (for limit orders) */}
          {orderType === 'limit' && (
            <div>
              <Label>Price (USDT)</Label>
              <Input
                type="number"
                value={price}
                onChange={(e) => setPrice(e.target.value)}
                placeholder={selectedToken.currentPrice?.toFixed(4)}
              />
            </div>
          )}

          {/* Amount Input */}
          <div>
            <Label>Amount ({selectedToken.name})</Label>
            <Input
              type="number"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              placeholder="0.00"
            />
            <div className="flex justify-between mt-1 text-xs text-muted-foreground">
              <span>Available: 1,000.00 USDT</span>
              <div className="space-x-2">
                <button onClick={() => setAmount('25')}>25%</button>
                <button onClick={() => setAmount('50')}>50%</button>
                <button onClick={() => setAmount('75')}>75%</button>
                <button onClick={() => setAmount('100')}>100%</button>
              </div>
            </div>
          </div>

          {/* Advanced Options */}
          <div className="space-y-3">
            <div className="flex items-center space-x-2">
              <Switch
                id="tpsl"
                checked={tpslEnabled}
                onCheckedChange={setTpslEnabled}
              />
              <Label htmlFor="tpsl" className="text-sm">Take Profit / Stop Loss</Label>
            </div>

            {tpslEnabled && (
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <Label className="text-sm">Take Profit</Label>
                  <Input
                    type="number"
                    value={takeProfit}
                    onChange={(e) => setTakeProfit(e.target.value)}
                    placeholder="0.00"
                  />
                </div>
                <div>
                  <Label className="text-sm">Stop Loss</Label>
                  <Input
                    type="number"
                    value={stopLoss}
                    onChange={(e) => setStopLoss(e.target.value)}
                    placeholder="0.00"
                  />
                </div>
              </div>
            )}

            <div className="flex items-center space-x-2">
              <Switch
                id="reduce-only"
                checked={reduceOnly}
                onCheckedChange={setReduceOnly}
              />
              <Label htmlFor="reduce-only" className="text-sm">Reduce Only</Label>
            </div>
          </div>

          <Separator />

          {/* Order Summary */}
          {amount && (
            <div className="bg-muted/30 p-3 rounded-lg space-y-2 text-sm">
              <div className="flex justify-between">
                <span>Margin Required:</span>
                <span className="font-bold">{calculateMargin().toFixed(2)} USDT</span>
              </div>
              <div className="flex justify-between">
                <span>Liquidation Price:</span>
                <span className="text-red-400">${calculateLiqPrice().toFixed(4)}</span>
              </div>
              <div className="flex justify-between">
                <span>Est. Funding (8h):</span>
                <span className="text-orange-400">-0.05 USDT</span>
              </div>
            </div>
          )}

          {/* Submit Button */}
          <Button
            onClick={handleSubmitOrder}
            disabled={!isConnected || createOrder.isPending || !amount}
            className="w-full font-bold py-3"
            variant={tradeType === 'buy' ? 'default' : 'destructive'}
          >
            {createOrder.isPending ? 'Placing Order...' : 
             !isConnected ? 'Connect Wallet' :
             `${tradeType === 'buy' ? 'Buy' : 'Sell'} ${selectedToken.name}`
            }
          </Button>
        </CardContent>
      </Card>

      {/* Account Summary */}
      <Card className="bg-card border border-border">
        <CardHeader className="p-3">
          <CardTitle className="text-base">Account Summary</CardTitle>
        </CardHeader>
        <CardContent className="p-3 space-y-2 text-sm">
          <div className="flex justify-between">
            <span className="text-muted-foreground">Wallet Balance:</span>
            <span className="font-bold">10,000.00 USDT</span>
          </div>
          <div className="flex justify-between">
            <span className="text-muted-foreground">Available Margin:</span>
            <span className="font-bold text-[#00ffa3]">8,500.00 USDT</span>
          </div>
          <div className="flex justify-between">
            <span className="text-muted-foreground">Used Margin:</span>
            <span className="font-bold text-orange-400">1,500.00 USDT</span>
          </div>
          <div className="flex justify-between">
            <span className="text-muted-foreground">Unrealized PnL:</span>
            <span className="font-bold text-[#00ffa3]">+245.67 USDT</span>
          </div>
          <Progress value={15} className="mt-2" />
          <div className="text-center text-xs text-muted-foreground">
            Margin Ratio: 15.0% (Safe)
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default WeexStyleInterface;