import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Slider } from '@/components/ui/slider';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';
import HelpTooltip from '@/components/HelpTooltip';

interface ImprovedTradingPanelProps {
  selectedToken?: {
    id: number;
    name: string;
    currentPrice: number;
    priceChange24h: number;
  };
}

const ImprovedTradingPanel: React.FC<ImprovedTradingPanelProps> = ({ selectedToken }) => {
  // Reset states on first load for fresh experience
  const [amount, setAmount] = useState(100);
  const [leverage, setLeverage] = useState([10]); // Slider value as array
  const [orderType, setOrderType] = useState<'MARKET' | 'LIMIT'>('MARKET');
  const [limitPrice, setLimitPrice] = useState('');
  const [accountBalance, setAccountBalance] = useState(10000);
  const [isProcessing, setIsProcessing] = useState(false);
  const { toast } = useToast();

  // Fresh demo values on component mount
  useEffect(() => {
    // Reset to demo values each time user visits - completely fresh start
    setAmount(100);
    setLeverage([10]);
    setAccountBalance(10000); // Fixed starting balance for consistency
    setLimitPrice('');
  }, []);

  // Update limit price when token changes
  useEffect(() => {
    if (selectedToken && orderType === 'LIMIT') {
      setLimitPrice(selectedToken.currentPrice.toFixed(2));
    }
  }, [selectedToken, orderType]);

  const currentPrice = selectedToken?.currentPrice || 100;
  const tokenName = selectedToken?.name || 'Demo Token';
  const leverageValue = leverage[0];
  const positionSize = amount * leverageValue;
  const marginRequired = amount;
  const liquidationPrice = orderType === 'LIMIT' && limitPrice 
    ? (parseFloat(limitPrice) * 0.8).toFixed(2) 
    : (currentPrice * 0.8).toFixed(2);

  const handleTrade = async (side: 'LONG' | 'SHORT') => {
    if (amount < 10) {
      toast({
        title: "Minimum Order Size",
        description: "Minimum order size is $10",
        variant: "destructive",
      });
      return;
    }

    if (amount > accountBalance) {
      toast({
        title: "Insufficient Balance",
        description: "Order amount exceeds available balance",
        variant: "destructive",
      });
      return;
    }

    setIsProcessing(true);

    // Simulate order processing
    await new Promise(resolve => setTimeout(resolve, 1500));

    const executionPrice = orderType === 'LIMIT' && limitPrice 
      ? parseFloat(limitPrice) 
      : currentPrice;

    toast({
      title: `${side} Order Executed!`,
      description: `${tokenName} • Size: $${positionSize.toLocaleString()} • ${leverageValue}x leverage • Price: $${executionPrice.toFixed(2)}`,
      duration: 5000,
    });

    // Update balance (simulate)
    setAccountBalance(prev => prev - marginRequired);
    setIsProcessing(false);
  };

  const leverageLabels = {
    1: '1x (No Leverage)',
    5: '5x (Conservative)',
    10: '10x (Moderate)',
    25: '25x (Aggressive)',
    50: '50x (High Risk)',
    100: '100x (Extreme Risk)',
    200: '200x (Maximum)'
  };

  const getLeverageLabel = (value: number) => {
    return leverageLabels[value as keyof typeof leverageLabels] || `${value}x`;
  };

  const getLeverageColor = (value: number) => {
    if (value <= 5) return 'text-green-400';
    if (value <= 25) return 'text-yellow-400';
    if (value <= 100) return 'text-orange-400';
    return 'text-red-400';
  };

  return (
    <div className="space-y-6">
      {/* Account Overview */}
      <Card className="bg-gradient-to-r from-green-900/20 to-blue-900/20 border-green-500/30">
        <CardContent className="p-4">
          <div className="flex justify-between items-center">
            <div>
              <div className="text-sm text-gray-400">Available Balance</div>
              <div className="text-2xl font-bold text-green-400">
                ${accountBalance.toLocaleString()}
              </div>
            </div>
            <div className="text-right">
              <div className="text-sm text-gray-400">Demo Mode</div>
              <Badge className="bg-yellow-600">Practice Trading</Badge>
            </div>
          </div>
        </CardContent>
      </Card>

      <Tabs defaultValue="market" className="w-full">
        <TabsList className="grid w-full grid-cols-2 bg-gray-800">
          <TabsTrigger 
            value="market" 
            onClick={() => setOrderType('MARKET')}
            className="data-[state=active]:bg-green-600"
          >
            Market Order
          </TabsTrigger>
          <TabsTrigger 
            value="limit" 
            onClick={() => setOrderType('LIMIT')}
            className="data-[state=active]:bg-blue-600"
          >
            Limit Order
          </TabsTrigger>
        </TabsList>

        <TabsContent value="market" className="space-y-4">
          <div className="text-center p-4 bg-gray-800/50 rounded-lg">
            <div className="text-sm text-gray-400">Current Market Price</div>
            <div className="text-3xl font-bold text-white">
              ${currentPrice.toFixed(2)}
            </div>
            <div className="text-sm text-gray-400">{tokenName}</div>
          </div>
        </TabsContent>

        <TabsContent value="limit" className="space-y-4">
          <div className="space-y-2">
            <Label className="text-gray-300">Limit Price</Label>
            <Input
              type="number"
              value={limitPrice}
              onChange={(e) => setLimitPrice(e.target.value)}
              placeholder={currentPrice.toFixed(2)}
              className="bg-gray-800 border-gray-600 text-white"
            />
            <div className="text-xs text-gray-400">
              Current market price: ${currentPrice.toFixed(2)}
            </div>
          </div>
        </TabsContent>
      </Tabs>

      {/* Order Amount */}
      <div className="space-y-4">
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <Label className="text-gray-300">Order Amount (USD)</Label>
            <HelpTooltip content="Enter the amount you want to trade. This will be multiplied by your leverage." />
          </div>
          <Input
            type="number"
            value={amount}
            onChange={(e) => setAmount(parseFloat(e.target.value) || 0)}
            placeholder="Enter amount"
            className="bg-gray-800 border-gray-600 text-white text-lg font-bold"
          />
          <div className="flex gap-2">
            {[25, 50, 100, 500, 1000].map((preset) => (
              <Button
                key={preset}
                variant="outline"
                size="sm"
                onClick={() => setAmount(preset)}
                className="text-xs"
              >
                ${preset}
              </Button>
            ))}
          </div>
        </div>

        {/* Leverage Slider */}
        <div className="space-y-4">
          <div className="flex justify-between items-center">
            <div className="flex items-center gap-2">
              <Label className="text-gray-300">Leverage</Label>
              <HelpTooltip content="Leverage multiplies your position size. Higher leverage = higher risk and rewards. Start with 5-10x if you're new." />
            </div>
            <div className={`text-xl font-bold ${getLeverageColor(leverageValue)}`}>
              {getLeverageLabel(leverageValue)}
            </div>
          </div>
          
          <div className="px-3">
            <Slider
              value={leverage}
              onValueChange={setLeverage}
              max={200}
              min={1}
              step={1}
              className="w-full"
            />
            <div className="flex justify-between text-xs text-gray-400 mt-2">
              <span>1x</span>
              <span>25x</span>
              <span>50x</span>
              <span>100x</span>
              <span>200x</span>
            </div>
          </div>

          {/* Leverage Warning */}
          {leverageValue > 50 && (
            <div className="bg-red-900/20 border border-red-500/30 rounded-lg p-3">
              <div className="text-red-400 text-sm font-bold">⚠️ High Risk Warning</div>
              <div className="text-red-300 text-xs">
                High leverage increases both potential gains and losses significantly.
              </div>
            </div>
          )}
        </div>

        {/* Position Details */}
        <Card className="bg-gray-800/50 border-gray-600">
          <CardContent className="p-4 space-y-2">
            <div className="flex justify-between">
              <span className="text-gray-400">Position Size:</span>
              <span className="font-bold text-white">${positionSize.toLocaleString()}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-400">Margin Required:</span>
              <span className="font-bold text-green-400">${marginRequired.toLocaleString()}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-400">Est. Liquidation:</span>
              <span className="font-bold text-red-400">${liquidationPrice}</span>
            </div>
          </CardContent>
        </Card>

        {/* Trading Buttons */}
        <div className="grid grid-cols-2 gap-4">
          <Button
            onClick={() => handleTrade('LONG')}
            disabled={isProcessing || amount < 10}
            className="bg-green-600 hover:bg-green-700 text-white font-bold py-4 text-lg"
          >
            {isProcessing ? 'Processing...' : `🚀 LONG / BUY`}
          </Button>
          <Button
            onClick={() => handleTrade('SHORT')}
            disabled={isProcessing || amount < 10}
            className="bg-red-600 hover:bg-red-700 text-white font-bold py-4 text-lg"
          >
            {isProcessing ? 'Processing...' : `📉 SHORT / SELL`}
          </Button>
        </div>

        {/* Quick Actions */}
        <div className="text-center text-sm text-gray-400">
          <div>Demo trading • No real funds at risk</div>
          <div className="mt-1">Full live trading launches in 2 weeks</div>
        </div>
      </div>
    </div>
  );
};

export default ImprovedTradingPanel;