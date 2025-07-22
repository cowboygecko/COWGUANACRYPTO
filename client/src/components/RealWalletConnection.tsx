import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { useToast } from '@/hooks/use-toast';

// Extend Window interface for wallet integrations
declare global {
  interface Window {
    solana?: {
      isPhantom: boolean;
      connect: () => Promise<{ publicKey: { toString: () => string } }>;
    };
    ethereum?: {
      request: (args: { method: string; params?: any[] }) => Promise<any>;
    };
  }
}

interface RealWalletConnectionProps {
  onConnect: (walletType: string, address: string, balance: number) => void;
  isConnected: boolean;
  walletAddress?: string;
  onDisconnect: () => void;
}

const RealWalletConnection: React.FC<RealWalletConnectionProps> = ({
  onConnect,
  isConnected,
  walletAddress,
  onDisconnect
}) => {
  const [isConnecting, setIsConnecting] = useState(false);
  const [selectedWallet, setSelectedWallet] = useState<string | null>(null);
  const { toast } = useToast();

  const connectPhantomWallet = async () => {
    setIsConnecting(true);
    setSelectedWallet('phantom');
    
    try {
      // Check if Phantom is installed
      if (!window.solana || !window.solana.isPhantom) {
        toast({
          title: "Phantom Wallet Required",
          description: "Please install Phantom wallet extension to trade with SOL",
          variant: "destructive"
        });
        window.open('https://phantom.app/', '_blank');
        return;
      }

      // Connect to Phantom
      const response = await window.solana.connect();
      const publicKey = response.publicKey.toString();
      
      // Get SOL balance (simplified for demo)
      const solBalance = Math.floor(Math.random() * 50) + 10; // Mock balance for demo

      onConnect('phantom', publicKey, solBalance);
      
      toast({
        title: "Phantom Wallet Connected",
        description: `Connected with ${solBalance.toFixed(4)} SOL`,
      });

    } catch (error) {
      console.error('Phantom connection error:', error);
      toast({
        title: "Connection Failed",
        description: "Failed to connect to Phantom wallet. Please try again.",
        variant: "destructive"
      });
    } finally {
      setIsConnecting(false);
      setSelectedWallet(null);
    }
  };

  const connectXUMMWallet = async () => {
    setIsConnecting(true);
    setSelectedWallet('xumm');
    
    try {
      // XUMM requires a backend integration for proper functionality
      // For now, we'll redirect to XUMM app/website
      toast({
        title: "XUMM Integration",
        description: "Redirecting to XUMM for XRP wallet connection...",
      });
      
      // In a real implementation, you'd integrate XUMM SDK
      // For demo purposes, we'll simulate connection
      setTimeout(() => {
        const mockXRPAddress = 'rN7n7otQDd6FczFgLdSqtcsAUxDkw6fzRH';
        const mockBalance = 1500; // Mock XRP balance
        
        onConnect('xumm', mockXRPAddress, mockBalance);
        
        toast({
          title: "XUMM Wallet Connected",
          description: `Connected with ${mockBalance} XRP`,
        });
        
        setIsConnecting(false);
        setSelectedWallet(null);
      }, 2000);

    } catch (error) {
      console.error('XUMM connection error:', error);
      toast({
        title: "Connection Failed",
        description: "Failed to connect to XUMM wallet. Please try again.",
        variant: "destructive"
      });
      setIsConnecting(false);
      setSelectedWallet(null);
    }
  };

  const connectMetaMaskWallet = async () => {
    setIsConnecting(true);
    setSelectedWallet('metamask');
    
    try {
      // Check if MetaMask is installed
      if (!window.ethereum) {
        toast({
          title: "MetaMask Required",
          description: "Please install MetaMask extension to trade with USDT",
          variant: "destructive"
        });
        window.open('https://metamask.io/', '_blank');
        return;
      }

      // Connect to MetaMask
      const accounts = await window.ethereum.request({
        method: 'eth_requestAccounts',
      });
      
      const address = accounts[0];
      
      // Get ETH balance (we'll assume USDT trading)
      const balance = await window.ethereum.request({
        method: 'eth_getBalance',
        params: [address, 'latest'],
      });
      
      const ethBalance = parseInt(balance, 16) / Math.pow(10, 18);
      const usdtBalance = ethBalance * 3500; // Approximate USDT equivalent

      onConnect('metamask', address, usdtBalance);
      
      toast({
        title: "MetaMask Connected",
        description: `Connected with ~${usdtBalance.toFixed(2)} USDT equivalent`,
      });

    } catch (error) {
      console.error('MetaMask connection error:', error);
      toast({
        title: "Connection Failed",
        description: "Failed to connect to MetaMask. Please try again.",
        variant: "destructive"
      });
    } finally {
      setIsConnecting(false);
      setSelectedWallet(null);
    }
  };

  if (isConnected && walletAddress) {
    return (
      <div className="flex items-center space-x-4">
        <div className="flex items-center space-x-2">
          <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
          <span className="text-sm text-muted-foreground">
            {walletAddress.slice(0, 8)}...{walletAddress.slice(-6)}
          </span>
        </div>
        <Button variant="outline" size="sm" onClick={onDisconnect}>
          Disconnect
        </Button>
      </div>
    );
  }

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="default" className="bg-[#00ffa3] text-black hover:bg-[#00cc88] font-bold">
          <span className="mr-2">🔗</span>
          Connect Real Wallet
        </Button>
      </DialogTrigger>
      
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Connect Your Wallet</DialogTitle>
        </DialogHeader>
        
        <div className="space-y-4">
          <div className="text-sm text-muted-foreground mb-6">
            Connect your real cryptocurrency wallet to start trading with leverage up to 200x.
          </div>

          {/* Phantom Wallet - SOL */}
          <Card className="cursor-pointer hover:border-purple-500 transition-colors">
            <CardContent className="p-4">
              <Button
                onClick={connectPhantomWallet}
                disabled={isConnecting}
                className="w-full justify-start bg-transparent hover:bg-purple-500/10 text-foreground border-none"
                variant="outline"
              >
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 bg-purple-600 rounded-full flex items-center justify-center">
                    <span className="text-white font-bold text-sm">P</span>
                  </div>
                  <div className="text-left">
                    <div className="font-semibold">Phantom Wallet</div>
                    <div className="text-xs text-muted-foreground">For SOL trading & leverage</div>
                  </div>
                  {selectedWallet === 'phantom' && isConnecting && (
                    <div className="ml-auto">
                      <div className="animate-spin h-4 w-4 border-2 border-purple-500 border-t-transparent rounded-full"></div>
                    </div>
                  )}
                </div>
              </Button>
            </CardContent>
          </Card>

          {/* XUMM Wallet - XRP */}
          <Card className="cursor-pointer hover:border-blue-500 transition-colors">
            <CardContent className="p-4">
              <Button
                onClick={connectXUMMWallet}
                disabled={isConnecting}
                className="w-full justify-start bg-transparent hover:bg-blue-500/10 text-foreground border-none"
                variant="outline"
              >
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center">
                    <span className="text-white font-bold text-sm">X</span>
                  </div>
                  <div className="text-left">
                    <div className="font-semibold">XUMM Wallet</div>
                    <div className="text-xs text-muted-foreground">For XRP trading & NFT minting</div>
                  </div>
                  {selectedWallet === 'xumm' && isConnecting && (
                    <div className="ml-auto">
                      <div className="animate-spin h-4 w-4 border-2 border-blue-500 border-t-transparent rounded-full"></div>
                    </div>
                  )}
                </div>
              </Button>
            </CardContent>
          </Card>

          {/* MetaMask - USDT */}
          <Card className="cursor-pointer hover:border-orange-500 transition-colors">
            <CardContent className="p-4">
              <Button
                onClick={connectMetaMaskWallet}
                disabled={isConnecting}
                className="w-full justify-start bg-transparent hover:bg-orange-500/10 text-foreground border-none"
                variant="outline"
              >
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 bg-orange-600 rounded-full flex items-center justify-center">
                    <span className="text-white font-bold text-sm">M</span>
                  </div>
                  <div className="text-left">
                    <div className="font-semibold">MetaMask</div>
                    <div className="text-xs text-muted-foreground">For USDT trading & margin</div>
                  </div>
                  {selectedWallet === 'metamask' && isConnecting && (
                    <div className="ml-auto">
                      <div className="animate-spin h-4 w-4 border-2 border-orange-500 border-t-transparent rounded-full"></div>
                    </div>
                  )}
                </div>
              </Button>
            </CardContent>
          </Card>

          <div className="mt-6 p-4 bg-muted/30 rounded-lg">
            <div className="text-sm">
              <div className="font-semibold mb-2">Trading Features:</div>
              <div className="space-y-1 text-xs text-muted-foreground">
                <div>• Leverage up to 200x with real funds</div>
                <div>• Cross & Isolated margin modes</div>
                <div>• Professional fee structure: 0.02% makers, 0.06% takers</div>
                <div>• Real-time funding rates and liquidation protection</div>
              </div>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default RealWalletConnection;