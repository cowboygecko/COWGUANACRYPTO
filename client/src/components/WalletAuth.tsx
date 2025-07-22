import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import { Wallet, Coins, Shield, Gift } from "lucide-react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { ethers } from "ethers";
import { generateReferralCode, validateReferralCode, formatReferralDisplay } from "@shared/utils";

interface WalletAuthProps {
  onAuthSuccess: (user: any) => void;
}

export default function WalletAuth({ onAuthSuccess }: WalletAuthProps) {
  const [walletAddress, setWalletAddress] = useState("");
  const [walletType, setWalletType] = useState<"phantom" | "metamask" | "xumm">("phantom");
  const [displayName, setDisplayName] = useState("");
  const [referralCode, setReferralCode] = useState("");
  const [referredBy, setReferredBy] = useState<string | null>(null);
  const [referrerInfo, setReferrerInfo] = useState<any>(null);
  const [connecting, setConnecting] = useState(false);
  const { toast } = useToast();
  const queryClient = useQueryClient();

  // Detect referral code from URL on component mount
  useEffect(() => {
    const urlParams = new URLSearchParams(window.location.search);
    const refFromUrl = urlParams.get('ref');
    if (refFromUrl) {
      setReferredBy(refFromUrl);
      validateReferralFromUrl(refFromUrl);
    }
  }, []);

  const validateReferralFromUrl = async (code: string) => {
    try {
      const response = await fetch(`/api/referral/validate/${code}`);
      if (response.ok) {
        const data = await response.json();
        if (data.valid) {
          setReferrerInfo(data);
          toast({
            title: "Referral Code Detected!",
            description: `You were referred by ${data.referrerUsername || 'a fellow cowboy'}`,
          });
        } else {
          setReferredBy(null);
        }
      }
    } catch (error) {
      console.error('Failed to validate referral code from URL:', error);
      setReferredBy(null);
    }
  };

  const walletAuthMutation = useMutation({
    mutationFn: async (data: { walletAddress: string; walletType: string; displayName?: string; referralCode?: string }) => {
      const response = await fetch("/api/save-user", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          wallet: data.walletAddress,
          chain: data.walletType === 'phantom' ? 'solana' : data.walletType === 'metamask' ? 'evm' : 'xrp',
          referredBy: referredBy,
          myRefCode: generateReferralCode(data.walletAddress)
        }),
      });
      if (!response.ok) throw new Error('Authentication failed');
      return response.json();
    },
    onSuccess: (response) => {
      toast({
        title: "Authentication Successful",
        description: "Welcome to Cowguana!",
      });
      onAuthSuccess(response.user);
      queryClient.invalidateQueries({ queryKey: ["/api/users/me"] });
    },
    onError: (error: any) => {
      toast({
        title: "Authentication Failed",
        description: error.message || "Failed to authenticate with wallet",
        variant: "destructive",
      });
    },
  });

  const connectPhantomWallet = async () => {
    setConnecting(true);
    try {
      // Check if Phantom wallet is installed
      if (typeof window !== "undefined" && "solana" in window) {
        const solana = (window as any).solana;
        
        if (solana.isPhantom) {
          // Connect to Phantom wallet
          const response = await solana.connect();
          const address = response.publicKey.toString();
          
          setWalletAddress(address);
          setWalletType("phantom");
          
          // Auto-authenticate with the connected wallet including referral code
          walletAuthMutation.mutate({
            walletAddress: address,
            walletType: "phantom",
            displayName: displayName || undefined,
            referralCode: referredBy || undefined,
          });
        } else {
          toast({
            title: "Phantom Wallet Not Found",
            description: "Please install Phantom wallet extension",
            variant: "destructive",
          });
        }
      } else {
        toast({
          title: "Phantom Wallet Not Found",
          description: "Please install Phantom wallet extension",
          variant: "destructive",
        });
      }
    } catch (error) {
      toast({
        title: "Connection Failed",
        description: "Failed to connect to Phantom wallet",
        variant: "destructive",
      });
    } finally {
      setConnecting(false);
    }
  };

  const connectMetaMaskWallet = async () => {
    setConnecting(true);
    try {
      if (typeof window !== "undefined" && window.ethereum) {
        const provider = new ethers.BrowserProvider(window.ethereum);
        await provider.send("eth_requestAccounts", []);
        const signer = await provider.getSigner();
        const address = await signer.getAddress();
        
        setWalletAddress(address);
        setWalletType("metamask");
        
        // Auto-authenticate with the connected wallet including referral code
        walletAuthMutation.mutate({
          walletAddress: address,
          walletType: "metamask",
          displayName: displayName || undefined,
          referralCode: referredBy || undefined,
        });
      } else {
        toast({
          title: "MetaMask Not Found",
          description: "Please install MetaMask wallet extension",
          variant: "destructive",
        });
      }
    } catch (error) {
      toast({
        title: "Connection Failed",
        description: "Failed to connect to MetaMask wallet",
        variant: "destructive",
      });
    } finally {
      setConnecting(false);
    }
  };

  const connectXummWallet = () => {
    toast({
      title: "XUMM Connection",
      description: "Enter your XRP wallet address manually below, or use XUMM app to get your address",
    });
    setWalletType("xumm");
  };

  const handleManualAuth = () => {
    if (!walletAddress.trim()) {
      toast({
        title: "Wallet Address Required",
        description: "Please enter your wallet address",
        variant: "destructive",
      });
      return;
    }

    walletAuthMutation.mutate({
      walletAddress: walletAddress.trim(),
      walletType,
      displayName: displayName || undefined,
      referralCode: referredBy || undefined,
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-900 via-red-900 to-yellow-800 flex items-center justify-center p-4">
      <Card className="w-full max-w-md bg-amber-50 border-amber-200">
        <CardHeader className="text-center">
          <CardTitle className="flex items-center justify-center gap-2 text-2xl font-western text-amber-900">
            <Wallet className="h-6 w-6" />
            Cowguana Login
          </CardTitle>
          <CardDescription className="text-amber-700">
            Connect your wallet to start trading on the frontier
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Referral Status Display */}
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
          
          {/* Quick Connect Buttons */}
          <div className="space-y-3">
            <Button
              onClick={connectPhantomWallet}
              disabled={connecting || walletAuthMutation.isPending}
              className="w-full bg-purple-600 hover:bg-purple-700 text-white"
            >
              <Wallet className="h-4 w-4 mr-2" />
              {connecting && walletType === "phantom" ? "Connecting..." : "Connect Phantom (SOL)"}
            </Button>
            
            <Button
              onClick={connectMetaMaskWallet}
              disabled={connecting || walletAuthMutation.isPending}
              className="w-full bg-orange-600 hover:bg-orange-700 text-white"
            >
              <Shield className="h-4 w-4 mr-2" />
              {connecting && walletType === "metamask" ? "Connecting..." : "Connect MetaMask (USDT)"}
            </Button>
            
            <Button
              onClick={connectXummWallet}
              disabled={connecting || walletAuthMutation.isPending}
              className="w-full bg-blue-600 hover:bg-blue-700 text-white"
            >
              <Coins className="h-4 w-4 mr-2" />
              Connect XUMM (XRP)
            </Button>
            
            <p className="text-xs text-amber-600 text-center">
              Choose your preferred wallet to get started
            </p>
          </div>

          <div className="relative">
            <div className="absolute inset-0 flex items-center">
              <span className="w-full border-t border-amber-300" />
            </div>
            <div className="relative flex justify-center text-xs uppercase">
              <span className="bg-amber-50 px-2 text-amber-600">Or enter manually</span>
            </div>
          </div>

          {/* Manual Wallet Input */}
          <div className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="displayName">Display Name (Optional)</Label>
              <Input
                id="displayName"
                placeholder="Enter your display name"
                value={displayName}
                onChange={(e) => setDisplayName(e.target.value)}
                className="bg-white border-amber-300 focus:border-amber-500"
              />
            </div>

            <div className="space-y-2">
              <Label>Wallet Type</Label>
              <div className="grid grid-cols-3 gap-2">
                <Button
                  type="button"
                  variant={walletType === "phantom" ? "default" : "outline"}
                  onClick={() => setWalletType("phantom")}
                  className="text-xs"
                >
                  <Wallet className="h-3 w-3 mr-1" />
                  Phantom
                </Button>
                <Button
                  type="button"
                  variant={walletType === "metamask" ? "default" : "outline"}
                  onClick={() => setWalletType("metamask")}
                  className="text-xs"
                >
                  <Shield className="h-3 w-3 mr-1" />
                  MetaMask
                </Button>
                <Button
                  type="button"
                  variant={walletType === "xumm" ? "default" : "outline"}
                  onClick={() => setWalletType("xumm")}
                  className="text-xs"
                >
                  <Coins className="h-3 w-3 mr-1" />
                  XUMM
                </Button>
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="walletAddress">Wallet Address</Label>
              <Input
                id="walletAddress"
                placeholder={
                  walletType === "phantom"
                    ? "Enter your Phantom wallet address"
                    : walletType === "metamask"
                    ? "Enter your MetaMask wallet address (0x...)"
                    : "Enter your XRP wallet address"
                }
                value={walletAddress}
                onChange={(e) => setWalletAddress(e.target.value)}
                className="bg-white border-amber-300 focus:border-amber-500"
              />
            </div>

            <Button
              onClick={handleManualAuth}
              disabled={walletAuthMutation.isPending}
              className="w-full bg-amber-600 hover:bg-amber-700 text-white"
            >
              {walletAuthMutation.isPending ? "Authenticating..." : "Login with Wallet"}
            </Button>
          </div>

          <Alert className="bg-amber-100 border-amber-300">
            <AlertDescription className="text-amber-800">
              <strong>Multi-Wallet Support:</strong>
              <br />• Phantom: SOL trading with derivatives
              <br />• MetaMask: USDT trading & liquidity
              <br />• XUMM: XRP trading & NFT minting
              <br />New accounts created automatically on first login.
            </AlertDescription>
          </Alert>
        </CardContent>
      </Card>
    </div>
  );
}