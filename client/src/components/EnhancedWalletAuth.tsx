import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Wallet, AlertCircle, CheckCircle2, User, Key, ExternalLink } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import IntegratedChat from './IntegratedChat';

declare global {
  interface Window {
    solana?: any;
    ethereum?: any;
    xrp?: any;
  }
}

interface EnhancedWalletAuthProps {
  onAuthSuccess: (userData: any) => void;
}

const EnhancedWalletAuth: React.FC<EnhancedWalletAuthProps> = ({ onAuthSuccess }) => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [walletAddress, setWalletAddress] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [connectedWallet, setConnectedWallet] = useState<{
    address: string;
    type: string;
  } | null>(null);
  const [showManualEntry, setShowManualEntry] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const { toast } = useToast();

  useEffect(() => {
    // Check for existing session
    const savedUser = localStorage.getItem('cowguana_user');
    const savedWallet = localStorage.getItem('cowguana_wallet');
    
    if (savedUser) {
      setUsername(savedUser);
      setIsAuthenticated(true);
    }
    
    if (savedWallet) {
      const walletType = localStorage.getItem('cowguana_wallet_type') || 'unknown';
      setConnectedWallet({
        address: savedWallet,
        type: walletType
      });
    }
  }, []);

  const handleLogin = async () => {
    if (!username.trim() || !password.trim()) {
      toast({
        title: "Missing Information",
        description: "Please enter both username and password, partner!",
        variant: "destructive",
      });
      return;
    }

    setIsLoading(true);
    
    try {
      // Simulate authentication
      localStorage.setItem('cowguana_user', username);
      localStorage.setItem('cowguana_pass', password);
      localStorage.setItem('cowguana_login_time', new Date().toISOString());
      
      setIsAuthenticated(true);
      
      const userData = {
        username,
        wallet: connectedWallet?.address,
        walletType: connectedWallet?.type,
        loginTime: new Date().toISOString()
      };
      
      onAuthSuccess(userData);
      
      toast({
        title: "Welcome to the Frontier!",
        description: `Howdy ${username}! You're ready to ride into the trading frontier!`,
      });
      
    } catch (error) {
      toast({
        title: "Authentication Failed",
        description: "Something went wrong, partner. Try again!",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const connectPhantom = async () => {
    if (typeof window.solana !== 'undefined' && window.solana.isPhantom) {
      try {
        setIsLoading(true);
        const response = await window.solana.connect();
        const publicKey = response.publicKey.toString();
        
        setConnectedWallet({
          address: publicKey,
          type: 'phantom'
        });
        
        localStorage.setItem('cowguana_wallet', publicKey);
        localStorage.setItem('cowguana_wallet_type', 'phantom');
        
        toast({
          title: "Phantom Connected!",
          description: `Wallet connected: ${publicKey.substring(0, 8)}...${publicKey.slice(-4)}`,
        });
        
      } catch (error) {
        toast({
          title: "Connection Failed",
          description: "Failed to connect Phantom wallet. Please try again!",
          variant: "destructive",
        });
      } finally {
        setIsLoading(false);
      }
    } else {
      toast({
        title: "Phantom Not Found",
        description: "Phantom wallet not detected. Please install it first!",
        variant: "destructive",
      });
    }
  };

  const connectMetaMask = async () => {
    if (typeof window.ethereum !== 'undefined') {
      try {
        setIsLoading(true);
        const accounts = await window.ethereum.request({ method: 'eth_requestAccounts' });
        const account = accounts[0];
        
        setConnectedWallet({
          address: account,
          type: 'metamask'
        });
        
        localStorage.setItem('cowguana_wallet', account);
        localStorage.setItem('cowguana_wallet_type', 'metamask');
        
        toast({
          title: "MetaMask Connected!",
          description: `Wallet connected: ${account.substring(0, 8)}...${account.slice(-4)}`,
        });
        
      } catch (error) {
        toast({
          title: "Connection Failed",
          description: "Failed to connect MetaMask. Please try again!",
          variant: "destructive",
        });
      } finally {
        setIsLoading(false);
      }
    } else {
      toast({
        title: "MetaMask Not Found",
        description: "MetaMask not detected. Please install it first!",
        variant: "destructive",
      });
    }
  };

  const connectXUMM = () => {
    toast({
      title: "Coming Soon",
      description: "XUMM integration is coming soon! Use manual entry for XRP addresses.",
      variant: "default",
    });
  };

  const handleManualWallet = () => {
    if (!walletAddress.trim()) {
      toast({
        title: "Empty Address",
        description: "Please enter a wallet address, partner!",
        variant: "destructive",
      });
      return;
    }

    if (walletAddress.length < 32) {
      toast({
        title: "Invalid Address",
        description: "That doesn't look like a valid wallet address!",
        variant: "destructive",
      });
      return;
    }

    setConnectedWallet({
      address: walletAddress,
      type: 'manual'
    });
    
    localStorage.setItem('cowguana_wallet', walletAddress);
    localStorage.setItem('cowguana_wallet_type', 'manual');
    
    toast({
      title: "Wallet Linked!",
      description: `Address linked: ${walletAddress.substring(0, 8)}...${walletAddress.slice(-4)}`,
    });
    
    setWalletAddress('');
    setShowManualEntry(false);
  };

  const disconnectWallet = () => {
    setConnectedWallet(null);
    localStorage.removeItem('cowguana_wallet');
    localStorage.removeItem('cowguana_wallet_type');
    
    toast({
      title: "Wallet Disconnected",
      description: "Your wallet has been disconnected.",
    });
  };

  const logout = () => {
    setIsAuthenticated(false);
    setUsername('');
    setPassword('');
    localStorage.removeItem('cowguana_user');
    localStorage.removeItem('cowguana_pass');
    localStorage.removeItem('cowguana_login_time');
    
    toast({
      title: "Logged Out",
      description: "You've been logged out. Safe travels, partner!",
    });
  };

  if (isAuthenticated) {
    return (
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 max-w-6xl mx-auto">
        {/* User Info Card */}
        <Card className="bg-black/50 border-amber-500">
          <CardHeader>
            <CardTitle className="text-amber-400 flex items-center gap-2">
              <User className="h-5 w-5" />
              Welcome Back, {username}!
            </CardTitle>
            <CardDescription className="text-amber-600">
              You're all set for the frontier adventure
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {connectedWallet && (
              <div className="p-4 bg-green-500/10 border border-green-500/30 rounded-lg">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="font-semibold text-green-400">
                      Wallet Connected ({connectedWallet.type.toUpperCase()})
                    </div>
                    <div className="text-sm text-green-300 font-mono">
                      {connectedWallet.address.substring(0, 8)}...{connectedWallet.address.slice(-4)}
                    </div>
                  </div>
                  <Button
                    onClick={disconnectWallet}
                    variant="outline"
                    size="sm"
                    className="border-red-500 text-red-400 hover:bg-red-500/10"
                  >
                    Disconnect
                  </Button>
                </div>
              </div>
            )}
            
            <div className="p-4 bg-amber-500/10 border border-amber-500/30 rounded-lg">
              <div className="text-amber-400 font-semibold mb-2">Community Profit Wallet:</div>
              <div className="text-xs text-amber-300 font-mono break-all bg-black/30 p-2 rounded">
                9WzDXwBbmkg8ZTbNMqUxvQRAyrZzDsGYdLVL9zYtAWWM
              </div>
              <div className="text-xs text-green-400 mt-2">
                ✅ All trading profits go to this community wallet
              </div>
            </div>
            
            <div className="flex gap-2">
              <Button
                onClick={() => window.open('/cowguana-login.html', '_blank')}
                className="flex-1 bg-amber-600 hover:bg-amber-700"
              >
                <ExternalLink className="h-4 w-4 mr-2" />
                Full Login Page
              </Button>
              <Button
                onClick={logout}
                variant="outline"
                className="border-red-500 text-red-400 hover:bg-red-500/10"
              >
                Logout
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Integrated Chat */}
        <IntegratedChat username={username} isAuthenticated={isAuthenticated} isAdmin={username === 'admin' || username === 'sheriff'} />
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 max-w-6xl mx-auto">
      {/* Login Card */}
      <Card className="bg-black/50 border-amber-500">
        <CardHeader>
          <CardTitle className="text-amber-400 flex items-center gap-2">
            <User className="h-5 w-5" />
            Cowboy Login
          </CardTitle>
          <CardDescription className="text-amber-600">
            Enter the frontier trading platform
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="username" className="text-amber-300">Username</Label>
            <Input
              id="username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="Enter your cowboy name"
              className="bg-black/50 border-amber-500/50 text-amber-300"
            />
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="password" className="text-amber-300">Password</Label>
            <Input
              id="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter your secret code"
              className="bg-black/50 border-amber-500/50 text-amber-300"
            />
          </div>

          <Button
            onClick={handleLogin}
            disabled={isLoading}
            className="w-full bg-amber-600 hover:bg-amber-700"
          >
            {isLoading ? 'Riding In...' : '🤠 Ride Into Town'}
          </Button>

          {/* Wallet Connection Section */}
          <div className="border-t border-amber-500/30 pt-4">
            <Label className="text-amber-300 mb-3 block">Connect Your Wallet</Label>
            
            {connectedWallet ? (
              <div className="p-3 bg-green-500/10 border border-green-500/30 rounded-lg">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-green-400 font-semibold">
                      {connectedWallet.type.toUpperCase()} Connected
                    </div>
                    <div className="text-sm text-green-300 font-mono">
                      {connectedWallet.address.substring(0, 8)}...{connectedWallet.address.slice(-4)}
                    </div>
                  </div>
                  <Button
                    onClick={disconnectWallet}
                    variant="outline"
                    size="sm"
                    className="border-red-500 text-red-400"
                  >
                    Disconnect
                  </Button>
                </div>
              </div>
            ) : (
              <>
                <div className="grid grid-cols-2 gap-2 mb-3">
                  <Button
                    onClick={connectPhantom}
                    disabled={isLoading}
                    variant="outline"
                    className="border-purple-500 text-purple-400 hover:bg-purple-500/10"
                  >
                    👻 Phantom
                  </Button>
                  <Button
                    onClick={connectMetaMask}
                    disabled={isLoading}
                    variant="outline"
                    className="border-orange-500 text-orange-400 hover:bg-orange-500/10"
                  >
                    🦊 MetaMask
                  </Button>
                  <Button
                    onClick={connectXUMM}
                    disabled={isLoading}
                    variant="outline"
                    className="border-blue-500 text-blue-400 hover:bg-blue-500/10"
                  >
                    🔷 XUMM
                  </Button>
                  <Button
                    onClick={() => setShowManualEntry(!showManualEntry)}
                    variant="outline"
                    className="border-gray-500 text-gray-400 hover:bg-gray-500/10"
                  >
                    ✍️ Manual
                  </Button>
                </div>

                {showManualEntry && (
                  <div className="space-y-2">
                    <Input
                      value={walletAddress}
                      onChange={(e) => setWalletAddress(e.target.value)}
                      placeholder="Paste wallet address (SOL/XRP/ETH)"
                      className="bg-black/50 border-amber-500/50 text-amber-300"
                    />
                    <Button
                      onClick={handleManualWallet}
                      className="w-full bg-amber-600 hover:bg-amber-700"
                    >
                      🔗 Link Wallet
                    </Button>
                  </div>
                )}
              </>
            )}
          </div>

          <div className="text-center">
            <Button
              onClick={() => window.open('/cowguana-login.html', '_blank')}
              variant="outline"
              className="border-amber-500 text-amber-400 hover:bg-amber-500/10"
            >
              <ExternalLink className="h-4 w-4 mr-2" />
              Full Login Experience
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Chat Preview */}
      <IntegratedChat username={username} isAuthenticated={false} isAdmin={false} />
    </div>
  );
};

export default EnhancedWalletAuth;