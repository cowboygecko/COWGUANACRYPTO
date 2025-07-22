import { useEffect, useMemo, useState } from 'react';
import { Connection, clusterApiUrl, PublicKey } from '@solana/web3.js';
import { ethers } from 'ethers';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";
import { Wallet, Shield, Coins, Gift, Loader2, CheckCircle } from "lucide-react";
import { generateReferralCode, formatReferralDisplay } from "@shared/utils";

interface WalletConnection {
  address: string;
  chain: 'solana' | 'evm' | 'xrp';
  balance?: number;
}

interface ReferrerInfo {
  referrerUsername: string;
  referrerWallet: string;
}

export default function MultiChainWallet() {
  const { toast } = useToast();
  const [wallet, setWallet] = useState<WalletConnection | null>(null);
  const [connecting, setConnecting] = useState(false);
  const [referredBy, setReferredBy] = useState<string | null>(null);
  const [referrerInfo, setReferrerInfo] = useState<ReferrerInfo | null>(null);

  // Solana setup
  const endpoint = useMemo(() => clusterApiUrl('mainnet-beta'), []);
  const connection = useMemo(() => new Connection(endpoint), [endpoint]);

  // Check for referral code in URL
  useEffect(() => {
    const urlParams = new URLSearchParams(window.location.search);
    const refCode = urlParams.get('ref');
    
    if (refCode) {
      setReferredBy(refCode);
      
      // Validate referral code
      fetch(`/api/referral/validate/${refCode}`)
        .then(response => response.json())
        .then(data => {
          if (data.valid) {
            setReferrerInfo({
              referrerUsername: data.referrerUsername,
              referrerWallet: data.referrerWallet || 'Unknown'
            });
            
            toast({
              title: "Referral Detected",
              description: `Referred by ${data.referrerUsername}`,
            });
          }
        })
        .catch(error => {
          console.error('Failed to validate referral code:', error);
        });
    }
  }, []);

  const onWalletConnected = async (walletAddress: string, chain: string) => {
    const myRefCode = generateReferralCode(walletAddress);
    
    try {
      const response = await fetch('/api/save-user', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ 
          wallet: walletAddress, 
          chain, 
          referredBy: referredBy, 
          myRefCode 
        })
      });

      if (response.ok) {
        const data = await response.json();
        toast({
          title: "Wallet Connected",
          description: `Successfully connected ${chain.toUpperCase()} wallet`,
        });

        // Redirect to main app after successful connection
        setTimeout(() => {
          window.location.href = "/";
        }, 2000);
      }
    } catch (error) {
      console.error('Failed to save user:', error);
      toast({
        title: "Connection Error",
        description: "Failed to save wallet connection",
        variant: "destructive",
      });
    }
  };

  const connectPhantom = async () => {
    setConnecting(true);
    try {
      if (!window.solana?.isPhantom) {
        throw new Error('Phantom wallet not found. Please install Phantom extension.');
      }

      const response = await window.solana.connect();
      const publicKey = new PublicKey(response.publicKey.toString());
      const address = publicKey.toBase58();
      
      // Get balance
      const balance = await connection.getBalance(publicKey);
      const balanceSOL = balance / 1000000000;

      const walletConnection: WalletConnection = {
        address,
        chain: 'solana',
        balance: balanceSOL
      };

      setWallet(walletConnection);
      await onWalletConnected(address, 'solana');
    } catch (error: any) {
      toast({
        title: "Phantom Connection Failed",
        description: error.message,
        variant: "destructive",
      });
    } finally {
      setConnecting(false);
    }
  };

  const connectMetaMask = async () => {
    setConnecting(true);
    try {
      if (!window.ethereum) {
        throw new Error('MetaMask not found. Please install MetaMask extension.');
      }

      const provider = new ethers.BrowserProvider(window.ethereum);
      await provider.send("eth_requestAccounts", []);
      const signer = await provider.getSigner();
      const address = await signer.getAddress();
      
      // Get balance
      const balanceWei = await provider.getBalance(address);
      const balanceETH = parseFloat(ethers.formatEther(balanceWei));

      const walletConnection: WalletConnection = {
        address,
        chain: 'evm',
        balance: balanceETH
      };

      setWallet(walletConnection);
      await onWalletConnected(address, 'evm');
    } catch (error: any) {
      toast({
        title: "MetaMask Connection Failed",
        description: error.message,
        variant: "destructive",
      });
    } finally {
      setConnecting(false);
    }
  };

  const connectXUMM = () => {
    toast({
      title: "XUMM Connection",
      description: "XUMM integration requires API key setup. Please use manual XRP address entry for now.",
    });
    
    // For now, we'll prompt for manual entry
    const xrpAddress = prompt("Enter your XRP wallet address:");
    if (xrpAddress && xrpAddress.startsWith('r') && xrpAddress.length === 34) {
      const walletConnection: WalletConnection = {
        address: xrpAddress,
        chain: 'xrp',
        balance: 0
      };
      
      setWallet(walletConnection);
      onWalletConnected(xrpAddress, 'xrp');
    } else if (xrpAddress) {
      toast({
        title: "Invalid XRP Address",
        description: "Please enter a valid XRP address starting with 'r'",
        variant: "destructive",
      });
    }
  };

  const disconnect = () => {
    if (wallet?.chain === 'solana' && window.solana) {
      window.solana.disconnect();
    }
    
    setWallet(null);
    toast({
      title: "Wallet Disconnected",
      description: "Successfully disconnected wallet",
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-900 via-red-900 to-yellow-800 flex items-center justify-center p-4">
      <Card className="w-full max-w-md bg-amber-50 border-amber-200">
        <CardHeader className="text-center">
          <CardTitle className="flex items-center justify-center gap-2 text-2xl font-western text-amber-900">
            <Wallet className="h-6 w-6" />
            Cowguana Multi-Chain Login
          </CardTitle>
          <CardDescription className="text-amber-700">
            Connect your crypto wallet from any supported blockchain
          </CardDescription>
        </CardHeader>
        
        <CardContent className="space-y-6">
          {/* Referral Status */}
          {referredBy && referrerInfo && (
            <Alert className="bg-green-50 border-green-200">
              <Gift className="h-4 w-4" />
              <AlertDescription>
                <div className="flex items-center justify-between">
                  <span className="text-green-800">
                    Referred by: <strong>{referrerInfo.referrerUsername}</strong>
                  </span>
                  <Badge variant="secondary" className="bg-green-100 text-green-800">
                    {formatReferralDisplay(referredBy)}
                  </Badge>
                </div>
              </AlertDescription>
            </Alert>
          )}

          {/* Connected Wallet Status */}
          {wallet && (
            <Alert className="bg-blue-50 border-blue-200">
              <CheckCircle className="h-4 w-4" />
              <AlertDescription>
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-blue-800">
                      Connected to {wallet.chain.toUpperCase()}
                    </span>
                    <Badge variant="secondary">
                      {wallet.address.slice(0, 8)}...{wallet.address.slice(-8)}
                    </Badge>
                  </div>
                  {wallet.balance !== undefined && (
                    <div className="text-sm text-blue-600">
                      Balance: {wallet.balance.toFixed(4)} {wallet.chain === 'solana' ? 'SOL' : wallet.chain === 'evm' ? 'ETH' : 'XRP'}
                    </div>
                  )}
                  <Button
                    onClick={disconnect}
                    variant="outline"
                    size="sm"
                    className="w-full mt-2"
                  >
                    Disconnect
                  </Button>
                </div>
              </AlertDescription>
            </Alert>
          )}

          {/* Wallet Connection Buttons */}
          {!wallet && (
            <div className="space-y-3">
              <Button
                onClick={connectPhantom}
                disabled={connecting}
                className="w-full bg-purple-600 hover:bg-purple-700 text-white relative"
              >
                {connecting ? (
                  <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                ) : (
                  <Wallet className="h-4 w-4 mr-2" />
                )}
                Connect Phantom (Solana)
                {window.solana?.isPhantom && (
                  <Badge variant="secondary" className="absolute right-2 bg-purple-100 text-purple-800">
                    Detected
                  </Badge>
                )}
              </Button>
              
              <Button
                onClick={connectMetaMask}
                disabled={connecting}
                className="w-full bg-orange-600 hover:bg-orange-700 text-white relative"
              >
                {connecting ? (
                  <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                ) : (
                  <Shield className="h-4 w-4 mr-2" />
                )}
                Connect MetaMask (Ethereum)
                {window.ethereum && (
                  <Badge variant="secondary" className="absolute right-2 bg-orange-100 text-orange-800">
                    Detected
                  </Badge>
                )}
              </Button>
              
              <Button
                onClick={connectXUMM}
                disabled={connecting}
                className="w-full bg-blue-600 hover:bg-blue-700 text-white"
              >
                <Coins className="h-4 w-4 mr-2" />
                Connect XUMM (XRP)
              </Button>
            </div>
          )}

          {/* Chain Support Info */}
          <div className="text-center text-xs text-amber-700 border-t pt-4">
            <div className="space-y-1">
              <div><strong>Supported Chains:</strong></div>
              <div>Solana (SOL) • Ethereum (ETH/USDT) • XRP Ledger (XRP)</div>
              <div>All wallets work with referral system</div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

// Declare global types for wallet detection
declare global {
  interface Window {
    solana?: {
      isPhantom?: boolean;
      connect(): Promise<{ publicKey: { toString(): string } }>;
      disconnect(): Promise<void>;
      signMessage(message: Uint8Array): Promise<{ signature: Uint8Array }>;
    };
    ethereum?: any;
  }
}