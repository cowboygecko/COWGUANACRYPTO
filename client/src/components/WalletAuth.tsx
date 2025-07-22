import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Wallet, Coins } from "lucide-react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";

interface WalletAuthProps {
  onAuthSuccess: (user: any) => void;
}

export default function WalletAuth({ onAuthSuccess }: WalletAuthProps) {
  const [walletAddress, setWalletAddress] = useState("");
  const [walletType, setWalletType] = useState<"phantom" | "xrp">("phantom");
  const [displayName, setDisplayName] = useState("");
  const [connecting, setConnecting] = useState(false);
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const walletAuthMutation = useMutation({
    mutationFn: async (data: { walletAddress: string; walletType: string; displayName?: string }) =>
      apiRequest("/api/users/wallet-auth", {
        method: "POST",
        body: JSON.stringify(data),
      }),
    onSuccess: (response) => {
      toast({
        title: "Authentication Successful",
        description: response.message || "Welcome to Cowguana!",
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
          
          // Auto-authenticate with the connected wallet
          walletAuthMutation.mutate({
            walletAddress: address,
            walletType: "phantom",
            displayName: displayName || undefined,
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
          {/* Phantom Wallet Quick Connect */}
          <div className="space-y-2">
            <Button
              onClick={connectPhantomWallet}
              disabled={connecting || walletAuthMutation.isPending}
              className="w-full bg-purple-600 hover:bg-purple-700 text-white"
            >
              {connecting ? "Connecting..." : "Connect Phantom Wallet"}
            </Button>
            <p className="text-xs text-amber-600 text-center">
              Recommended: Auto-connect with Phantom wallet extension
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
              <div className="flex gap-2">
                <Button
                  type="button"
                  variant={walletType === "phantom" ? "default" : "outline"}
                  onClick={() => setWalletType("phantom")}
                  className="flex-1"
                >
                  Phantom (SOL)
                </Button>
                <Button
                  type="button"
                  variant={walletType === "xrp" ? "default" : "outline"}
                  onClick={() => setWalletType("xrp")}
                  className="flex-1"
                >
                  <Coins className="h-4 w-4 mr-1" />
                  XRP Wallet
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
              <strong>New to Cowguana?</strong> Your wallet address serves as your account. 
              If this is your first time, we'll create a new account for you automatically.
            </AlertDescription>
          </Alert>
        </CardContent>
      </Card>
    </div>
  );
}