import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { useToast } from '@/hooks/use-toast';
import { apiRequest } from '@/lib/queryClient';

interface WalletContextType {
  isConnected: boolean;
  walletAddress: string | null;
  balance: number;
  connect: (address?: string) => Promise<void>;
  disconnect: () => void;
}

const WalletContext = createContext<WalletContextType>({
  isConnected: false,
  walletAddress: null,
  balance: 0,
  connect: async () => {},
  disconnect: () => {},
});

export function useWallet() {
  return useContext(WalletContext);
}

interface WalletProviderProps {
  children: ReactNode;
}

export function WalletProvider({ children }: WalletProviderProps) {
  const [isConnected, setIsConnected] = useState(false);
  const [walletAddress, setWalletAddress] = useState<string | null>(null);
  const [balance, setBalance] = useState(0);
  const { toast } = useToast();

  // Check if wallet was previously connected
  useEffect(() => {
    const savedWallet = localStorage.getItem('cowguana-wallet');
    if (savedWallet) {
      try {
        const walletData = JSON.parse(savedWallet);
        setWalletAddress(walletData.address);
        setBalance(walletData.balance || 10); // Default balance for demo
        setIsConnected(true);
      } catch (error) {
        console.error('Failed to parse wallet data from localStorage');
      }
    }
  }, []);

  const connect = async (address?: string) => {
    try {
      // In a real implementation, this would connect to Solana wallet
      // For demo purposes, we'll simulate a connection
      const randomAddress = address || `Sol${Math.random().toString(36).substring(2, 10)}...${Math.random().toString(36).substring(2, 6)}`;
      
      // Generate a starting balance between 10-100 SOL
      const startingBalance = Math.floor(Math.random() * 90) + 10;
      
      // Store wallet info locally first so the UI updates immediately
      setWalletAddress(randomAddress);
      setBalance(startingBalance);
      setIsConnected(true);
      
      // Save to localStorage for persistence between refreshes
      localStorage.setItem('cowguana-wallet', JSON.stringify({
        address: randomAddress,
        balance: startingBalance
      }));

      // Notify user of successful connection
      console.log("Wallet connected successfully:", randomAddress);
      
      toast({
        title: 'Wallet Connected!',
        description: `Connected to ${randomAddress} with ${startingBalance} SOL`,
        variant: 'default',
      });
      
      // Return so we know it worked
      return Promise.resolve();
      
    } catch (error) {
      console.error('Wallet connection error:', error);
      toast({
        title: 'Connection Failed',
        description: 'Failed to connect wallet. Please try again.',
        variant: 'destructive',
      });
      return Promise.reject(error);
    }
  };

  const disconnect = () => {
    setWalletAddress(null);
    setBalance(0);
    setIsConnected(false);
    localStorage.removeItem('cowguana-wallet');

    toast({
      title: 'Wallet Disconnected',
      description: 'Your wallet has been disconnected.',
    });
  };

  const value = {
    isConnected,
    walletAddress,
    balance,
    connect,
    disconnect,
  };

  return (
    <WalletContext.Provider value={value}>
      {children}
    </WalletContext.Provider>
  );
}
