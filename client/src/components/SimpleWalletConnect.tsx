import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import { Wallet, CheckCircle, Loader2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface SimpleWalletConnectProps {
  onSuccess?: (user: any) => void;
}

function generateReferralCode(wallet: string): string {
  return 'cowg-' + wallet.slice(-6);
}

export default function SimpleWalletConnect({ onSuccess }: SimpleWalletConnectProps) {
  const [connecting, setConnecting] = useState(false);
  const [connected, setConnected] = useState(false);
  const [walletInfo, setWalletInfo] = useState<any>(null);
  const { toast } = useToast();

  const connectWallet = async (walletType: 'phantom' | 'metamask' | 'xumm') => {
    setConnecting(true);
    
    try {
      let walletAddress = '';
      let chain = '';

      if (walletType === 'phantom') {
        // Check for Phantom
        if (!(window as any).solana?.isPhantom) {
          toast({
            title: "Phantom Not Found",
            description: "Please install Phantom wallet",
            variant: "destructive",
          });
          return;
        }
        
        const response = await (window as any).solana.connect();
        walletAddress = response.publicKey.toString();
        chain = 'solana';
        
      } else if (walletType === 'metamask') {
        // Check for MetaMask
        if (!(window as any).ethereum) {
          toast({
            title: "MetaMask Not Found", 
            description: "Please install MetaMask wallet",
            variant: "destructive",
          });
          return;
        }
        
        await (window as any).ethereum.request({ method: 'eth_requestAccounts' });
        const accounts = await (window as any).ethereum.request({ method: 'eth_accounts' });
        walletAddress = accounts[0];
        chain = 'evm';
        
      } else if (walletType === 'xumm') {
        // Generate mock XRP address for demo
        walletAddress = 'rN7n7otQDd6FczFgLdSqtcsAUxDkw' + Math.random().toString(36).substring(2, 8).toUpperCase();
        chain = 'xrp';
      }

      // Get referral code from URL
      const urlParams = new URLSearchParams(window.location.search);
      const referredBy = urlParams.get('ref');
      const myRefCode = generateReferralCode(walletAddress);

      // Save user to server
      const response = await fetch('/api/save-user', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          wallet: walletAddress,
          chain,
          referredBy,
          myRefCode
        })
      });

      if (!response.ok) {
        throw new Error('Failed to save user');
      }

      const userData = await response.json();
      
      setWalletInfo({
        address: walletAddress,
        chain,
        refCode: myRefCode,
        referredBy,
        type: walletType
      });
      setConnected(true);
      
      toast({
        title: "Wallet Connected!",
        description: `Connected ${walletType} wallet successfully`,
      });
      
      if (onSuccess) {
        onSuccess(userData.user);
      }
      
    } catch (error: any) {
      toast({
        title: "Connection Failed",
        description: error.message || "Failed to connect wallet",
        variant: "destructive",
      });
    } finally {
      setConnecting(false);
    }
  };

  const disconnect = () => {
    setConnected(false);
    setWalletInfo(null);
    toast({
      title: "Wallet Disconnected",
      description: "Successfully disconnected from wallet",
    });
  };

  if (connected && walletInfo) {
    return (
      <Card className="w-full max-w-md mx-auto">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <CheckCircle className="h-5 w-5 text-green-500" />
            Wallet Connected
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <p><strong>Type:</strong> {walletInfo.type.toUpperCase()}</p>
            <p><strong>Chain:</strong> {walletInfo.chain.toUpperCase()}</p>
            <p><strong>Address:</strong> {walletInfo.address.slice(0, 6)}...{walletInfo.address.slice(-4)}</p>
            <p><strong>Referral Code:</strong> <Badge variant="secondary">{walletInfo.refCode}</Badge></p>
            {walletInfo.referredBy && (
              <p><strong>Referred By:</strong> <Badge variant="outline">{walletInfo.referredBy}</Badge></p>
            )}
          </div>
          
          <div className="space-y-2">
            <p className="text-sm text-muted-foreground">Share your referral link:</p>
            <div className="p-2 bg-muted rounded text-xs break-all">
              {window.location.origin}?ref={walletInfo.refCode}
            </div>
          </div>
          
          <Button onClick={disconnect} variant="outline" className="w-full">
            Disconnect
          </Button>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="w-full max-w-md mx-auto">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Wallet className="h-5 w-5" />
          Connect Your Wallet
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <Alert>
          <AlertDescription>
            Connect your wallet to start trading on Cowguana
          </AlertDescription>
        </Alert>
        
        <div className="space-y-3">
          <Button 
            onClick={() => connectWallet('phantom')} 
            disabled={connecting}
            className="w-full"
            variant="default"
          >
            {connecting ? <Loader2 className="h-4 w-4 animate-spin mr-2" /> : null}
            Connect Phantom (SOL)
          </Button>
          
          <Button 
            onClick={() => connectWallet('metamask')} 
            disabled={connecting}
            className="w-full"
            variant="outline"
          >
            {connecting ? <Loader2 className="h-4 w-4 animate-spin mr-2" /> : null}
            Connect MetaMask (ETH/USDT)
          </Button>
          
          <Button 
            onClick={() => connectWallet('xumm')} 
            disabled={connecting}
            className="w-full"
            variant="secondary"
          >
            {connecting ? <Loader2 className="h-4 w-4 animate-spin mr-2" /> : null}
            Connect XUMM (XRP)
          </Button>
        </div>
        
        <div className="text-center">
          <p className="text-xs text-muted-foreground">
            Secure wallet connection with referral tracking
          </p>
        </div>
      </CardContent>
    </Card>
  );
}