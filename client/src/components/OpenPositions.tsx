import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import { useTrading } from '@/contexts/TradingContext';
import { formatTokenAddress, formatPrice } from '@/lib/utils';

const OpenPositions: React.FC = () => {
  const { openPositions, isLoadingPositions, tokens, closePosition } = useTrading();

  // Helper function to get token address from tokenId
  const getTokenAddress = (tokenId: number) => {
    const token = tokens.find(t => t.id === tokenId);
    return token?.address || '';
  };

  // Handle position close
  const handleClosePosition = (positionId: number, tokenId: number) => {
    const token = tokens.find(t => t.id === tokenId);
    if (token) {
      closePosition(positionId, token.currentPrice);
    }
  };

  return (
    <Card className="bg-dark border border-primary rounded-lg overflow-hidden mb-6">
      <CardHeader className="bg-primary bg-opacity-30 p-3">
        <CardTitle className="font-western text-secondary">Your Open Positions</CardTitle>
      </CardHeader>
      <CardContent className="p-4">
        <div className="overflow-x-auto">
          <table className="min-w-full text-sm">
            <thead>
              <tr className="border-b border-primary">
                <th className="text-left py-2 text-neutral">Token</th>
                <th className="text-left py-2 text-neutral">Type</th>
                <th className="text-left py-2 text-neutral">Size</th>
                <th className="text-left py-2 text-neutral">Entry Price</th>
                <th className="text-left py-2 text-neutral">Current Price</th>
                <th className="text-left py-2 text-neutral">Unrealized PnL</th>
                <th className="text-left py-2 text-neutral">Actions</th>
              </tr>
            </thead>
            <tbody>
              {isLoadingPositions ? (
                [1, 2].map((i) => (
                  <tr key={i} className="border-b border-primary border-opacity-30">
                    <td className="py-3"><Skeleton className="h-4 w-20" /></td>
                    <td className="py-3"><Skeleton className="h-4 w-16" /></td>
                    <td className="py-3"><Skeleton className="h-4 w-24" /></td>
                    <td className="py-3"><Skeleton className="h-4 w-20" /></td>
                    <td className="py-3"><Skeleton className="h-4 w-20" /></td>
                    <td className="py-3"><Skeleton className="h-4 w-24" /></td>
                    <td className="py-3"><Skeleton className="h-8 w-16" /></td>
                  </tr>
                ))
              ) : openPositions.length === 0 ? (
                <tr>
                  <td colSpan={7} className="py-4 text-center text-neutral opacity-70">
                    No open positions. Start trading to see your positions here.
                  </td>
                </tr>
              ) : (
                openPositions.map((position) => {
                  const token = tokens.find(t => t.id === position.tokenId);
                  const currentPrice = token?.currentPrice || position.entryPrice;
                  
                  // Calculate unrealized PnL
                  const priceDiff = position.type === 'LONG' 
                    ? currentPrice - position.entryPrice 
                    : position.entryPrice - currentPrice;
                    
                  const unrealizedPnl = (priceDiff / position.entryPrice) * position.size * position.leverage;
                  const unrealizedPnlPercentage = (priceDiff / position.entryPrice) * 100 * position.leverage;
                  
                  return (
                    <tr key={position.id} className="border-b border-primary border-opacity-30">
                      <td className="py-3 text-neutral">{formatTokenAddress(getTokenAddress(position.tokenId))}</td>
                      <td className={`py-3 ${position.type === 'LONG' ? 'text-success' : 'text-destructive'}`}>
                        {position.type}
                      </td>
                      <td className="py-3 text-neutral">{position.size.toFixed(2)} SOL ({position.leverage}x)</td>
                      <td className="py-3 text-neutral">${formatPrice(position.entryPrice)}</td>
                      <td className="py-3 text-neutral">${formatPrice(currentPrice)}</td>
                      <td className={`py-3 font-semibold ${unrealizedPnl >= 0 ? 'text-green-400' : 'text-red-400'}`}>
                        {unrealizedPnl >= 0 ? '+' : ''}${unrealizedPnl.toFixed(2)} 
                        <br />
                        <span className="text-xs opacity-75">
                          ({unrealizedPnl >= 0 ? '+' : ''}{unrealizedPnlPercentage.toFixed(2)}%)
                        </span>
                      </td>
                      <td className="py-3">
                        <Button 
                          variant="default" 
                          size="sm"
                          className="bg-primary text-secondary px-2 py-1 text-xs rounded hover:bg-opacity-90"
                          onClick={() => handleClosePosition(position.id, position.tokenId)}
                        >
                          Close
                        </Button>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </CardContent>
    </Card>
  );
};

export default OpenPositions;
