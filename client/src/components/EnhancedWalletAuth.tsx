import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";
import { Wallet, Shield, Coins, Gift, Loader2 } from "lucide-react";
import { useMutation } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { useWallet } from "./WalletAdapter";
import { generateReferralCode, formatReferralDisplay } from "@shared/utils";

interface WalletAuthData {
  walletAddress: string;
  walletType: "phantom" | "metamask" | "xumm";
  displayName?: string;
  referralCode?: string;
}

interface ReferrerInfo {
  referrerUsername: string;
  referrerWallet: string;
}

export default function EnhancedWalletAuth() {
  const { toast } = useToast();
  const wallet = useWallet();
  const [displayName, setDisplayName] = useState("");
  const [manualAddress, setManualAddress] = useState("");
  const [referredBy, setReferredBy] = useState<string | null>(null);
  const [referrerInfo, setReferrerInfo] = useState<ReferrerInfo | null>(null);

  // Enhanced wallet authentication with multiple wallet support
  const walletAuthMutation = useMutation({
    mutationFn: async (data: WalletAuthData) => {
      const response = await fetch("/api/users/wallet-auth", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!response.ok) {
        throw new Error("Authentication failed");
      }
      return response.json();
    },
    onSuccess: (data) => {
      toast({
        title: "Authentication Successful",
        description: `Welcome ${data.user.username}! Your account is ready.`,
      });
      
      // Redirect to main app
      window.location.href = "/";
    },
    onError: (error: any) => {
      toast({
        title: "Authentication Failed",
        description: error.message || "Failed to authenticate with wallet",
        variant: "destructive",
      });
    },
  });

  // Check for referral code in URL on component mount
  useEffect(() => {
    const urlParams = new URLSearchParams(window.location.search);
    const refCode = urlParams.get('ref');
    
    if (refCode) {
      setReferredBy(refCode);
      
      // Validate referral code and get referrer info
      fetch(`/api/referral/validate/${refCode}`)
        .then(response => response.json())
        .then(data => {
          if (data.valid) {
            setReferrerInfo({
              referrerUsername: data.referrerUsername,
              referrerWallet: data.referrerWallet || 'Unknown'
            });
            
            toast({
              title: "Referral Code Detected",
              description: `You were referred by ${data.referrerUsername}`,
            });
          }
        })
        .catch(error => {
          console.error('Failed to validate referral code:', error);
        });
    }
  }, []);

  const handleWalletConnect = async (walletType: "phantom" | "metamask" | "xumm") => {
    try {
      await wallet.connect(walletType);
      
      // Once connected, authenticate with the server
      if (wallet.address) {
        walletAuthMutation.mutate({
          walletAddress: wallet.address,
          walletType: walletType,
          displayName: displayName || undefined,
          referralCode: referredBy || undefined,
        });
      }
    } catch (error: any) {
      toast({
        title: "Connection Failed",
        description: error.message || `Failed to connect to ${walletType}`,
        variant: "destructive",
      });
    }
  };

  const handleManualAuth = () => {
    if (!manualAddress.trim()) {
      toast({
        title: "Wallet Address Required",
        description: "Please enter your wallet address",
        variant: "destructive",
      });
      return;
    }

    // Determine wallet type from address format
    let walletType: "phantom" | "metamask" | "xumm" = "phantom";
    if (manualAddress.startsWith('0x')) {
      walletType = "metamask";
    } else if (manualAddress.startsWith('r') && manualAddress.length === 34) {
      walletType = "xumm";
    }

    walletAuthMutation.mutate({
      walletAddress: manualAddress.trim(),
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
            Cowguana Enhanced Login
          </CardTitle>
          <CardDescription className="text-amber-700">
            Connect your crypto wallet to access advanced trading features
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

          {/* Wallet Status */}
          {wallet.connected && (
            <Alert className="bg-blue-50 border-blue-200">
              <Wallet className="h-4 w-4" />
              <AlertDescription>
                <div className="space-y-1">
                  <div className="flex items-center justify-between">
                    <span className="text-blue-800">Connected to {wallet.walletType}</span>
                    <Badge variant="secondary">{wallet.address?.slice(0, 8)}...{wallet.address?.slice(-8)}</Badge>
                  </div>
                  <div className="text-sm text-blue-600">
                    Balance: {wallet.balance.toFixed(4)} {wallet.walletType === 'phantom' ? 'SOL' : wallet.walletType === 'metamask' ? 'ETH' : 'XRP'}
                  </div>
                </div>
              </AlertDescription>
            </Alert>
          )}

          {/* Enhanced Wallet Connection Buttons */}
          <div className="space-y-3">
            <Button
              onClick={() => handleWalletConnect("phantom")}
              disabled={wallet.connecting || walletAuthMutation.isPending}
              className="w-full bg-purple-600 hover:bg-purple-700 text-white relative"
            >
              {wallet.connecting && wallet.walletType === "phantom" ? (
                <Loader2 className="h-4 w-4 mr-2 animate-spin" />
              ) : (
                <Wallet className="h-4 w-4 mr-2" />
              )}
              {wallet.connecting && wallet.walletType === "phantom" ? "Connecting..." : "Connect Phantom (SOL)"}
              {window.solana?.isPhantom && (
                <Badge variant="secondary" className="absolute right-2 bg-purple-100 text-purple-800">
                  Detected
                </Badge>
              )}
            </Button>
            
            <Button
              onClick={() => handleWalletConnect("metamask")}
              disabled={wallet.connecting || walletAuthMutation.isPending}
              className="w-full bg-orange-600 hover:bg-orange-700 text-white relative"
            >
              {wallet.connecting && wallet.walletType === "metamask" ? (
                <Loader2 className="h-4 w-4 mr-2 animate-spin" />
              ) : (
                <Shield className="h-4 w-4 mr-2" />
              )}
              {wallet.connecting && wallet.walletType === "metamask" ? "Connecting..." : "Connect MetaMask (ETH/USDT)"}
              {window.ethereum && (
                <Badge variant="secondary" className="absolute right-2 bg-orange-100 text-orange-800">
                  Detected
                </Badge>
              )}
            </Button>
            
            <Button
              onClick={() => handleWalletConnect("xumm")}
              disabled={wallet.connecting || walletAuthMutation.isPending}
              className="w-full bg-blue-600 hover:bg-blue-700 text-white"
            >
              <Coins className="h-4 w-4 mr-2" />
              Connect XUMM (XRP)
            </Button>
          </div>

          {/* Manual Address Entry */}
          <div className="space-y-4 border-t pt-4">
            <div className="text-center text-sm text-amber-700">
              Or enter your wallet address manually
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="displayName">Display Name (Optional)</Label>
              <Input
                id="displayName"
                placeholder="Enter display name"
                value={displayName}
                onChange={(e) => setDisplayName(e.target.value)}
              />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="walletAddress">Wallet Address</Label>
              <Input
                id="walletAddress"
                placeholder="Enter your wallet address"
                value={manualAddress}
                onChange={(e) => setManualAddress(e.target.value)}
              />
              <div className="text-xs text-gray-600">
                Supports: Phantom (SOL), MetaMask (0x...), XUMM (r...)
              </div>
            </div>

            <Button
              onClick={handleManualAuth}
              disabled={walletAuthMutation.isPending}
              className="w-full bg-amber-600 hover:bg-amber-700 text-white"
            >
              {walletAuthMutation.isPending ? (
                <Loader2 className="h-4 w-4 mr-2 animate-spin" />
              ) : (
                <Wallet className="h-4 w-4 mr-2" />
              )}
              {walletAuthMutation.isPending ? "Authenticating..." : "Login with Manual Address"}
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}