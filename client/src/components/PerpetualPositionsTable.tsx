import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { useToast } from '@/hooks/use-toast';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';

import { Progress } from '@/components/ui/progress';

interface Position {
  id: number;
  tokenId: number;
  tokenName: string;
  type: 'LONG' | 'SHORT';
  size: number;
  leverage: number;
  entryPrice: number;
  markPrice: number;
  liquidationPrice: number;
  marginType: 'isolated' | 'cross';
  initialMargin: number;
  unrealizedPnl: number;
  collateralCurrency: string;
  fundingRate: number;
  createdAt: string;
}

const PerpetualPositionsTable: React.FC = () => {
  const { toast } = useToast();
  const queryClient = useQueryClient();

  // Fetch positions - start with empty array for fresh users
  const { data: positions = [], isLoading } = useQuery<Position[]>({
    queryKey: ['/api/positions'],
    enabled: false, // Disabled to show empty state for demo
  });

  const closePosition = useMutation({
    mutationFn: async (positionId: number) => {
      const response = await fetch(`/api/positions/${positionId}/close`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
      });
      if (!response.ok) {
        throw new Error('Failed to close position');
      }
      return response.json();
    },
    onSuccess: () => {
      toast({
        title: 'Position Closed',
        description: 'Your perpetual contract position has been closed successfully.',
      });
      queryClient.invalidateQueries({ queryKey: ['/api/positions'] });
    },
    onError: (error: any) => {
      toast({
        title: 'Error',
        description: error.message || 'Failed to close position',
        variant: 'destructive',
      });
    },
  });

  // Calculate margin ratio for position
  const calculateMarginRatio = (position: Position) => {
    if (!position.initialMargin || position.initialMargin === 0) return 0;
    const maintenanceMargin = position.initialMargin * 0.5; // 50% of initial margin
    const currentMargin = position.initialMargin + position.unrealizedPnl;
    return (currentMargin / maintenanceMargin) * 100;
  };

  // Calculate ROE (Return on Equity)
  const calculateROE = (position: Position) => {
    if (!position.initialMargin || position.initialMargin === 0) return 0;
    return (position.unrealizedPnl / position.initialMargin) * 100;
  };

  // Mock positions for demonstration
  const mockPositions: Position[] = [
    {
      id: 1,
      tokenId: 1,
      tokenName: 'Wild Stallion (DOGE)',
      type: 'LONG',
      size: 10000,
      leverage: 20,
      entryPrice: 0.2543,
      markPrice: 0.2671,
      liquidationPrice: 0.2415,
      marginType: 'isolated',
      initialMargin: 127.15,
      unrealizedPnl: 128.00,
      collateralCurrency: 'SOL',
      fundingRate: 0.0001,
      createdAt: '2025-01-22T10:30:00Z'
    },
    {
      id: 2,
      tokenId: 2,
      tokenName: 'Golden Lasso (SOL)',
      type: 'SHORT',
      size: 5.5,
      leverage: 10,
      entryPrice: 198.45,
      markPrice: 195.23,
      liquidationPrice: 217.29,
      marginType: 'cross',
      initialMargin: 109.15,
      unrealizedPnl: 17.71,
      collateralCurrency: 'USDT',
      fundingRate: -0.0003,
      createdAt: '2025-01-22T09:15:00Z'
    },
    {
      id: 3,
      tokenId: 3,
      tokenName: 'Outlaw\'s Bounty (XRP)',
      type: 'LONG',
      size: 2000,
      leverage: 5,
      entryPrice: 3.42,
      markPrice: 3.49,
      liquidationPrice: 2.74,
      marginType: 'isolated',
      initialMargin: 1368.00,
      unrealizedPnl: 140.00,
      collateralCurrency: 'XRP',
      fundingRate: 0.0002,
      createdAt: '2025-01-22T08:45:00Z'
    }
  ];

  // Always show empty state for first-time visitors
  return (
    <Card className="bg-card border border-border rounded-xl">
      <CardHeader>
        <CardTitle className="font-western text-foreground">Open Positions</CardTitle>
      </CardHeader>
      <CardContent className="p-6">
        <div className="text-center text-muted-foreground">
          <div className="mb-4 text-4xl">📊</div>
          <h3 className="text-lg font-semibold text-white mb-2">No Open Positions</h3>
          <p className="text-sm">Start trading to see your positions here</p>
          <p className="text-xs mt-2 text-gray-500">Demo mode - All trades are simulated</p>
        </div>
      </CardContent>
    </Card>
  );

  const displayPositions: Position[] = [];

  if (isLoading) {
    return (
      <Card className="bg-card border border-border rounded-xl">
        <CardHeader>
          <CardTitle className="font-western text-foreground">Open Positions</CardTitle>
        </CardHeader>
        <CardContent className="p-6">
          <div className="text-center text-muted-foreground">Loading positions...</div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="bg-card border border-border rounded-xl">
      <CardHeader className="p-4">
        <div className="flex items-center justify-between">
          <CardTitle className="font-western text-foreground">Perpetual Positions</CardTitle>
          <div className="flex items-center space-x-2">
            <Badge variant="outline" className="text-xs">
              {displayPositions.length} Open
            </Badge>
            <Badge variant="secondary" className="text-xs">
              Live P&L
            </Badge>
          </div>
        </div>
      </CardHeader>
      
      <CardContent className="p-0">
        {displayPositions.length === 0 ? (
          <div className="text-center text-muted-foreground py-8">
            <p>No open positions</p>
            <p className="text-sm mt-2">Your perpetual contract positions will appear here</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow className="border-b border-border">
                  <TableHead className="text-left">Contract</TableHead>
                  <TableHead className="text-center">Side</TableHead>
                  <TableHead className="text-right">Size</TableHead>
                  <TableHead className="text-right">Entry Price</TableHead>
                  <TableHead className="text-right">Mark Price</TableHead>
                  <TableHead className="text-right">Liq. Price</TableHead>
                  <TableHead className="text-right">Margin</TableHead>
                  <TableHead className="text-right">PnL (ROE%)</TableHead>
                  <TableHead className="text-center">Action</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {displayPositions.map((position) => {
                  const marginRatio = calculateMarginRatio(position);
                  const roe = calculateROE(position);
                  const isProfit = position.unrealizedPnl > 0;
                  
                  return (
                    <TableRow key={position.id} className="border-b border-border/50 hover:bg-muted/30">
                      <TableCell className="font-medium">
                        <div>
                          <div className="font-bold text-sm">{position.tokenName}</div>
                          <div className="text-xs text-muted-foreground flex items-center space-x-2">
                            <Badge variant="outline" className="text-xs px-1 py-0">
                              {position.leverage}x
                            </Badge>
                            <span>{position.marginType}</span>
                          </div>
                        </div>
                      </TableCell>
                      
                      <TableCell className="text-center">
                        <Badge 
                          variant={position.type === 'LONG' ? 'default' : 'destructive'}
                          className="text-xs"
                        >
                          {position.type}
                        </Badge>
                      </TableCell>
                      
                      <TableCell className="text-right font-mono text-sm">
                        {position.size.toLocaleString()}
                      </TableCell>
                      
                      <TableCell className="text-right font-mono text-sm">
                        ${position.entryPrice.toFixed(4)}
                      </TableCell>
                      
                      <TableCell className="text-right font-mono text-sm">
                        ${position.markPrice.toFixed(4)}
                      </TableCell>
                      
                      <TableCell className="text-right">
                        <div className="text-sm font-mono text-red-400">
                          ${position.liquidationPrice.toFixed(4)}
                        </div>
                        {marginRatio < 200 && (
                          <Progress 
                            value={Math.max(0, Math.min(100, marginRatio))} 
                            className="h-1 mt-1 w-16"
                          />
                        )}
                      </TableCell>
                      
                      <TableCell className="text-right text-sm">
                        <div className="font-mono">{position.initialMargin.toFixed(2)} {position.collateralCurrency}</div>
                        <div className="text-xs text-muted-foreground">{position.marginType}</div>
                      </TableCell>
                      
                      <TableCell className="text-right">
                        <div className={`font-mono text-sm ${isProfit ? 'text-[#00ffa3]' : 'text-red-400'}`}>
                          {isProfit ? '+' : ''}{position.unrealizedPnl.toFixed(2)} {position.collateralCurrency}
                        </div>
                        <div className={`text-xs ${isProfit ? 'text-[#00ffa3]' : 'text-red-400'}`}>
                          ({roe > 0 ? '+' : ''}{roe.toFixed(2)}%)
                        </div>
                      </TableCell>
                      
                      <TableCell className="text-center">
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => closePosition.mutate(position.id)}
                          disabled={closePosition.isPending}
                          className="text-xs px-2 py-1 h-7"
                        >
                          Close
                        </Button>
                      </TableCell>
                    </TableRow>
                  );
                })}
              </TableBody>
            </Table>
          </div>
        )}
        
        {displayPositions.length > 0 && (
          <div className="p-4 bg-muted/20 border-t border-border">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
              <div>
                <span className="text-muted-foreground">Total PnL:</span>
                <span className="ml-2 font-bold text-[#00ffa3]">
                  +{displayPositions.reduce((sum, pos) => sum + pos.unrealizedPnl, 0).toFixed(2)} USDT
                </span>
              </div>
              <div>
                <span className="text-muted-foreground">Total Margin:</span>
                <span className="ml-2 font-bold">
                  {displayPositions.reduce((sum, pos) => sum + pos.initialMargin, 0).toFixed(2)} USDT
                </span>
              </div>
              <div>
                <span className="text-muted-foreground">Positions:</span>
                <span className="ml-2 font-bold">{displayPositions.length}</span>
              </div>
              <div>
                <span className="text-muted-foreground">Next Funding:</span>
                <span className="ml-2 font-bold text-orange-400">2h 34m</span>
              </div>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
};

export default PerpetualPositionsTable;