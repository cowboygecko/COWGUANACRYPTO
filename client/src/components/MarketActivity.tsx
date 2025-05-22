import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import { useTrading } from '@/contexts/TradingContext';
import { formatTokenAddress, formatPrice, formatTime } from '@/lib/utils';
import { MARKET_ACTIVITY_TYPES } from '@/lib/constants';

const MarketActivity: React.FC = () => {
  const { marketActivities, tokens, isLoadingActivities } = useTrading();
  const [filter, setFilter] = useState<string | null>(null);

  // Helper function to get token address from tokenId
  const getTokenAddress = (tokenId: number) => {
    const token = tokens.find(t => t.id === tokenId);
    return token?.address || '';
  };

  // Filter activities based on the selected filter
  const filteredActivities = filter
    ? marketActivities.filter(activity => activity.type === filter)
    : marketActivities;

  return (
    <Card className="bg-dark border border-primary rounded-lg overflow-hidden">
      <CardHeader className="bg-primary bg-opacity-30 p-3 flex flex-col sm:flex-row justify-between items-start sm:items-center">
        <CardTitle className="font-western text-secondary mb-2 sm:mb-0">Market Activity</CardTitle>
        <div className="flex space-x-3">
          <Button 
            variant="outline" 
            size="sm"
            className={`text-neutral hover:text-secondary text-xs px-2 py-1 border border-primary rounded ${!filter ? 'bg-primary/20' : ''}`}
            onClick={() => setFilter(null)}
          >
            All
          </Button>
          <Button 
            variant="outline" 
            size="sm"
            className={`text-neutral hover:text-secondary text-xs px-2 py-1 border border-primary rounded ${filter === MARKET_ACTIVITY_TYPES.LONG ? 'bg-primary/20' : ''}`}
            onClick={() => setFilter(MARKET_ACTIVITY_TYPES.LONG)}
          >
            Longs
          </Button>
          <Button 
            variant="outline" 
            size="sm"
            className={`text-neutral hover:text-secondary text-xs px-2 py-1 border border-primary rounded ${filter === MARKET_ACTIVITY_TYPES.SHORT ? 'bg-primary/20' : ''}`}
            onClick={() => setFilter(MARKET_ACTIVITY_TYPES.SHORT)}
          >
            Shorts
          </Button>
          <Button 
            variant="outline" 
            size="sm"
            className={`text-neutral hover:text-secondary text-xs px-2 py-1 border border-primary rounded ${filter === MARKET_ACTIVITY_TYPES.LIQUIDATION ? 'bg-primary/20' : ''}`}
            onClick={() => setFilter(MARKET_ACTIVITY_TYPES.LIQUIDATION)}
          >
            Liquidations
          </Button>
        </div>
      </CardHeader>
      <CardContent className="p-4">
        <div className="overflow-x-auto">
          <table className="min-w-full text-sm">
            <thead>
              <tr className="border-b border-primary">
                <th className="text-left py-2 text-neutral">Time</th>
                <th className="text-left py-2 text-neutral">Token</th>
                <th className="text-left py-2 text-neutral">Type</th>
                <th className="text-left py-2 text-neutral">Price</th>
                <th className="text-left py-2 text-neutral">Size</th>
                <th className="text-left py-2 text-neutral">Value</th>
              </tr>
            </thead>
            <tbody>
              {isLoadingActivities ? (
                [1, 2, 3].map((i) => (
                  <tr key={i} className="border-b border-primary border-opacity-30">
                    <td className="py-3"><Skeleton className="h-4 w-16" /></td>
                    <td className="py-3"><Skeleton className="h-4 w-20" /></td>
                    <td className="py-3"><Skeleton className="h-4 w-16" /></td>
                    <td className="py-3"><Skeleton className="h-4 w-16" /></td>
                    <td className="py-3"><Skeleton className="h-4 w-16" /></td>
                    <td className="py-3"><Skeleton className="h-4 w-16" /></td>
                  </tr>
                ))
              ) : filteredActivities.length === 0 ? (
                <tr>
                  <td colSpan={6} className="py-4 text-center text-neutral opacity-70">
                    No market activities found with the current filter.
                  </td>
                </tr>
              ) : (
                filteredActivities.map((activity) => (
                  <tr key={activity.id} className="border-b border-primary border-opacity-30">
                    <td className="py-3 text-neutral">{formatTime(activity.timestamp)}</td>
                    <td className="py-3 text-neutral">{formatTokenAddress(getTokenAddress(activity.tokenId))}</td>
                    <td className={`py-3 ${
                      activity.type === MARKET_ACTIVITY_TYPES.LONG 
                        ? 'text-success' 
                        : activity.type === MARKET_ACTIVITY_TYPES.SHORT 
                          ? 'text-destructive' 
                          : 'text-destructive bg-destructive bg-opacity-10'
                    }`}>
                      {activity.type}
                    </td>
                    <td className="py-3 text-neutral">${formatPrice(activity.price)}</td>
                    <td className="py-3 text-neutral">{activity.size.toFixed(1)} SOL</td>
                    <td className="py-3 text-neutral">${activity.value.toFixed(5)}</td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </CardContent>
    </Card>
  );
};

export default MarketActivity;
