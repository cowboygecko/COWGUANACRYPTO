import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';

// Define the window interface with Phantom
interface WindowWithPhantom extends Window {
  phantom?: {
    solana?: {
      isPhantom: boolean;
      connect: () => Promise<{ publicKey: { toString: () => string } }>;
      disconnect: () => Promise<void>;
      on: (event: string, callback: () => void) => void;
    }
  }
}

const PhantomWallet: React.FC = () => {
  const [walletAddress, setWalletAddress] = useState<string | null>(null);
  const [nfts, setNfts] = useState<any[]>([]);
  const { toast } = useToast();
  const windowWithPhantom = window as WindowWithPhantom;

  useEffect(() => {
    // Check if Phantom is installed
    if (windowWithPhantom.phantom?.solana?.isPhantom) {
      // Setup disconnect event listener
      windowWithPhantom.phantom.solana.on('disconnect', () => {
        setWalletAddress(null);
        setNfts([]);
        localStorage.removeItem('walletAddress');
        toast({
          title: 'Wallet disconnected',
          description: 'Your Phantom wallet has been disconnected',
        });
      });
      
      // Check if there is a saved wallet address
      const savedWallet = localStorage.getItem('walletAddress');
      if (savedWallet) {
        setWalletAddress(savedWallet);
        fetchNFTs(savedWallet);
      }
    }
  }, []);

  const connectWallet = async () => {
    try {
      if (!windowWithPhantom.phantom?.solana) {
        toast({
          title: 'Phantom not installed',
          description: 'Please install Phantom wallet extension',
          variant: 'destructive',
        });
        // Open Phantom website in new tab
        window.open('https://phantom.app/', '_blank');
        return;
      }
      
      // Connect to Phantom wallet
      const { publicKey } = await windowWithPhantom.phantom.solana.connect();
      const address = publicKey.toString();
      setWalletAddress(address);
      localStorage.setItem('walletAddress', address);
      
      toast({
        title: 'Wallet connected',
        description: `Connected to ${address.slice(0, 4)}...${address.slice(-4)}`,
      });
      
      // Fetch NFTs
      fetchNFTs(address);
      
    } catch (error) {
      console.error('Error connecting to Phantom wallet:', error);
      toast({
        title: 'Connection failed',
        description: 'Failed to connect to Phantom wallet',
        variant: 'destructive',
      });
    }
  };

  const disconnectWallet = async () => {
    try {
      if (windowWithPhantom.phantom?.solana) {
        await windowWithPhantom.phantom.solana.disconnect();
        setWalletAddress(null);
        setNfts([]);
        localStorage.removeItem('walletAddress');
        
        toast({
          title: 'Wallet disconnected',
          description: 'Your Phantom wallet has been disconnected',
        });
      }
    } catch (error) {
      console.error('Error disconnecting wallet:', error);
    }
  };

  const fetchNFTs = async (address: string) => {
    try {
      // This is just a placeholder for the actual Metaplex implementation
      // In a production app, you would use the Metaplex JS SDK to fetch NFTs
      console.log(`Fetching NFTs for address: ${address}`);
      // For demo purposes only
      setNfts([
        { 
          name: 'Cowguana NFT #1', 
          image: 'https://via.placeholder.com/200x200?text=Cowguana+NFT+1' 
        },
        { 
          name: 'Cowguana NFT #2', 
          image: 'https://via.placeholder.com/200x200?text=Cowguana+NFT+2' 
        }
      ]);
      
    } catch (error) {
      console.error('Error fetching NFTs:', error);
      toast({
        title: 'Failed to fetch NFTs',
        description: 'Could not load your NFTs at this time',
        variant: 'destructive',
      });
    }
  };

  return (
    <div className="flex flex-col items-center justify-center p-8">
      <h1 className="text-4xl font-bold mb-2">🐮 Cowguana</h1>
      <p className="text-muted-foreground text-lg mb-6">
        {!walletAddress ? 'Connect your Phantom wallet to get started' : 'Your Phantom wallet is connected'}
      </p>
      
      {!walletAddress ? (
        <Button
          onClick={connectWallet}
          className="bg-secondary text-secondary-foreground hover:bg-[#00cc88] font-bold py-3 px-6 rounded-xl text-lg transition duration-300"
        >
          Connect Wallet
        </Button>
      ) : (
        <Button
          onClick={disconnectWallet}
          className="bg-destructive text-destructive-foreground hover:bg-opacity-90 font-bold py-3 px-6 rounded-xl text-lg transition duration-300"
        >
          Disconnect Wallet
        </Button>
      )}
      
      {walletAddress && (
        <div className="mt-6 text-muted-foreground text-sm break-all">
          Connected: {walletAddress}
        </div>
      )}
      
      {nfts.length > 0 && (
        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-6">
          {nfts.map((nft, index) => (
            <div key={index} className="bg-card p-4 rounded-xl border border-border">
              <img 
                src={nft.image} 
                alt={nft.name} 
                className="w-full h-auto rounded-lg mb-4" 
              />
              <h3 className="text-lg font-bold">{nft.name}</h3>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default PhantomWallet;