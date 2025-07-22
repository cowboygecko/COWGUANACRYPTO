import { useState, useEffect, createContext, useContext, ReactNode } from "react";
import { Connection, PublicKey, clusterApiUrl } from "@solana/web3.js";
import { ethers } from "ethers";
import { useToast } from "@/hooks/use-toast";

// Types for wallet connection
export type WalletType = "phantom" | "metamask" | "xumm";

export interface WalletState {
  connected: boolean;
  connecting: boolean;
  address: string | null;
  walletType: WalletType | null;
  balance: number;
  publicKey: PublicKey | null;
  signMessage: ((message: string) => Promise<string>) | null;
  signTransaction: ((transaction: any) => Promise<any>) | null;
}

export interface WalletContextType extends WalletState {
  connect: (type: WalletType) => Promise<void>;
  disconnect: () => void;
  getBalance: () => Promise<number>;
}

// Phantom wallet interface
interface PhantomWallet {
  isPhantom?: boolean;
  connect(): Promise<{ publicKey: PublicKey }>;
  disconnect(): Promise<void>;
  signMessage(message: Uint8Array): Promise<{ signature: Uint8Array }>;
  signTransaction(transaction: any): Promise<any>;
  publicKey: PublicKey | null;
}

const WalletContext = createContext<WalletContextType | null>(null);

export const useWallet = () => {
  const context = useContext(WalletContext);
  if (!context) {
    throw new Error("useWallet must be used within WalletProvider");
  }
  return context;
};

interface WalletProviderProps {
  children: ReactNode;
}

export function WalletProvider({ children }: WalletProviderProps) {
  const { toast } = useToast();
  const [walletState, setWalletState] = useState<WalletState>({
    connected: false,
    connecting: false,
    address: null,
    walletType: null,
    balance: 0,
    publicKey: null,
    signMessage: null,
    signTransaction: null,
  });

  // Solana connection
  const connection = new Connection(clusterApiUrl("mainnet-beta"));

  const connectPhantom = async (): Promise<void> => {
    const phantomWallet = (window as any).solana;
    
    if (!phantomWallet?.isPhantom) {
      throw new Error("Phantom wallet not found");
    }

    try {
      const response = await phantomWallet.connect();
      const publicKey = new PublicKey(response.publicKey.toString());
      const address = publicKey.toBase58();
      
      // Get balance
      const balance = await connection.getBalance(publicKey);
      const balanceSOL = balance / 1000000000; // Convert lamports to SOL

      setWalletState({
        connected: true,
        connecting: false,
        address,
        walletType: "phantom",
        balance: balanceSOL,
        publicKey,
        signMessage: async (message: string) => {
          const messageBytes = new TextEncoder().encode(message);
          const { signature } = await phantomWallet.signMessage(messageBytes);
          return Array.from(signature).map((b: any) => b.toString(16).padStart(2, '0')).join('');
        },
        signTransaction: async (transaction: any) => {
          return await phantomWallet.signTransaction(transaction);
        },
      });

      toast({
        title: "Phantom Connected",
        description: `Connected to ${address.slice(0, 8)}...${address.slice(-8)}`,
      });
    } catch (error) {
      throw error;
    }
  };

  const connectMetaMask = async (): Promise<void> => {
    if (!window.ethereum) {
      throw new Error("MetaMask not found");
    }

    try {
      const provider = new ethers.BrowserProvider(window.ethereum);
      await provider.send("eth_requestAccounts", []);
      const signer = await provider.getSigner();
      const address = await signer.getAddress();
      
      // Get balance
      const balanceWei = await provider.getBalance(address);
      const balanceETH = parseFloat(ethers.formatEther(balanceWei));

      setWalletState({
        connected: true,
        connecting: false,
        address,
        walletType: "metamask",
        balance: balanceETH,
        publicKey: null,
        signMessage: async (message: string) => {
          return await signer.signMessage(message);
        },
        signTransaction: async (transaction: any) => {
          return await signer.sendTransaction(transaction);
        },
      });

      toast({
        title: "MetaMask Connected",
        description: `Connected to ${address.slice(0, 8)}...${address.slice(-8)}`,
      });
    } catch (error) {
      throw error;
    }
  };

  const connectXUMM = async (): Promise<void> => {
    // For XUMM, we'll prompt for manual address entry since it requires OAuth
    toast({
      title: "XUMM Connection",
      description: "Please enter your XRP address manually or use XUMM app to connect",
    });
    
    // This would be implemented with XUMM OAuth flow
    throw new Error("XUMM connection requires manual address entry");
  };

  const connect = async (type: WalletType): Promise<void> => {
    setWalletState(prev => ({ ...prev, connecting: true }));

    try {
      switch (type) {
        case "phantom":
          await connectPhantom();
          break;
        case "metamask":
          await connectMetaMask();
          break;
        case "xumm":
          await connectXUMM();
          break;
        default:
          throw new Error("Unsupported wallet type");
      }
    } catch (error) {
      setWalletState(prev => ({ ...prev, connecting: false }));
      throw error;
    }
  };

  const disconnect = (): void => {
    if (walletState.walletType === "phantom") {
      const phantomWallet = (window as any).solana;
      if (phantomWallet) {
        phantomWallet.disconnect();
      }
    }

    setWalletState({
      connected: false,
      connecting: false,
      address: null,
      walletType: null,
      balance: 0,
      publicKey: null,
      signMessage: null,
      signTransaction: null,
    });

    toast({
      title: "Wallet Disconnected",
      description: "Successfully disconnected from wallet",
    });
  };

  const getBalance = async (): Promise<number> => {
    if (!walletState.connected || !walletState.address) {
      return 0;
    }

    try {
      switch (walletState.walletType) {
        case "phantom":
          if (walletState.publicKey) {
            const balance = await connection.getBalance(walletState.publicKey);
            const balanceSOL = balance / 1000000000;
            setWalletState(prev => ({ ...prev, balance: balanceSOL }));
            return balanceSOL;
          }
          break;
        case "metamask":
          if (window.ethereum) {
            const provider = new ethers.BrowserProvider(window.ethereum);
            const balanceWei = await provider.getBalance(walletState.address);
            const balanceETH = parseFloat(ethers.formatEther(balanceWei));
            setWalletState(prev => ({ ...prev, balance: balanceETH }));
            return balanceETH;
          }
          break;
        case "xumm":
          // For XRP, would need to use XRP Ledger API
          return walletState.balance;
      }
    } catch (error) {
      console.error("Failed to get balance:", error);
    }

    return walletState.balance;
  };

  // Auto-connect on page load if previously connected
  useEffect(() => {
    const autoConnect = async () => {
      try {
        // Check if Phantom was previously connected
        const phantomWallet = (window as any).solana;
        if (phantomWallet?.isPhantom && phantomWallet.publicKey) {
          await connectPhantom();
        }
      } catch (error) {
        console.log("Auto-connect failed:", error);
      }
    };

    autoConnect();
  }, []);

  const contextValue: WalletContextType = {
    ...walletState,
    connect,
    disconnect,
    getBalance,
  };

  return (
    <WalletContext.Provider value={contextValue}>
      {children}
    </WalletContext.Provider>
  );
}

// Enhanced wallet connection hooks
export const usePhantomWallet = () => {
  const { connect, disconnect, ...state } = useWallet();
  
  return {
    ...state,
    connectPhantom: () => connect("phantom"),
    disconnect,
    isPhantom: state.walletType === "phantom",
  };
};

export const useMetaMaskWallet = () => {
  const { connect, disconnect, ...state } = useWallet();
  
  return {
    ...state,
    connectMetaMask: () => connect("metamask"),
    disconnect,
    isMetaMask: state.walletType === "metamask",
  };
};

export const useXUMMWallet = () => {
  const { connect, disconnect, ...state } = useWallet();
  
  return {
    ...state,
    connectXUMM: () => connect("xumm"),
    disconnect,
    isXUMM: state.walletType === "xumm",
  };
};