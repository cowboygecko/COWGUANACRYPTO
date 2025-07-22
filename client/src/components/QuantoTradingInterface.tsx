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
import { useToast } from '@/hooks/use-toast';
import { useWallet } from '@/contexts/WalletContext';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { apiRequest } from '@/lib/queryClient';

interface QuantoTradingInterfaceProps {
  selectedToken: any;
}

const QuantoTradingInterface: React.FC<QuantoTradingInterfaceProps> = ({ selectedToken }) => {
  const [orderType, setOrderType] = useState('market');
  const [marginMode, setMarginMode] = useState('isolated');
  const [collateralCurrency, setCollateralCurrency] = useState('SOL');
  const [leverageAmount, setLeverageAmount] = useState('10');
  const [orderSize, setOrderSize] = useState('');
  const [orderPrice, setOrderPrice] = useState('');
  const [stopLoss, setStopLoss] = useState('');
  const [takeProfit, setTakeProfit] = useState('');
  const [reduceOnly, setReduceOnly] = useState(false);
  const [postOnly, setPostOnly] = useState(false);

  const { toast } = useToast();
  const { isConnected } = useWallet();
  const queryClient = useQueryClient();

  // Mock margin requirements calculation
  const calculateMarginRequirement = () => {
    if (!orderSize || !selectedToken) return 0;
    const size = parseFloat(orderSize);
    const price = selectedToken.currentPrice;
    const leverage = parseInt(leverageAmount);
    return (size * price) / leverage;
  };

  // Mock liquidation price calculation
  const calculateLiquidationPrice = (direction: 'long' | 'short') => {
    if (!selectedToken || !orderSize) return 0;
    const entryPrice = selectedToken.currentPrice;
    const leverage = parseInt(leverageAmount);
    const maintenanceRate = 0.005; // 0.5%
    
    if (direction === 'long') {
      return entryPrice * (1 - (1/leverage) + maintenanceRate);
    } else {
      return entryPrice * (1 + (1/leverage) - maintenanceRate);
    }
  };

  const createPosition = useMutation({
    mutationFn: async (data: any) => {
      const response = await fetch('/api/positions', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(data),
      });
      if (!response.ok) {
        throw new Error('Failed to create position');
      }
      return response.json();
    },
    onSuccess: () => {
      toast({
        title: 'Position Created',
        description: 'Your perpetual contract position has been opened successfully.',
      });
      queryClient.invalidateQueries({ queryKey: ['/api/positions'] });
      setOrderSize('');
      setOrderPrice('');
    },
    onError: (error: any) => {
      toast({
        title: 'Error',
        description: error.message || 'Failed to create position',
        variant: 'destructive',
      });
    },
  });

  const handleLongOrder = () => {
    if (!isConnected) {
      toast({
        title: 'Wallet Not Connected',
        description: 'Please connect your wallet to trade.',
        variant: 'destructive',
      });
      return;
    }

    const size = parseFloat(orderSize);
    if (isNaN(size) || size <= 0) {
      toast({
        title: 'Invalid Size',
        description: 'Please enter a valid order size.',
        variant: 'destructive',
      });
      return;
    }

    const marginRequired = calculateMarginRequirement();
    const liquidationPrice = calculateLiquidationPrice('long');

    createPosition.mutate({
      tokenId: selectedToken.id,
      type: 'LONG',
      size: size,
      leverage: parseInt(leverageAmount),
      entryPrice: orderType === 'market' ? selectedToken.currentPrice : parseFloat(orderPrice),
      liquidationPrice,
      marginType: marginMode,
      initialMargin: marginRequired,
      maintenanceMargin: marginRequired * 0.5,
      collateralCurrency,
      orderType,
      stopLoss: stopLoss ? parseFloat(stopLoss) : null,
      takeProfit: takeProfit ? parseFloat(takeProfit) : null,
      reduceOnly,
      postOnly: orderType === 'limit' ? postOnly : false,
    });
  };

  const handleShortOrder = () => {
    if (!isConnected) {
      toast({
        title: 'Wallet Not Connected',
        description: 'Please connect your wallet to trade.',
        variant: 'destructive',
      });
      return;
    }

    const size = parseFloat(orderSize);
    if (isNaN(size) || size <= 0) {
      toast({
        title: 'Invalid Size',
        description: 'Please enter a valid order size.',
        variant: 'destructive',
      });
      return;
    }

    const marginRequired = calculateMarginRequirement();
    const liquidationPrice = calculateLiquidationPrice('short');

    createPosition.mutate({
      tokenId: selectedToken.id,
      type: 'SHORT',
      size: size,
      leverage: parseInt(leverageAmount),
      entryPrice: orderType === 'market' ? selectedToken.currentPrice : parseFloat(orderPrice),
      liquidationPrice,
      marginType: marginMode,
      initialMargin: marginRequired,
      maintenanceMargin: marginRequired * 0.5,
      collateralCurrency,
      orderType,
      stopLoss: stopLoss ? parseFloat(stopLoss) : null,
      takeProfit: takeProfit ? parseFloat(takeProfit) : null,
      reduceOnly,
      postOnly: orderType === 'limit' ? postOnly : false,
    });
  };

  if (!selectedToken) {
    return (
      <Card className="bg-card border border-border rounded-xl">
        <CardContent className="p-6">
          <p className="text-muted-foreground text-center">Select a token to start trading</p>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="bg-card border border-border rounded-xl">
      <CardHeader className="p-4 pb-2">
        <div className="flex items-center justify-between">
          <CardTitle className="font-western text-foreground text-xl">Perpetual Trading</CardTitle>
          <div className="flex items-center space-x-2">
            <Badge variant="outline" className="text-xs">
              {selectedToken.name}
            </Badge>
            <Badge variant={selectedToken.priceChange24h >= 0 ? 'default' : 'destructive'} className="text-xs">
              {selectedToken.priceChange24h >= 0 ? '+' : ''}{selectedToken.priceChange24h?.toFixed(2)}%
            </Badge>
          </div>
        </div>
        
        {/* Market Info */}
        <div className="grid grid-cols-2 gap-4 mt-3 text-sm">
          <div>
            <span className="text-muted-foreground">Mark Price:</span>
            <span className="ml-2 font-bold text-[#00ffa3]">${selectedToken.currentPrice?.toFixed(6)}</span>
          </div>
          <div>
            <span className="text-muted-foreground">Funding Rate:</span>
            <span className="ml-2 font-bold text-orange-400">0.0100%</span>
          </div>
        </div>
      </CardHeader>

      <CardContent className="p-4">
        <Tabs defaultValue="trade" className="w-full">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="trade">Trade</TabsTrigger>
            <TabsTrigger value="margin">Margin</TabsTrigger>
            <TabsTrigger value="orders">Orders</TabsTrigger>
          </TabsList>

          <TabsContent value="trade" className="space-y-4 mt-4">
            {/* Trading Mode Selection */}
            <div className="flex items-center justify-between">
              <Label>Margin Mode</Label>
              <Select value={marginMode} onValueChange={setMarginMode}>
                <SelectTrigger className="w-28">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="isolated">Isolated</SelectItem>
                  <SelectItem value="cross">Cross</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Collateral Currency */}
            <div className="flex items-center justify-between">
              <Label>Collateral</Label>
              <Select value={collateralCurrency} onValueChange={setCollateralCurrency}>
                <SelectTrigger className="w-28">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="SOL">SOL</SelectItem>
                  <SelectItem value="XRP">XRP</SelectItem>
                  <SelectItem value="USDT">USDT</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <Separator />

            {/* Order Type */}
            <div className="flex items-center justify-between">
              <Label>Order Type</Label>
              <Select value={orderType} onValueChange={setOrderType}>
                <SelectTrigger className="w-28">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="market">Market</SelectItem>
                  <SelectItem value="limit">Limit</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Size Input */}
            <div>
              <Label className="text-sm font-medium">Size ({selectedToken.name})</Label>
              <Input
                type="number"
                value={orderSize}
                onChange={(e) => setOrderSize(e.target.value)}
                placeholder="0.00"
                className="mt-1"
              />
            </div>

            {/* Price Input (for limit orders) */}
            {orderType === 'limit' && (
              <div>
                <Label className="text-sm font-medium">Price (USDT)</Label>
                <Input
                  type="number"
                  value={orderPrice}
                  onChange={(e) => setOrderPrice(e.target.value)}
                  placeholder="0.00"
                  className="mt-1"
                />
              </div>
            )}

            {/* Leverage Slider */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <Label className="text-sm font-medium">Leverage</Label>
                <span className="text-sm font-bold text-[#00ffa3]">{leverageAmount}x</span>
              </div>
              <Select value={leverageAmount} onValueChange={setLeverageAmount}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {[1, 2, 5, 10, 20, 50, 100].map((lev) => (
                    <SelectItem key={lev} value={lev.toString()}>{lev}x</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Advanced Options */}
            <div className="space-y-3 pt-2">
              <div className="flex items-center space-x-2">
                <Switch
                  id="reduce-only"
                  checked={reduceOnly}
                  onCheckedChange={setReduceOnly}
                />
                <Label htmlFor="reduce-only" className="text-sm">Reduce Only</Label>
              </div>

              {orderType === 'limit' && (
                <div className="flex items-center space-x-2">
                  <Switch
                    id="post-only"
                    checked={postOnly}
                    onCheckedChange={setPostOnly}
                  />
                  <Label htmlFor="post-only" className="text-sm">Post Only</Label>
                </div>
              )}
            </div>

            {/* Stop Loss and Take Profit */}
            <div className="grid grid-cols-2 gap-3">
              <div>
                <Label className="text-sm">Stop Loss</Label>
                <Input
                  type="number"
                  value={stopLoss}
                  onChange={(e) => setStopLoss(e.target.value)}
                  placeholder="Optional"
                  className="mt-1"
                />
              </div>
              <div>
                <Label className="text-sm">Take Profit</Label>
                <Input
                  type="number"
                  value={takeProfit}
                  onChange={(e) => setTakeProfit(e.target.value)}
                  placeholder="Optional"
                  className="mt-1"
                />
              </div>
            </div>

            {/* Margin Information */}
            {orderSize && (
              <div className="bg-muted/30 p-3 rounded-lg space-y-2 text-sm">
                <div className="flex justify-between">
                  <span>Margin Required:</span>
                  <span className="font-bold">{calculateMarginRequirement().toFixed(4)} {collateralCurrency}</span>
                </div>
                <div className="flex justify-between">
                  <span>Liq. Price (Long):</span>
                  <span className="text-red-400">${calculateLiquidationPrice('long').toFixed(6)}</span>
                </div>
                <div className="flex justify-between">
                  <span>Liq. Price (Short):</span>
                  <span className="text-red-400">${calculateLiquidationPrice('short').toFixed(6)}</span>
                </div>
              </div>
            )}

            {/* Trading Buttons */}
            <div className="grid grid-cols-2 gap-3 pt-2">
              <Button 
                onClick={handleLongOrder}
                disabled={!isConnected || createPosition.isPending}
                className="bg-success text-success-foreground hover:bg-success/90 font-bold"
              >
                {createPosition.isPending ? 'Opening...' : 'Long'}
              </Button>
              <Button 
                onClick={handleShortOrder}
                disabled={!isConnected || createPosition.isPending}
                className="bg-destructive text-destructive-foreground hover:bg-destructive/90 font-bold"
              >
                {createPosition.isPending ? 'Opening...' : 'Short'}
              </Button>
            </div>
          </TabsContent>

          <TabsContent value="margin" className="space-y-4 mt-4">
            <div className="bg-muted/30 p-4 rounded-lg">
              <h4 className="font-bold mb-3">Account Summary</h4>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span>Total Equity:</span>
                  <span className="font-bold">$12,547.82</span>
                </div>
                <div className="flex justify-between">
                  <span>Available Balance:</span>
                  <span className="font-bold text-[#00ffa3]">$8,423.18</span>
                </div>
                <div className="flex justify-between">
                  <span>Used Margin:</span>
                  <span className="font-bold text-orange-400">$4,124.64</span>
                </div>
                <div className="flex justify-between">
                  <span>Margin Ratio:</span>
                  <span className="font-bold">32.9%</span>
                </div>
              </div>
              <Progress value={32.9} className="mt-3" />
            </div>

            <div className="space-y-3">
              <h4 className="font-bold">Cross Margin Assets</h4>
              {[
                { currency: 'SOL', balance: '45.23', usdValue: '$9,234.56' },
                { currency: 'XRP', balance: '1,234.56', usdValue: '$4,321.09' },
                { currency: 'USDT', balance: '2,456.78', usdValue: '$2,456.78' }
              ].map((asset) => (
                <div key={asset.currency} className="flex items-center justify-between bg-muted/30 p-3 rounded">
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 bg-primary/20 rounded-full flex items-center justify-center">
                      <span className="text-xs font-bold">{asset.currency}</span>
                    </div>
                    <span className="font-medium">{asset.currency}</span>
                  </div>
                  <div className="text-right text-sm">
                    <div className="font-bold">{asset.balance}</div>
                    <div className="text-muted-foreground">{asset.usdValue}</div>
                  </div>
                </div>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="orders" className="space-y-4 mt-4">
            <div className="text-center text-muted-foreground py-8">
              <p>No open orders</p>
              <p className="text-sm mt-2">Your limit orders and stop orders will appear here</p>
            </div>
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  );
};

export default QuantoTradingInterface;