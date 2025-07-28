import React from 'react';
import { Skeleton } from '@/components/ui/skeleton';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { useTrading } from '@/contexts/TradingContext';
import { formatTokenAddress, formatPrice, formatPriceChange, formatVolume } from '@/lib/utils';
import { Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import { DEFAULT_CHART_DATA } from '@/lib/constants';
import TokenInfoTooltip from '@/components/TokenInfoTooltip';

const TradingView: React.FC = () => {
  const { selectedToken, isLoadingTokens } = useTrading();

  // Use mock chart data for the demo
  const chartData = DEFAULT_CHART_DATA.prices.map((price, index) => ({
    time: DEFAULT_CHART_DATA.times[index],
    price
  }));

  if (!selectedToken && !isLoadingTokens) {
    return (
      <Card className="bg-dark border border-primary rounded-lg overflow-hidden mb-6">
        <CardHeader className="bg-primary bg-opacity-30 p-3">
          <div className="flex items-center">
            <h2 className="font-western text-secondary">No token selected</h2>
          </div>
        </CardHeader>
        <CardContent className="p-4">
          <p className="text-neutral">Please select a token from the list.</p>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="bg-dark border border-primary rounded-lg overflow-hidden mb-6">
      <div className="bg-primary bg-opacity-30 p-3 flex justify-between items-center">
        {isLoadingTokens ? (
          <div className="flex items-center">
            <Skeleton className="h-8 w-8 rounded-full mr-2" />
            <Skeleton className="h-6 w-40" />
          </div>
        ) : (
          <div className="flex items-center">
            <div className="h-8 w-8 bg-secondary rounded-full flex items-center justify-center text-primary mr-2">
              <i className={`fas fa-${selectedToken?.icon || 'coins'}`}></i>
            </div>
            <TokenInfoTooltip tokenName={selectedToken?.name || ''}>
              <h2 className="font-western text-secondary">{selectedToken?.name || 'Token'} ({formatTokenAddress(selectedToken?.address || '')})</h2>
            </TokenInfoTooltip>
          </div>
        )}
        
        <div className="flex space-x-2">
          <button className="text-neutral hover:text-secondary">
            <i className="fas fa-expand-alt"></i>
          </button>
          <button className="text-neutral hover:text-secondary">
            <i className="fas fa-cog"></i>
          </button>
        </div>
      </div>
      
      <div className="chart-container p-2 text-neutral">
        {isLoadingTokens ? (
          <Skeleton className="w-full h-[300px] rounded" />
        ) : (
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={chartData}>
              <XAxis 
                dataKey="time" 
                stroke="#F5F5DC" 
                strokeOpacity={0.5} 
                tick={{ fill: '#F5F5DC', opacity: 0.7 }} 
              />
              <YAxis 
                stroke="#F5F5DC" 
                strokeOpacity={0.5} 
                tick={{ fill: '#F5F5DC', opacity: 0.7 }} 
                domain={['dataMin', 'dataMax']}
                tickFormatter={(value) => `$${formatPrice(value)}`}
              />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: '#2a2a2a', 
                  borderColor: '#8B4513',
                  color: '#F5F5DC' 
                }}
                formatter={(value: number) => [`$${formatPrice(value)}`, 'Price']}
              />
              <Line 
                type="monotone" 
                dataKey="price" 
                stroke="#FFD700" 
                strokeWidth={2} 
                dot={false}
                activeDot={{ r: 6, fill: '#FFD700', stroke: '#8B4513' }}
              />
            </LineChart>
          </ResponsiveContainer>
        )}
        
        <div className="flex flex-wrap justify-between mt-4 px-2">
          {isLoadingTokens ? (
            <>
              <div className="text-sm">
                <div className="text-neutral opacity-60">Current Price</div>
                <Skeleton className="h-6 w-20 mt-1" />
              </div>
              <div className="text-sm">
                <div className="text-neutral opacity-60">24h Change</div>
                <Skeleton className="h-6 w-16 mt-1" />
              </div>
              <div className="text-sm">
                <div className="text-neutral opacity-60">24h High</div>
                <Skeleton className="h-6 w-16 mt-1" />
              </div>
              <div className="text-sm">
                <div className="text-neutral opacity-60">24h Low</div>
                <Skeleton className="h-6 w-16 mt-1" />
              </div>
              <div className="text-sm">
                <div className="text-neutral opacity-60">24h Volume</div>
                <Skeleton className="h-6 w-20 mt-1" />
              </div>
            </>
          ) : (
            <>
              <div className="text-sm">
                <div className="text-neutral opacity-60">Current Price</div>
                <div className="text-secondary font-bold text-xl">
                  ${formatPrice(selectedToken?.currentPrice || 0)}
                </div>
              </div>
              <div className="text-sm">
                <div className="text-neutral opacity-60">24h Change</div>
                <div className={`font-bold ${(selectedToken?.priceChange24h || 0) >= 0 ? 'text-success' : 'text-destructive'}`}>
                  {formatPriceChange(selectedToken?.priceChange24h || 0)} {(selectedToken?.priceChange24h || 0) >= 0 ? '↑' : '↓'}
                </div>
              </div>
              <div className="text-sm">
                <div className="text-neutral opacity-60">24h High</div>
                <div className="text-neutral font-bold">
                  ${formatPrice(selectedToken?.high24h || 0)}
                </div>
              </div>
              <div className="text-sm">
                <div className="text-neutral opacity-60">24h Low</div>
                <div className="text-neutral font-bold">
                  ${formatPrice(selectedToken?.low24h || 0)}
                </div>
              </div>
              <div className="text-sm">
                <div className="text-neutral opacity-60">24h Volume</div>
                <div className="text-neutral font-bold">
                  {formatVolume(selectedToken?.volume24h || 0)}
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default TradingView;
