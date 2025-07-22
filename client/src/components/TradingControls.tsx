import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Button } from '@/components/ui/button';
import { useTrading } from '@/contexts/TradingContext';
import { useWallet } from '@/contexts/WalletContext';
import { useToast } from '@/hooks/use-toast';
import { LEVERAGE_OPTIONS } from '@/lib/constants';

const TradingControls: React.FC = () => {
  const { selectedToken, createPosition } = useTrading();
  const { isConnected, connect } = useWallet();
  const { toast } = useToast();
  
  const [longAmount, setLongAmount] = useState('0.5');
  const [longLeverage, setLongLeverage] = useState('5');
  
  const [shortAmount, setShortAmount] = useState('0.5');
  const [shortLeverage, setShortLeverage] = useState('5');

  const handleLongSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!selectedToken) {
      toast({
        title: 'No Token Selected',
        description: 'Please select a token first.',
        variant: 'destructive',
      });
      return;
    }
    
    if (!isConnected) {
      connect();
      return;
    }
    
    const amount = parseFloat(longAmount);
    if (isNaN(amount) || amount <= 0) {
      toast({
        title: 'Invalid Amount',
        description: 'Please enter a valid amount.',
        variant: 'destructive',
      });
      return;
    }
    
    createPosition({
      tokenId: selectedToken.id,
      type: 'LONG',
      size: amount,
      leverage: parseInt(longLeverage, 10),
      entryPrice: selectedToken.currentPrice
    });
  };

  const handleShortSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!selectedToken) {
      toast({
        title: 'No Token Selected',
        description: 'Please select a token first.',
        variant: 'destructive',
      });
      return;
    }
    
    if (!isConnected) {
      connect();
      return;
    }
    
    const amount = parseFloat(shortAmount);
    if (isNaN(amount) || amount <= 0) {
      toast({
        title: 'Invalid Amount',
        description: 'Please enter a valid amount.',
        variant: 'destructive',
      });
      return;
    }
    
    createPosition({
      tokenId: selectedToken.id,
      type: 'SHORT',
      size: amount,
      leverage: parseInt(shortLeverage, 10),
      entryPrice: selectedToken.currentPrice
    });
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
      <Card className="bg-card border border-border rounded-xl">
        <CardHeader className="p-5 pb-1">
          <CardTitle className="font-western text-foreground text-2xl">Long Position</CardTitle>
        </CardHeader>
        <CardContent className="p-5">
          <form onSubmit={handleLongSubmit} className="space-y-3">
            <div>
              <label className="text-white text-sm font-bold block mb-1">Amount (SOL)</label>
              <Input 
                type="text" 
                value={longAmount} 
                onChange={(e) => setLongAmount(e.target.value)} 
                className="w-full bg-background border border-border text-white rounded-xl px-4 py-3 focus:border-secondary focus:outline-none" 
              />
            </div>
            <div>
              <label className="text-white text-sm font-bold block mb-1">Leverage</label>
              <Select value={longLeverage} onValueChange={setLongLeverage}>
                <SelectTrigger className="w-full bg-dark border border-primary text-white rounded px-3 py-2 focus:border-secondary focus:outline-none">
                  <SelectValue placeholder="Select leverage" />
                </SelectTrigger>
                <SelectContent>
                  {LEVERAGE_OPTIONS.map((leverage) => (
                    <SelectItem key={leverage} value={leverage.toString()}>
                      {leverage}x
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <Button 
              type="submit"
              className="w-full bg-success text-success-foreground font-bold py-3 rounded-xl hover:bg-[#00cc88] transition duration-300 text-lg"
            >
              {isConnected ? 'BUY / LONG' : 'Connect Solana Wallet to Trade'}
            </Button>
          </form>
        </CardContent>
      </Card>
      
      <Card className="bg-card border border-border rounded-xl">
        <CardHeader className="p-5 pb-1">
          <CardTitle className="font-western text-foreground text-2xl">Short Position</CardTitle>
        </CardHeader>
        <CardContent className="p-5">
          <form onSubmit={handleShortSubmit} className="space-y-3">
            <div>
              <label className="text-white text-sm font-bold block mb-1">Amount (SOL)</label>
              <Input 
                type="text" 
                value={shortAmount} 
                onChange={(e) => setShortAmount(e.target.value)} 
                className="w-full bg-background border border-border text-white rounded-xl px-4 py-3 focus:border-secondary focus:outline-none" 
              />
            </div>
            <div>
              <label className="text-white text-sm font-bold block mb-1">Leverage</label>
              <Select value={shortLeverage} onValueChange={setShortLeverage}>
                <SelectTrigger className="w-full bg-dark border border-primary text-white rounded px-3 py-2 focus:border-secondary focus:outline-none">
                  <SelectValue placeholder="Select leverage" />
                </SelectTrigger>
                <SelectContent>
                  {LEVERAGE_OPTIONS.map((leverage) => (
                    <SelectItem key={leverage} value={leverage.toString()}>
                      {leverage}x
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <Button 
              type="submit"
              className="w-full bg-destructive text-destructive-foreground font-bold py-3 rounded-xl hover:bg-opacity-90 transition duration-300 text-lg"
            >
              {isConnected ? 'SELL / SHORT' : 'Connect Solana Wallet to Trade'}
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
};

export default TradingControls;
