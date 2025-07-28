import React from 'react';
import { useTrading } from '@/contexts/TradingContext';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import { formatTokenAddress, formatPrice, formatPriceChange, formatVolume } from '@/lib/utils';
import TokenInfoTooltip from '@/components/TokenInfoTooltip';

interface TokenListProps {
  onTokenSelect?: () => void;
}

const TokenList: React.FC<TokenListProps> = ({ onTokenSelect }) => {
  const { tokens, selectToken, selectedToken, isLoadingTokens } = useTrading();

  const handleTokenSelect = (token: any) => {
    selectToken(token);
    if (onTokenSelect) {
      onTokenSelect();
    }
  };

  return (
    <div className="mb-6">
      <h3 className="font-western text-amber-200 text-xl mb-2 font-black uppercase">Battle Tokens</h3>
      
      {isLoadingTokens ? (
        <div className="space-y-2">
          {[1, 2, 3].map((i) => (
            <div key={i} className="token-item">
              <div className="flex justify-between items-center">
                <div className="flex items-center">
                  <Skeleton className="h-8 w-8 rounded-full" />
                  <div className="ml-2">
                    <Skeleton className="h-4 w-20" />
                    <Skeleton className="h-3 w-12 mt-1" />
                  </div>
                </div>
                <div className="text-right">
                  <Skeleton className="h-4 w-16" />
                  <Skeleton className="h-3 w-24 mt-1" />
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="space-y-2">
          {tokens.slice(0, 3).map((token) => (
            <div 
              key={token.id}
              className={`token-item ${selectedToken?.id === token.id ? 'border-secondary' : ''}`}
              onClick={() => handleTokenSelect(token)}
            >
              <div className="flex justify-between items-center">
                <div className="flex items-center">
                  <div className="h-8 w-8 bg-secondary rounded-full flex items-center justify-center text-primary">
                    <i className={`fas fa-${token.icon}`}></i>
                  </div>
                  <div className="ml-2">
                    <TokenInfoTooltip tokenName={token.name}>
                      <div className="text-sm font-bold text-neutral cursor-help">{token.name}</div>
                    </TokenInfoTooltip>
                    <div className={`text-xs ${token.priceChange24h >= 0 ? 'text-success' : 'text-destructive'}`}>
                      {formatPriceChange(token.priceChange24h)}
                    </div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-sm font-bold text-neutral">${formatPrice(token.currentPrice)}</div>
                  <div className="text-xs text-neutral opacity-70">24h Vol: {formatVolume(token.volume24h)}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
      
      <Button 
        variant="link" 
        size="sm" 
        className="w-full mt-2 text-center text-xs text-secondary hover:underline"
      >
        View All Tokens
      </Button>
    </div>
  );
};

export default TokenList;
