import React from 'react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger
} from '@/components/ui/dropdown-menu';
import { User, LogOut, Menu } from 'lucide-react';
import { useAuth } from '@/contexts/AuthContext';
import { useToast } from '@/hooks/use-toast';

interface HeaderProps {
  toggleSidebar: () => void;
}

const Header: React.FC<HeaderProps> = ({ toggleSidebar }) => {
  const { user, logout } = useAuth();
  const { toast } = useToast();

  const handleLogout = async () => {
    try {
      await logout();
      toast({
        title: "Logged Out",
        description: "Successfully logged out of your account",
      });
    } catch (error) {
      toast({
        title: "Logout Failed",
        description: "Failed to logout",
        variant: "destructive",
      });
    }
  };

  return (
    <header className="bg-gradient-to-r from-gray-900 via-red-950 to-gray-900 shadow-2xl border-b-4 border-amber-600">
      <div className="container mx-auto px-6 py-4 flex justify-between items-center">
        <div className="flex items-center">
          {/* Logo */}
          <div className="h-14 w-14 bg-gradient-to-br from-red-800 to-amber-700 rounded-full flex items-center justify-center border-3 border-amber-500 shadow-2xl">
            <i className="fas fa-hat-cowboy text-white text-3xl"></i>
          </div>
          <div className="ml-3">
            <h1 className="text-4xl font-western text-amber-200 font-black tracking-wider">COWGUANA</h1>
            <div className="flex items-center space-x-2">
              <p className="text-sm text-red-500 font-black uppercase">⚔️ WARRIOR TRADING ⚔️</p>
              <p className="text-sm text-amber-400 font-bold animate-pulse">🔥 MOVIE INCOMING!</p>
              <p className="text-sm text-orange-400 font-bold animate-pulse">💀 NFTs LIVE!</p>
              <p className="text-sm text-amber-300 font-bold">💪 @cowboygecko</p>
            </div>
          </div>
        </div>
        
        <div className="hidden md:flex items-center space-x-4">
          {/* User account dropdown */}
          {user && (
            <>
              <div className="flex items-center space-x-3">
                <Badge variant="outline" className="bg-amber-100 text-amber-800 border-amber-300">
                  {user.walletType === 'phantom' ? '👻 Phantom' : 
                   user.walletType === 'metamask' ? '🦊 MetaMask' : 
                   '💰 XRP'} Wallet
                </Badge>
                <div className="text-right">
                  <p className="text-sm font-bold text-foreground">{user.displayName || user.username}</p>
                  <p className="text-xs text-muted-foreground">
                    {user.walletAddress.slice(0, 6)}...{user.walletAddress.slice(-4)}
                  </p>
                </div>
              </div>
              
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="outline" size="sm" className="flex items-center space-x-2">
                    <User className="h-4 w-4" />
                    <span>Account</span>
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-64">
                  <DropdownMenuLabel>Account Details</DropdownMenuLabel>
                  <DropdownMenuSeparator />
                  <div className="p-2 space-y-2">
                    <div className="flex justify-between">
                      <span className="text-sm text-muted-foreground">SOL Balance:</span>
                      <span className="text-sm font-medium">{user.solBalance.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-muted-foreground">XRP Balance:</span>
                      <span className="text-sm font-medium">{user.xrpBalance.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-muted-foreground">USDT Balance:</span>
                      <span className="text-sm font-medium">{user.usdtBalance.toFixed(2)}</span>
                    </div>
                  </div>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem onClick={handleLogout} className="text-red-600">
                    <LogOut className="mr-2 h-4 w-4" />
                    Logout
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </>
          )}
        </div>
        
        {/* Mobile menu button */}
        <Button 
          variant="ghost" 
          className="md:hidden"
          onClick={toggleSidebar}
        >
          <Menu className="h-6 w-6" />
        </Button>
      </div>
    </header>
  );
};

export default Header;