import React, { useState, useEffect } from 'react';
import { useToast } from '@/hooks/use-toast';

declare global {
  interface Window {
    xrpl?: {
      isConnected?: boolean;
      publicKey?: string;
      connect: () => Promise<{ publicKey: string }>;
      disconnect: () => Promise<void>;
      sendPayment: (destination: string, amount: string) => Promise<{ hash: string }>;
    };
  }
}

const XRP_DESTINATION_WALLET = "rNFugeoj3ZN8Wv6xhuLegUBBPXKCyWLRkB"; // Example XRP wallet address

const MintPage: React.FC = () => {
  const { toast } = useToast();
  const [userPublicKey, setUserPublicKey] = useState<string | null>(null);
  const [isWalletConnected, setIsWalletConnected] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [mintedNFT, setMintedNFT] = useState<{ hash: string } | null>(null);

  // Check if wallet is connected on page load
  useEffect(() => {
    const checkWalletConnection = async () => {
      try {
        if (window.xrpl && window.xrpl.isConnected && window.xrpl.publicKey) {
          setUserPublicKey(window.xrpl.publicKey);
          setIsWalletConnected(true);
        }
      } catch (err) {
        console.error("Error checking wallet connection:", err);
      }
    };
    
    checkWalletConnection();
  }, []);

  const connectWallet = async () => {
    if (!window.xrpl) {
      window.open('https://xumm.app/', '_blank');
      toast({
        title: "XRP Wallet Required",
        description: "Please install an XRP wallet (like Xumm) to mint Cowguana NFTs",
        variant: "destructive"
      });
      return;
    }
    
    try {
      if (window.xrpl.isConnected) {
        // Disconnect if already connected
        await window.xrpl.disconnect();
        setUserPublicKey(null);
        setIsWalletConnected(false);
        setMintedNFT(null);
        toast({
          title: "Wallet Disconnected",
          description: "Your XRP wallet has been disconnected"
        });
        return;
      }
      
      // Request connection - this will show XRP wallet popup
      const resp = await window.xrpl.connect();
      const publicKey = resp.publicKey;
      setUserPublicKey(publicKey);
      setIsWalletConnected(true);
      
      toast({
        title: "XRP Wallet Connected Successfully",
        description: `Connected: ${publicKey.slice(0, 6)}...${publicKey.slice(-6)}`
      });
    } catch (err: any) {
      console.error("Error connecting to XRP wallet:", err);
      
      let errorMessage = "Could not connect to XRP wallet. Please try again.";
      if (err.message?.includes('User rejected')) {
        errorMessage = "Connection was cancelled by user.";
      }
      
      toast({
        title: "Connection Error",
        description: errorMessage,
        variant: "destructive"
      });
    }
  };

  const mintNFT = async () => {
    if (!userPublicKey || !window.xrpl) {
      toast({
        title: "Wallet Not Connected",
        description: "Please connect your XRP wallet first!",
        variant: "destructive"
      });
      return;
    }

    setIsProcessing(true);
    
    try {
      // This will prompt the user to approve the XRP payment
      const { hash } = await window.xrpl.sendPayment(XRP_DESTINATION_WALLET, "10"); // 10 XRP
      
      setMintedNFT({ hash });
      
      toast({
        title: "NFT Minted Successfully!",
        description: "You've successfully minted your Cowguana NFT and paid 10 XRP",
      });
    } catch (err: any) {
      console.error("Mint failed:", err);
      
      let errorMessage = "Failed to mint NFT. Please try again.";
      
      // Handle specific error cases
      if (err.message?.includes('User rejected') || err.message?.includes('cancelled')) {
        errorMessage = "Transaction was cancelled by user.";
      } else if (err.message?.includes('insufficient') || err.message?.includes('balance')) {
        errorMessage = "Insufficient XRP balance. You need at least 10 XRP plus network fees.";
      }
      
      toast({
        title: "Mint Failed",
        description: errorMessage,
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
          <p className="text-xl text-gray-400">Mint exclusive NFTs for your Cowguana collection with XRP</p>
          <div className="mt-4 inline-flex items-center bg-[#111111] border border-[#333333] rounded-lg px-4 py-2">
            <span className="text-sm text-gray-400 mr-2">Payment Method:</span>
            <span className="font-bold text-[#00ffa3]">XRP Only</span>
          </div>
        </div>
      </section>

      {/* Preview Gallery */}
      <section className="py-8 mb-8 border-t border-[#333333]">
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-white mb-2 text-center">NFT Collection Preview</h2>
          <p className="text-gray-400 text-center">Each mint randomly selects from our exclusive Cowguana collection</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto px-4">
          <div className="bg-[#111111] rounded-xl p-4 border border-[#222222] text-center">
            <img src="/nfts/cowguana-1.svg" alt="Sheriff Cowguana" className="w-full max-w-[200px] mx-auto mb-4 rounded-lg"/>
            <h3 className="font-bold text-[#00ffa3] mb-2">Western Sheriff</h3>
            <p className="text-sm text-gray-400">Rare • Golden Spurs</p>
          </div>
          
          <div className="bg-[#111111] rounded-xl p-4 border border-[#222222] text-center">
            <img src="/nfts/cowguana-2.svg" alt="Outlaw Cowguana" className="w-full max-w-[200px] mx-auto mb-4 rounded-lg"/>
            <h3 className="font-bold text-[#FF1744] mb-2">Outlaw Gunslinger</h3>
            <p className="text-sm text-gray-400">Legendary • Dual Holsters</p>
          </div>
          
          <div className="bg-[#111111] rounded-xl p-4 border border-[#222222] text-center">
            <img src="/nfts/cowguana-3.svg" alt="Cowgirl Cowguana" className="w-full max-w-[200px] mx-auto mb-4 rounded-lg"/>
            <h3 className="font-bold text-[#E91E63] mb-2">Desert Rose Cowgirl</h3>
            <p className="text-sm text-gray-400">Epic • Golden Jewelry</p>
          </div>
        </div>
      </section>

      {/* Mint Section */}
      <section className="py-8 border-t border-[#333333]">
        <div className="w-full max-w-4xl mx-auto px-4">
          <div className="mb-8">
            <h2 className="text-3xl font-bold text-white mb-2 text-center">Mint Your Cowguana NFT</h2>
            <p className="text-gray-400 text-center">Follow these steps to mint your exclusive NFT</p>
          </div>
          
          <div className="bg-[#111111] rounded-2xl p-8 mb-8 border border-[#222222]">
            <div className="space-y-6 mb-8">
          <div className="flex items-start">
            <div className="bg-[#00ffa3] text-black w-8 h-8 rounded-full flex items-center justify-center font-bold mr-4 flex-shrink-0">1</div>
            <div>
              <h3 className="font-bold mb-2 text-lg">Connect Your XRP Wallet</h3>
              <p className="text-gray-400">Connect with an XRP wallet (like Xumm) to start minting Cowguana NFTs. You'll be prompted to approve the connection.</p>
            </div>
          </div>
          
          <div className="flex items-start">
            <div className="bg-[#00ffa3] text-black w-8 h-8 rounded-full flex items-center justify-center font-bold mr-4 flex-shrink-0">2</div>
            <div>
              <h3 className="font-bold mb-2 text-lg">Approve XRP Payment</h3>
              <p className="text-gray-400">When you click mint, your XRP wallet will prompt you to approve a payment of 10 XRP plus network fees.</p>
            </div>
          </div>
          
          <div className="flex items-start">
            <div className="bg-[#00ffa3] text-black w-8 h-8 rounded-full flex items-center justify-center font-bold mr-4 flex-shrink-0">3</div>
            <div>
              <h3 className="font-bold mb-2 text-lg">Get Your NFT</h3>
              <p className="text-gray-400">After XRP payment confirmation, your exclusive Cowguana NFT will be minted!</p>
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
            {isWalletConnected ? 'XRP Wallet Connected ✓' : 'Connect XRP Wallet'}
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
                {isProcessing ? 'Waiting for approval...' : (
                  <>
                    Mint Cowguana NFT 
                    <span className="inline-block bg-black text-[#00ffa3] rounded-full px-3 py-1 text-xs font-bold ml-2">
                      10 XRP + fees
                    </span>
                  </>
                )}
              </button>
              
              {!isProcessing && (
                <p className="text-xs text-gray-500 text-center mt-2">
                  Your XRP wallet will prompt you to approve this transaction
                </p>
              )}
            </>
          )}
            </div>
          </div>
          
          {mintedNFT && (
            <div className="bg-[#111111] rounded-2xl p-8 text-center border border-[#222222]">
              <h3 className="text-2xl font-bold mb-4">🎉 Congratulations!</h3>
              <p className="mb-6 text-gray-300">You've successfully minted your Cowguana NFT</p>
              
              <div className="mb-6">
                <img 
                  src={`/nfts/cowguana-${Math.floor(Math.random() * 3) + 1}.svg`}
                  alt="Cowguana NFT" 
                  className="w-48 h-48 mx-auto rounded-lg border-2 border-[#00ffa3] bg-[#0a0a0a]"
                />
              </div>
              
              <div className="bg-[#0a0a0a] rounded-lg p-4 mb-4">
                <p className="text-sm text-gray-400 mb-2">Transaction Hash:</p>
                <p className="text-xs font-mono text-[#00ffa3] break-all">
                  {mintedNFT.hash}
                </p>
              </div>
              
              <div className="flex justify-center space-x-4">
                <a 
                  href={`https://livenet.xrpl.org/transactions/${mintedNFT.hash}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-[#00ffa3] text-black px-4 py-2 rounded-lg font-bold hover:bg-[#00cc88] transition-colors"
                >
                  View on XRP Ledger Explorer
                </a>
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  );
};

export default MintPage;