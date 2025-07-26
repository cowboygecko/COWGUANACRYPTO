import React, { useMemo } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { TrendingUp, TrendingDown, DollarSign, BarChart3 } from 'lucide-react';
import { useTrading } from '@/contexts/TradingContext';

const PnLDashboard: React.FC = () => {
  const { openPositions, tokens } = useTrading();

  // Calculate comprehensive PnL metrics
  const pnlMetrics = useMemo(() => {
    let totalUnrealizedPnl = 0;
    let totalPositionValue = 0;
    let totalMargin = 0;
    let profitablePositions = 0;
    let totalPositions = openPositions.length;

    openPositions.forEach((position) => {
      const token = tokens.find(t => t.id === position.tokenId);
      const currentPrice = token?.currentPrice || position.entryPrice;
      
      // Calculate unrealized PnL for each position
      const priceDiff = position.type === 'LONG' 
        ? currentPrice - position.entryPrice 
        : position.entryPrice - currentPrice;
        
      const positionPnl = (priceDiff / position.entryPrice) * position.size * position.leverage;
      
      totalUnrealizedPnl += positionPnl;
      totalPositionValue += position.size * position.leverage;
      totalMargin += position.size; // Margin required
      
      if (positionPnl > 0) {
        profitablePositions++;
      }
    });

    const winRate = totalPositions > 0 ? (profitablePositions / totalPositions) * 100 : 0;
    const roePercentage = totalMargin > 0 ? (totalUnrealizedPnl / totalMargin) * 100 : 0;

    return {
      totalUnrealizedPnl,
      totalPositionValue,
      totalMargin,
      profitablePositions,
      totalPositions,
      winRate,
      roePercentage
    };
  }, [openPositions, tokens]);

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
      {/* Total Unrealized PnL */}
      <Card className="bg-dark border border-primary">
        <CardHeader className="pb-2">
          <CardTitle className="text-sm font-medium text-neutral flex items-center">
            <DollarSign className="w-4 h-4 mr-2" />
            Unrealized PnL
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className={`text-2xl font-bold ${pnlMetrics.totalUnrealizedPnl >= 0 ? 'text-green-400' : 'text-red-400'}`}>
            {pnlMetrics.totalUnrealizedPnl >= 0 ? '+' : ''}${pnlMetrics.totalUnrealizedPnl.toFixed(2)}
          </div>
          <div className="flex items-center mt-1">
            {pnlMetrics.totalUnrealizedPnl >= 0 ? (
              <TrendingUp className="w-4 h-4 text-green-400 mr-1" />
            ) : (
              <TrendingDown className="w-4 h-4 text-red-400 mr-1" />
            )}
            <span className={`text-sm ${pnlMetrics.roePercentage >= 0 ? 'text-green-400' : 'text-red-400'}`}>
              {pnlMetrics.roePercentage >= 0 ? '+' : ''}{pnlMetrics.roePercentage.toFixed(2)}% ROE
            </span>
          </div>
        </CardContent>
      </Card>

      {/* Position Value */}
      <Card className="bg-dark border border-primary">
        <CardHeader className="pb-2">
          <CardTitle className="text-sm font-medium text-neutral flex items-center">
            <BarChart3 className="w-4 h-4 mr-2" />
            Position Value
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold text-neutral">
            ${pnlMetrics.totalPositionValue.toFixed(2)}
          </div>
          <p className="text-xs text-muted-foreground mt-1">
            Total leveraged exposure
          </p>
        </CardContent>
      </Card>

      {/* Margin Used */}
      <Card className="bg-dark border border-primary">
        <CardHeader className="pb-2">
          <CardTitle className="text-sm font-medium text-neutral">
            Margin Used
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold text-amber-400">
            ${pnlMetrics.totalMargin.toFixed(2)}
          </div>
          <p className="text-xs text-muted-foreground mt-1">
            Margin required for positions
          </p>
        </CardContent>
      </Card>

      {/* Win Rate */}
      <Card className="bg-dark border border-primary">
        <CardHeader className="pb-2">
          <CardTitle className="text-sm font-medium text-neutral">
            Win Rate
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold text-primary">
            {pnlMetrics.winRate.toFixed(1)}%
          </div>
          <div className="flex items-center gap-2 mt-1">
            <Badge variant="outline" className="text-xs">
              {pnlMetrics.profitablePositions}/{pnlMetrics.totalPositions}
            </Badge>
            <span className="text-xs text-muted-foreground">
              profitable
            </span>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default PnLDashboard;