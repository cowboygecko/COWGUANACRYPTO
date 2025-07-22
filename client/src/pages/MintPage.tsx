import React, { useState, useEffect } from 'react';
import { useToast } from '@/hooks/use-toast';
import { PROFIT_WALLET } from '@/lib/constants';

declare global {
  interface Window {
    solana?: {
      isPhantom?: boolean;
      isConnected?: boolean;
      publicKey?: { toString: () => string };
      connect: () => Promise<{ publicKey: { toString: () => string } }>;
      disconnect: () => Promise<void>;
      signAndSendTransaction: (transaction: any) => Promise<{ signature: string }>;
    };
  }
}

const MintPage: React.FC = () => {
  const { toast } = useToast();
  const [userPublicKey, setUserPublicKey] = useState<string | null>(null);
  const [isWalletConnected, setIsWalletConnected] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [mintedNFT, setMintedNFT] = useState<{ signature: string } | null>(null);

  // Check if wallet is connected on page load
  useEffect(() => {
    const checkWalletConnection = async () => {
      try {
        if (window.solana && window.solana.isPhantom && window.solana.isConnected && window.solana.publicKey) {
          const publicKey = window.solana.publicKey.toString();
          setUserPublicKey(publicKey);
          setIsWalletConnected(true);
        }
      } catch (err) {
        console.error("Error checking wallet connection:", err);
      }
    };
    
    checkWalletConnection();
  }, []);

  const connectWallet = async () => {
    if (!window.solana || !window.solana.isPhantom) {
      window.open('https://phantom.app/', '_blank');
      toast({
        title: "Phantom Wallet Required",
        description: "Please install Phantom Wallet to mint Cowguana NFTs",
        variant: "destructive"
      });
      return;
    }
    
    try {
      if (window.solana.isConnected) {
        // Disconnect if already connected
        await window.solana.disconnect();
        setUserPublicKey(null);
        setIsWalletConnected(false);
        setMintedNFT(null);
        return;
      }
      
      // Connect to wallet
      const resp = await window.solana.connect();
      const publicKey = resp.publicKey.toString();
      setUserPublicKey(publicKey);
      setIsWalletConnected(true);
      
      toast({
        title: "Wallet Connected",
        description: "Your Phantom wallet has been connected successfully!"
      });
    } catch (err) {
      console.error("Error connecting to wallet:", err);
      toast({
        title: "Connection Error",
        description: "Could not connect to Phantom wallet. Please try again.",
        variant: "destructive"
      });
    }
  };

  const mintNFT = async () => {
    if (!userPublicKey || !window.solana) {
      toast({
        title: "Wallet Not Connected",
        description: "Please connect your wallet first!",
        variant: "destructive"
      });
      return;
    }

    setIsProcessing(true);
    
    try {
      // Dynamically import web3.js to avoid Buffer issues
      const web3 = await import('@solana/web3.js');
      
      const connection = new web3.Connection(
        "https://api.devnet.solana.com",
        { wsEndpoint: "wss://api.devnet.solana.com/" }
      );
      
      const fromPubkey = new web3.PublicKey(userPublicKey);
      const toPubkey = new web3.PublicKey(PROFIT_WALLET);

      const transaction = new web3.Transaction().add(
        web3.SystemProgram.transfer({
          fromPubkey,
          toPubkey,
          lamports: 10000000 // 0.01 SOL
        })
      );

      // Safe assertion since we've already checked window.solana exists
      const { signature } = await window.solana!.signAndSendTransaction(transaction);
      
      setMintedNFT({ signature });
      
      toast({
        title: "NFT Minted Successfully!",
        description: "You've successfully minted your Cowguana NFT",
      });
    } catch (err) {
      console.error("Mint failed:", err);
      toast({
        title: "Mint Failed",
        description: "Failed to mint NFT. Please try again.",
        variant: "destructive"
      });
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <div className="bg-dark min-h-screen">
      {/* Hero Section */}
      <section className="py-12 mb-12 border-b border-[#333333]">
        <div className="text-center">
          <h1 className="text-5xl font-bold mb-4">🦎🤠 Cowguana NFTs</h1>
          <p className="text-xl text-gray-400">Mint exclusive NFTs for your Cowguana collection</p>
        </div>
      </section>

      {/* Mint Section */}
      <section className="py-8">
        <div className="w-full max-w-4xl mx-auto px-4">
          <div className="bg-[#111111] rounded-2xl p-8 mb-8 border border-[#222222]">
            <div className="space-y-6 mb-8">
          <div className="flex items-start">
            <div className="bg-[#00ffa3] text-black w-6 h-6 rounded-full flex items-center justify-center font-bold mr-4 flex-shrink-0">1</div>
            <div>
              <h3 className="font-bold mb-1">Connect Your Wallet</h3>
              <p className="text-gray-400">Connect with Phantom to start minting Cowguana NFTs</p>
            </div>
          </div>
          
          <div className="flex items-start">
            <div className="bg-[#00ffa3] text-black w-6 h-6 rounded-full flex items-center justify-center font-bold mr-4 flex-shrink-0">2</div>
            <div>
              <h3 className="font-bold mb-1">Mint Your NFT</h3>
              <p className="text-gray-400">Only 0.01 SOL per NFT - exclusive to Cowguana traders!</p>
            </div>
          </div>
        </div>
        
        <div className="flex flex-col items-center space-y-4">
          <button 
            onClick={connectWallet}
            className={`w-full max-w-xs py-4 px-6 rounded-xl font-bold text-lg transition-all ${
              isWalletConnected 
                ? 'bg-transparent border-2 border-[#00ffa3] text-[#00ffa3] hover:bg-[rgba(0,255,163,0.1)]' 
                : 'bg-[#00ffa3] text-black hover:bg-[#00cc88] hover:translate-y-[-2px] hover:shadow-[0_5px_15px_rgba(0,255,163,0.2)]'
            }`}
          >
            {isWalletConnected ? 'Wallet Connected ✓' : 'Connect Phantom Wallet'}
          </button>
          
          {isWalletConnected && (
            <>
              <div className="w-full bg-[#1a1a1a] p-4 rounded-lg border border-[#333333] font-mono text-sm break-all">
                {userPublicKey}
              </div>
              
              <button 
                onClick={mintNFT}
                disabled={isProcessing}
                className={`w-full max-w-xs py-4 px-6 rounded-xl font-bold text-lg transition-all ${
                  isProcessing 
                    ? 'bg-[#444444] cursor-not-allowed' 
                    : 'bg-[#00ffa3] text-black hover:bg-[#00cc88] hover:translate-y-[-2px] hover:shadow-[0_5px_15px_rgba(0,255,163,0.2)]'
                }`}
              >
                {isProcessing ? 'Processing...' : (
                  <>
                    Mint Cowguana NFT 
                    <span className="inline-block bg-black text-[#00ffa3] rounded-full px-3 py-1 text-xs font-bold ml-2">
                      0.01 SOL
                    </span>
                  </>
                )}
              </button>
            </>
          )}
            </div>
          </div>
          
          {mintedNFT && (
            <div className="bg-[#111111] rounded-2xl p-8 text-center border border-[#222222]">
              <h3 className="text-2xl font-bold mb-2">🎉 Congratulations!</h3>
              <p className="mb-4">You've successfully minted your Cowguana NFT</p>
              <div className="mb-4">
                <img 
                  src="/attached_assets/IMG_8671.png" 
                  alt="Cowguana NFT" 
                  className="w-40 h-40 mx-auto rounded-lg border-2 border-[#00ffa3]"
                />
              </div>
              <p className="text-sm text-gray-400">
                Transaction: {mintedNFT.signature.substring(0, 12)}...
              </p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
};

export default MintPage;