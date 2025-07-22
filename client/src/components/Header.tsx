import React from 'react';
import { Button } from '@/components/ui/button';
import { 
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger
} from '@/components/ui/dropdown-menu';
import { useWallet } from '@/contexts/WalletContext';
import { formatTokenAddress } from '@/lib/utils';


interface HeaderProps {
  toggleSidebar: () => void;
}

const Header: React.FC<HeaderProps> = ({ toggleSidebar }) => {
  const { isConnected, walletAddress, balance, connect, disconnect } = useWallet();

  return (
    <header className="bg-background shadow-lg border-b border-border">
      <div className="container mx-auto px-6 py-4 flex justify-between items-center">
        <div className="flex items-center">
          {/* Logo */}
          <div className="h-12 w-12 bg-secondary rounded-full flex items-center justify-center border-2 border-[#00ffa3]">
            <i className="fas fa-hat-cowboy text-black text-2xl"></i>
          </div>
          <div className="ml-3">
            <h1 className="text-3xl font-western text-foreground">Cowguana</h1>
            <div className="flex items-center space-x-2">
              <p className="text-xs text-[#00ffa3] font-bold">WEEX-Style Pro Trading</p>
              <p className="text-xs text-[#ff6b35] font-semibold animate-pulse">🎬 Movie Soon!</p>
            </div>
          </div>
        </div>
        
        <div className="hidden md:flex items-center space-x-4">
          {/* Wallet connection button */}
          <Button 
            variant="default" 
            className="bg-secondary text-secondary-foreground hover:bg-[#00cc88] font-bold py-3 px-6 rounded-xl text-lg transition duration-300"
            onClick={async () => {
              if (isConnected) {
                disconnect();
              } else {
                // Try to connect to Phantom wallet if available
                if ((window as any).solana?.isPhantom) {
                  try {
                    const resp = await (window as any).solana.connect();
                    const realAddress = resp.publicKey.toString();
                    await connect(realAddress);
                  } catch (error) {
                    console.error('Phantom connection failed:', error);
                    await connect(); // Fallback to mock connection
                  }
                } else {
                  await connect(); // Use mock connection if Phantom not available
                }
              }
            }}
          >
            <i className="fas fa-wallet mr-2"></i>
            <span>
              {isConnected ? formatTokenAddress(walletAddress || '') : 'Connect Wallet (Real SOL/XRP/USDT)'}
            </span>
          </Button>
          
          {/* User menu */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline" className="bg-neutral/20 text-neutral hover:bg-neutral/30">
                <i className="fas fa-user-circle text-xl"></i>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent>
              <DropdownMenuLabel>My Account</DropdownMenuLabel>
              <DropdownMenuSeparator />
              {isConnected && (
                <>
                  <DropdownMenuItem>
                    <i className="fas fa-coins mr-2"></i>
                    Balance: {balance.toFixed(2)} SOL
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                </>
              )}
              <DropdownMenuItem>
                <i className="fas fa-chart-line mr-2"></i>
                My Positions
              </DropdownMenuItem>
              <DropdownMenuItem>
                <i className="fas fa-history mr-2"></i>
                Transaction History
              </DropdownMenuItem>
              <DropdownMenuItem>
                <i className="fas fa-cog mr-2"></i>
                Settings
              </DropdownMenuItem>
              {isConnected && (
                <DropdownMenuItem onClick={disconnect}>
                  <i className="fas fa-sign-out-alt mr-2"></i>
                  Disconnect Wallet
                </DropdownMenuItem>
              )}
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
        
        {/* Mobile menu button */}
        <Button 
          variant="ghost" 
          size="icon" 
          className="md:hidden text-secondary text-2xl" 
          onClick={toggleSidebar}
        >
          <i className="fas fa-bars"></i>
        </Button>
      </div>
    </header>
  );
};

export default Header;
