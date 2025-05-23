import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { apiRequest } from '@/lib/queryClient';
import { useToast } from '@/hooks/use-toast';
import { useWebSocket } from '@/lib/hooks/useWebSocket';
import { useWallet } from './WalletContext';
import { calculatePnl, calculatePnlPercentage } from '@/lib/utils';
import { TOKENS } from '@/lib/constants';
import type { Token, Position, MarketActivity } from '@shared/schema';

interface TradingContextType {
  tokens: Token[];
  selectedToken: Token | null;
  openPositions: Position[];
  marketActivities: MarketActivity[];
  selectToken: (token: Token) => void;
  createPosition: (position: CreatePositionParams) => Promise<void>;
  closePosition: (positionId: number, closePrice: number) => Promise<void>;
  isLoadingTokens: boolean;
  isLoadingPositions: boolean;
  isLoadingActivities: boolean;
}

interface CreatePositionParams {
  tokenId: number;
  type: 'LONG' | 'SHORT';
  size: number;
  leverage: number;
  entryPrice: number;
}

const TradingContext = createContext<TradingContextType>({
  tokens: [],
  selectedToken: null,
  openPositions: [],
  marketActivities: [],
  selectToken: () => {},
  createPosition: async () => {},
  closePosition: async () => {},
  isLoadingTokens: false,
  isLoadingPositions: false,
  isLoadingActivities: false
});

export function useTrading() {
  return useContext(TradingContext);
}

interface TradingProviderProps {
  children: ReactNode;
}

export function TradingProvider({ children }: TradingProviderProps) {
  const [selectedToken, setSelectedToken] = useState<Token | null>(null);
  const { isConnected } = useWallet();
  const { toast } = useToast();
  const queryClient = useQueryClient();

  // Fetch tokens
  const { 
    data: tokens = [] as Token[], 
    isLoading: isLoadingTokens 
  } = useQuery<Token[]>({
    queryKey: ['/api/tokens'],
    staleTime: 10000,
  });

  // Fetch open positions (only if wallet is connected)
  const {
    data: openPositions = [] as Position[],
    isLoading: isLoadingPositions
  } = useQuery<Position[]>({
    queryKey: ['/api/positions/open'],
    enabled: isConnected,
    staleTime: 10000,
  });

  // Fetch market activities
  const {
    data: marketActivities = [] as MarketActivity[],
    isLoading: isLoadingActivities
  } = useQuery<MarketActivity[]>({
    queryKey: ['/api/market-activities'],
    staleTime: 10000,
  });

  // Set initial selected token
  useEffect(() => {
    if (tokens.length > 0 && !selectedToken) {
      setSelectedToken(tokens[0]);
    }
  }, [tokens, selectedToken]);

  // WebSocket for real-time token updates
  const { sendMessage } = useWebSocket({
    onOpen: () => {
      console.log('WebSocket connected for trading updates');
      // Tell the server we want token updates
      sendMessage({ type: 'token_update_subscribe' });
    },
    onMessage: (data) => {
      console.log('Received websocket data:', data.type);
      
      if (data.type === 'token_update') {
        // Received new token prices - update cache
        console.log('Updating tokens with new price data');
        queryClient.setQueryData(['/api/tokens'], data.payload);
      } else if (data.type === 'market_activity_update') {
        // Received new market activities - update cache
        console.log('Updating market activities');
        queryClient.setQueryData(['/api/market-activities'], data.payload);
      }
    },
    onError: (error) => {
      console.error('WebSocket error:', error);
    }
  });

  const selectToken = (token: Token) => {
    setSelectedToken(token);
  };

  const createPosition = async (position: CreatePositionParams) => {
    if (!isConnected) {
      toast({
        title: 'Wallet Not Connected',
        description: 'Please connect your wallet to open a position.',
        variant: 'destructive',
      });
      return;
    }

    try {
      const response = await apiRequest('POST', '/api/positions', position);
      const newPosition = await response.json();
      
      // Update positions cache
      queryClient.invalidateQueries({ queryKey: ['/api/positions/open'] });

      toast({
        title: 'Position Opened',
        description: `Successfully opened ${position.type} position for ${position.size} SOL.`,
        variant: 'default',
      });
    } catch (error) {
      toast({
        title: 'Failed to Open Position',
        description: error instanceof Error ? error.message : 'Unknown error occurred',
        variant: 'destructive',
      });
    }
  };

  const closePosition = async (positionId: number, closePrice: number) => {
    try {
      const response = await apiRequest('POST', `/api/positions/${positionId}/close`, {
        closePrice
      });
      const closedPosition = await response.json();
      
      // Update positions cache
      queryClient.invalidateQueries({ queryKey: ['/api/positions/open'] });

      toast({
        title: 'Position Closed',
        description: `Successfully closed position with ${closedPosition.pnl > 0 ? 'profit' : 'loss'} of ${Math.abs(closedPosition.pnl).toFixed(4)} SOL.`,
        variant: closedPosition.pnl > 0 ? 'default' : 'destructive',
      });
    } catch (error) {
      toast({
        title: 'Failed to Close Position',
        description: error instanceof Error ? error.message : 'Unknown error occurred',
        variant: 'destructive',
      });
    }
  };

  // Calculate PNL for open positions based on current token prices
  const positionsWithUpdatedPnl = openPositions.map(position => {
    const token = tokens.find(t => t.id === position.tokenId);
    if (!token) return position;
    
    const currentPrice = token.currentPrice;
    const pnl = calculatePnl(position.type, position.entryPrice, currentPrice, position.size);
    const pnlPercentage = calculatePnlPercentage(position.type, position.entryPrice, currentPrice);
    
    return { ...position, pnl, pnlPercentage };
  });

  const value = {
    tokens,
    selectedToken,
    openPositions: positionsWithUpdatedPnl,
    marketActivities,
    selectToken,
    createPosition,
    closePosition,
    isLoadingTokens,
    isLoadingPositions,
    isLoadingActivities
  };

  return (
    <TradingContext.Provider value={value}>
      {children}
    </TradingContext.Provider>
  );
}
