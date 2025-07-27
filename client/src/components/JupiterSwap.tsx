import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { ArrowUpDown, Wallet, RefreshCw, AlertTriangle } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

interface JupiterSwapProps {
  className?: string;
}

const JupiterSwap: React.FC<JupiterSwapProps> = ({ className }) => {
  const [walletAddress, setWalletAddress] = useState<string>('');
  const [isConnected, setIsConnected] = useState(false);
  const [tokenIn, setTokenIn] = useState('So11111111111111111111111111111111111111112'); // SOL
  const [tokenOut, setTokenOut] = useState('Es9vMFrzaCERmJfrF4H2FYD4KCoNkY11McCe8BenwNYB'); // USDT
  const [amount, setAmount] = useState('0.1');
  const [isSwapping, setIsSwapping] = useState(false);
  const [swapStatus, setSwapStatus] = useState('');
  const { toast } = useToast();

  // Popular Solana tokens for selection
  const tokens = [
    { name: 'SOL', mint: 'So11111111111111111111111111111111111111112', symbol: 'SOL' },
    { name: 'USDT', mint: 'Es9vMFrzaCERmJfrF4H2FYD4KCoNkY11McCe8BenwNYB', symbol: 'USDT' },
    { name: 'USDC', mint: 'EPjFWdd5AufqSSqeM2qN1xzybapC8G4wEGGkZwyTDt1v', symbol: 'USDC' },
    { name: 'RAY', mint: '4k3Dyjzvzp8eMZWUXbBCjEvwSkkk59S5iCNLY3QrkX6R', symbol: 'RAY' },
    { name: 'SRM', mint: 'SRMuApVNdxXokk5GT7XD5cUUgXMBCoAz2LHeuAoKWRt', symbol: 'SRM' },
  ];

  useEffect(() => {
    // Check if wallet is already connected
    const savedWallet = localStorage.getItem('cowguana_wallet_address');
    if (savedWallet) {
      setWalletAddress(savedWallet);
      setIsConnected(true);
    }
  }, []);

  const connectPhantom = async () => {
    try {
      // Check if Phantom is installed
      if (!(window as any).solana || !(window as any).solana.isPhantom) {
        toast({
          title: "Phantom Not Found",
          description: "Please install Phantom wallet to use the DEX swap feature.",
          variant: "destructive",
        });
        return;
      }

      const response = await (window as any).solana.connect();
      const publicKey = response.publicKey.toString();
      
      setWalletAddress(publicKey);
      setIsConnected(true);
      localStorage.setItem('cowguana_wallet_address', publicKey);
      
      toast({
        title: "Wallet Connected",
        description: `Connected to ${publicKey.slice(0, 8)}...${publicKey.slice(-8)}`,
      });
      
      setSwapStatus(`Connected: ${publicKey.slice(0, 8)}...${publicKey.slice(-8)}`);
    } catch (error) {
      console.error('Failed to connect wallet:', error);
      const errorMessage = error instanceof Error ? error.message : 'Connection failed';
      toast({
        title: "Connection Failed",
        description: errorMessage || "Failed to connect to Phantom wallet.",
        variant: "destructive",
      });
    }
  };

  const makeSwap = async () => {
    if (!isConnected) {
      toast({
        title: "Wallet Required",
        description: "Please connect your Phantom wallet first.",
        variant: "destructive",
      });
      return;
    }

    if (!amount || parseFloat(amount) <= 0) {
      toast({
        title: "Invalid Amount",
        description: "Please enter a valid amount to swap.",
        variant: "destructive",
      });
      return;
    }

    setIsSwapping(true);
    setSwapStatus('Preparing swap...');
    
    try {
      // Get quote from Jupiter API
      const amountInLamports = Math.floor(parseFloat(amount) * 1000000000); // Convert to lamports for SOL
      
      const quoteResponse = await fetch(`https://quote-api.jup.ag/v6/quote?inputMint=${tokenIn}&outputMint=${tokenOut}&amount=${amountInLamports}&slippageBps=50`);
      
      if (!quoteResponse.ok) {
        throw new Error('Failed to get quote from Jupiter');
      }
      
      const quoteData = await quoteResponse.json();
      setSwapStatus('Quote received, preparing transaction...');
      
      // Get swap transaction
      const swapResponse = await fetch('https://quote-api.jup.ag/v6/swap', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          quoteResponse: quoteData,
          userPublicKey: walletAddress,
          wrapAndUnwrapSol: true,
        }),
      });
      
      if (!swapResponse.ok) {
        throw new Error('Failed to get swap transaction');
      }
      
      const { swapTransaction } = await swapResponse.json();
      setSwapStatus('Transaction ready, please approve in wallet...');
      
      // Deserialize and sign transaction
      const { Connection, VersionedTransaction } = await import('@solana/web3.js');
      const connection = new Connection('https://api.mainnet-beta.solana.com');
      
      // Convert base64 to Uint8Array for browser compatibility
      const swapTransactionBuf = Uint8Array.from(atob(swapTransaction), c => c.charCodeAt(0));
      const transaction = VersionedTransaction.deserialize(swapTransactionBuf);
      
      // Sign transaction with Phantom
      const signedTransaction = await (window as any).solana.signTransaction(transaction);
      
      setSwapStatus('Sending transaction...');
      
      // Send transaction
      const signature = await connection.sendTransaction(signedTransaction);
      
      setSwapStatus('Transaction sent! Confirming...');
      
      // Confirm transaction
      const confirmation = await connection.confirmTransaction(signature);
      
      if (confirmation.value.err) {
        throw new Error('Transaction failed');
      }
      
      setSwapStatus(`Swap successful! Signature: ${signature.slice(0, 8)}...`);
      
      toast({
        title: "Swap Successful",
        description: `Successfully swapped ${amount} tokens. Check your wallet for the results.`,
      });
      
    } catch (error) {
      console.error('Swap failed:', error);
      const errorMessage = error instanceof Error ? error.message : 'Unknown error occurred';
      setSwapStatus(`Swap failed: ${errorMessage}`);
      
      toast({
        title: "Swap Failed",
        description: errorMessage || "The swap transaction failed. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsSwapping(false);
    }
  };

  const swapTokens = () => {
    const temp = tokenIn;
    setTokenIn(tokenOut);
    setTokenOut(temp);
  };

  const getTokenSymbol = (mint: string) => {
    const token = tokens.find(t => t.mint === mint);
    return token ? token.symbol : mint.slice(0, 4) + '...';
  };

  return (
    <div className={className}>
      <Card className="bg-black/50 border-amber-500">
        <CardHeader>
          <CardTitle className="text-amber-400 flex items-center gap-2">
            🤠 Cowguana DEX Swap (Jupiter)
            <div className="ml-auto text-sm">
              {isConnected && (
                <span className="text-green-400">✓ Connected</span>
              )}
            </div>
          </CardTitle>
        </CardHeader>
        
        <CardContent className="space-y-4">
          {/* Wallet Connection */}
          {!isConnected ? (
            <div className="text-center p-6 border border-amber-500/30 rounded-lg bg-amber-500/5">
              <Wallet className="h-12 w-12 text-amber-400 mx-auto mb-4" />
              <h3 className="text-amber-400 font-semibold mb-2">Connect Your Wallet</h3>
              <p className="text-amber-600 text-sm mb-4">
                Connect your Phantom wallet to start swapping tokens on Solana
              </p>
              <Button 
                onClick={connectPhantom}
                className="bg-amber-600 hover:bg-amber-700 text-black"
              >
                <Wallet className="h-4 w-4 mr-2" />
                Connect Phantom
              </Button>
            </div>
          ) : (
            <>
              {/* Swap Interface */}
              <div className="space-y-4">
                {/* From Token */}
                <div className="space-y-2">
                  <Label className="text-amber-400">From</Label>
                  <div className="flex gap-2">
                    <Select value={tokenIn} onValueChange={setTokenIn}>
                      <SelectTrigger className="bg-black/50 border-amber-500/50 text-amber-300">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent className="bg-black border-amber-500">
                        {tokens.map((token) => (
                          <SelectItem key={token.mint} value={token.mint} className="text-amber-300">
                            {token.name} ({token.symbol})
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    <Input
                      type="number"
                      value={amount}
                      onChange={(e) => setAmount(e.target.value)}
                      placeholder="0.0"
                      step="0.01"
                      min="0"
                      className="bg-black/50 border-amber-500/50 text-amber-300"
                    />
                  </div>
                </div>

                {/* Swap Button */}
                <div className="flex justify-center">
                  <Button
                    onClick={swapTokens}
                    variant="outline"
                    size="sm"
                    className="border-amber-500 text-amber-400 hover:bg-amber-500/10"
                  >
                    <ArrowUpDown className="h-4 w-4" />
                  </Button>
                </div>

                {/* To Token */}
                <div className="space-y-2">
                  <Label className="text-amber-400">To</Label>
                  <Select value={tokenOut} onValueChange={setTokenOut}>
                    <SelectTrigger className="bg-black/50 border-amber-500/50 text-amber-300">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent className="bg-black border-amber-500">
                      {tokens.map((token) => (
                        <SelectItem key={token.mint} value={token.mint} className="text-amber-300">
                          {token.name} ({token.symbol})
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                {/* Swap Button */}
                <Button
                  onClick={makeSwap}
                  disabled={isSwapping || !amount || parseFloat(amount) <= 0}
                  className="w-full bg-amber-600 hover:bg-amber-700 text-black font-semibold"
                >
                  {isSwapping ? (
                    <>
                      <RefreshCw className="h-4 w-4 mr-2 animate-spin" />
                      Swapping...
                    </>
                  ) : (
                    `Swap ${getTokenSymbol(tokenIn)} → ${getTokenSymbol(tokenOut)}`
                  )}
                </Button>

                {/* Status */}
                {swapStatus && (
                  <div className="p-3 rounded-lg bg-amber-500/10 border border-amber-500/30">
                    <p className="text-amber-300 text-sm">{swapStatus}</p>
                  </div>
                )}

                {/* Warning */}
                <div className="flex items-start gap-2 p-3 rounded-lg bg-orange-500/10 border border-orange-500/30">
                  <AlertTriangle className="h-4 w-4 text-orange-400 flex-shrink-0 mt-0.5" />
                  <div className="text-orange-300 text-xs">
                    <p className="font-medium mb-1">Trading Notice:</p>
                    <p>This is a live DEX swap using Jupiter Protocol. Real SOL/tokens will be traded. Always verify amounts before confirming transactions.</p>
                  </div>
                </div>
              </div>
            </>
          )}
        </CardContent>
      </Card>
    </div>
  );
};

export default JupiterSwap;