import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useQuery, useMutation } from "@tanstack/react-query";
import { queryClient } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { PieChart, Pie, Cell, BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import { Wallet, TrendingUp, TrendingDown, Shield, AlertTriangle, DollarSign, X } from "lucide-react";

export function ProfessionalPortfolio() {
  const { toast } = useToast();
  const [selectedPosition, setSelectedPosition] = useState<number | null>(null);

  // Fetch user data
  const { data: user } = useQuery({
    queryKey: ["/api/users/me"],
  });

  // Fetch positions
  const { data: positions } = useQuery({
    queryKey: ["/api/positions"],
    refetchInterval: 5000,
  });

  // Fetch trading stats
  const { data: tradingStats } = useQuery({
    queryKey: ["/api/trading/stats"],
    refetchInterval: 5000,
  });

  // Fetch tokens
  const { data: tokens } = useQuery({
    queryKey: ["/api/tokens"],
  });

  // Close position mutation
  const closePositionMutation = useMutation({
    mutationFn: async (positionId: number) => {
      const response = await fetch(`/api/positions/${positionId}/close`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
      });
      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.message || "Failed to close position");
      }
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/positions"] });
      queryClient.invalidateQueries({ queryKey: ["/api/trading/stats"] });
      toast({
        title: "Position Closed",
        description: "Position closed successfully",
      });
      setSelectedPosition(null);
    },
    onError: (error: Error) => {
      toast({
        title: "Failed to Close Position",
        description: error.message,
        variant: "destructive",
      });
    },
  });

  // Calculate portfolio metrics
  const openPositions = positions?.filter((p: any) => p.isOpen) || [];
  const closedPositions = positions?.filter((p: any) => !p.isOpen) || [];
  
  const totalBalance = (user?.solBalance || 0) + (user?.xrpBalance || 0) + (user?.usdtBalance || 0);
  const totalMarginUsed = tradingStats?.marginByCurrency 
    ? Object.values(tradingStats.marginByCurrency).reduce((sum: number, val: any) => sum + val, 0)
    : 0;
  const availableBalance = totalBalance - totalMarginUsed;
  const marginRatio = totalBalance > 0 ? (totalMarginUsed / totalBalance) * 100 : 0;

  // Portfolio allocation data
  const allocationData = [
    { name: "Available", value: availableBalance, color: "#10b981" },
    { name: "Used Margin", value: totalMarginUsed, color: "#f59e0b" },
  ];

  // Position distribution by token
  const positionsByToken = openPositions.reduce((acc: any, pos: any) => {
    const token = tokens?.find((t: any) => t.id === pos.tokenId);
    const key = token?.symbol || "Unknown";
    acc[key] = (acc[key] || 0) + 1;
    return acc;
  }, {});

  const distributionData = Object.entries(positionsByToken).map(([symbol, count]) => ({
    name: symbol,
    value: count as number,
    color: `#${Math.floor(Math.random()*16777215).toString(16)}`,
  }));

  // PnL history (simulated for demo)
  const pnlHistory = Array.from({ length: 7 }, (_, i) => {
    const date = new Date();
    date.setDate(date.getDate() - (6 - i));
    return {
      date: date.toLocaleDateString("en-US", { weekday: "short" }),
      pnl: Math.random() * 2000 - 1000,
    };
  });

  return (
    <div className="space-y-6">
      {/* Account Overview */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="p-6 bg-gradient-to-br from-gray-900 to-gray-950 border-gray-800">
          <div className="flex items-center justify-between mb-2">
            <h3 className="text-sm font-medium text-gray-400">Total Equity</h3>
            <Wallet className="w-5 h-5 text-amber-500" />
          </div>
          <div className="text-2xl font-bold text-white">
            ${(totalBalance + (tradingStats?.totalUnrealizedPnl || 0)).toFixed(2)}
          </div>
          <p className="text-xs text-gray-500 mt-1">Account value</p>
        </Card>

        <Card className="p-6 bg-gradient-to-br from-gray-900 to-gray-950 border-gray-800">
          <div className="flex items-center justify-between mb-2">
            <h3 className="text-sm font-medium text-gray-400">Available Balance</h3>
            <DollarSign className="w-5 h-5 text-green-500" />
          </div>
          <div className="text-2xl font-bold text-white">
            ${availableBalance.toFixed(2)}
          </div>
          <p className="text-xs text-gray-500 mt-1">Ready to trade</p>
        </Card>

        <Card className="p-6 bg-gradient-to-br from-gray-900 to-gray-950 border-gray-800">
          <div className="flex items-center justify-between mb-2">
            <h3 className="text-sm font-medium text-gray-400">Unrealized PnL</h3>
            {(tradingStats?.totalUnrealizedPnl || 0) >= 0 ? (
              <TrendingUp className="w-5 h-5 text-green-500" />
            ) : (
              <TrendingDown className="w-5 h-5 text-red-500" />
            )}
          </div>
          <div className={`text-2xl font-bold ${
            (tradingStats?.totalUnrealizedPnl || 0) >= 0 ? "text-green-500" : "text-red-500"
          }`}>
            ${(tradingStats?.totalUnrealizedPnl || 0).toFixed(2)}
          </div>
          <p className="text-xs text-gray-500 mt-1">Open positions</p>
        </Card>

        <Card className="p-6 bg-gradient-to-br from-gray-900 to-gray-950 border-gray-800">
          <div className="flex items-center justify-between mb-2">
            <h3 className="text-sm font-medium text-gray-400">Margin Ratio</h3>
            {marginRatio > 80 ? (
              <AlertTriangle className="w-5 h-5 text-red-500" />
            ) : (
              <Shield className="w-5 h-5 text-blue-500" />
            )}
          </div>
          <div className={`text-2xl font-bold ${
            marginRatio > 80 ? "text-red-500" : marginRatio > 50 ? "text-yellow-500" : "text-white"
          }`}>
            {marginRatio.toFixed(1)}%
          </div>
          <p className="text-xs text-gray-500 mt-1">Margin usage</p>
        </Card>
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Portfolio Allocation */}
        <Card className="p-6 bg-gray-950 border-gray-800">
          <h3 className="text-lg font-bold text-white mb-4">Portfolio Allocation</h3>
          <ResponsiveContainer width="100%" height={200}>
            <PieChart>
              <Pie
                data={allocationData}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={80}
                paddingAngle={5}
                dataKey="value"
              >
                {allocationData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip formatter={(value: any) => `$${value.toFixed(2)}`} />
            </PieChart>
          </ResponsiveContainer>
          <div className="mt-4 space-y-2">
            {allocationData.map((item) => (
              <div key={item.name} className="flex justify-between text-sm">
                <div className="flex items-center">
                  <div className="w-3 h-3 rounded-full mr-2" style={{ backgroundColor: item.color }} />
                  <span className="text-gray-400">{item.name}</span>
                </div>
                <span className="text-white font-semibold">${item.value.toFixed(2)}</span>
              </div>
            ))}
          </div>
        </Card>

        {/* Position Distribution */}
        <Card className="p-6 bg-gray-950 border-gray-800">
          <h3 className="text-lg font-bold text-white mb-4">Position Distribution</h3>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={distributionData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
              <XAxis dataKey="name" stroke="#9ca3af" />
              <YAxis stroke="#9ca3af" />
              <Tooltip />
              <Bar dataKey="value" fill="#f59e0b" />
            </BarChart>
          </ResponsiveContainer>
        </Card>

        {/* PnL History */}
        <Card className="p-6 bg-gray-950 border-gray-800">
          <h3 className="text-lg font-bold text-white mb-4">7-Day PnL</h3>
          <ResponsiveContainer width="100%" height={200}>
            <LineChart data={pnlHistory}>
              <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
              <XAxis dataKey="date" stroke="#9ca3af" />
              <YAxis stroke="#9ca3af" />
              <Tooltip formatter={(value: any) => `$${value.toFixed(2)}`} />
              <Line 
                type="monotone" 
                dataKey="pnl" 
                stroke="#10b981" 
                strokeWidth={2}
                dot={{ fill: "#10b981" }}
              />
            </LineChart>
          </ResponsiveContainer>
        </Card>
      </div>

      {/* Positions Table */}
      <Card className="p-6 bg-gray-950 border-gray-800">
        <Tabs defaultValue="open" className="w-full">
          <TabsList className="bg-gray-900 border-gray-800">
            <TabsTrigger value="open">Open Positions ({openPositions.length})</TabsTrigger>
            <TabsTrigger value="closed">Trade History ({closedPositions.length})</TabsTrigger>
          </TabsList>

          <TabsContent value="open" className="mt-4">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-gray-800">
                    <th className="text-left py-3 px-4 text-sm font-medium text-gray-400">Symbol</th>
                    <th className="text-left py-3 px-4 text-sm font-medium text-gray-400">Side</th>
                    <th className="text-right py-3 px-4 text-sm font-medium text-gray-400">Size</th>
                    <th className="text-right py-3 px-4 text-sm font-medium text-gray-400">Entry Price</th>
                    <th className="text-right py-3 px-4 text-sm font-medium text-gray-400">Mark Price</th>
                    <th className="text-right py-3 px-4 text-sm font-medium text-gray-400">PnL (ROE%)</th>
                    <th className="text-right py-3 px-4 text-sm font-medium text-gray-400">Margin</th>
                    <th className="text-center py-3 px-4 text-sm font-medium text-gray-400">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {openPositions.map((position: any) => {
                    const token = tokens?.find((t: any) => t.id === position.tokenId);
                    const currentPrice = token?.currentPrice || position.markPrice;
                    const pnl = position.type === "LONG"
                      ? (currentPrice - position.entryPrice) * position.size
                      : (position.entryPrice - currentPrice) * position.size;
                    const roe = (pnl / position.initialMargin) * 100;

                    return (
                      <tr key={position.id} className="border-b border-gray-800 hover:bg-gray-900">
                        <td className="py-3 px-4">
                          <div>
                            <div className="font-semibold text-white">{token?.symbol}</div>
                            <div className="text-xs text-gray-400">{token?.name}</div>
                          </div>
                        </td>
                        <td className="py-3 px-4">
                          <span className={`px-2 py-1 rounded text-xs font-semibold ${
                            position.type === "LONG" 
                              ? "bg-green-900/50 text-green-400"
                              : "bg-red-900/50 text-red-400"
                          }`}>
                            {position.type}
                          </span>
                        </td>
                        <td className="py-3 px-4 text-right text-white">
                          {position.size.toFixed(4)}
                        </td>
                        <td className="py-3 px-4 text-right text-white">
                          ${position.entryPrice.toFixed(2)}
                        </td>
                        <td className="py-3 px-4 text-right text-white">
                          ${currentPrice.toFixed(2)}
                        </td>
                        <td className={`py-3 px-4 text-right font-semibold ${
                          pnl >= 0 ? "text-green-500" : "text-red-500"
                        }`}>
                          ${pnl.toFixed(2)} ({roe.toFixed(2)}%)
                        </td>
                        <td className="py-3 px-4 text-right text-white">
                          {position.initialMargin.toFixed(2)} {position.collateralCurrency}
                        </td>
                        <td className="py-3 px-4 text-center">
                          <Button
                            size="sm"
                            variant="destructive"
                            onClick={() => closePositionMutation.mutate(position.id)}
                            disabled={closePositionMutation.isPending}
                          >
                            <X className="w-4 h-4" />
                          </Button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
              {openPositions.length === 0 && (
                <div className="text-center py-8 text-gray-400">
                  No open positions
                </div>
              )}
            </div>
          </TabsContent>

          <TabsContent value="closed" className="mt-4">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-gray-800">
                    <th className="text-left py-3 px-4 text-sm font-medium text-gray-400">Symbol</th>
                    <th className="text-left py-3 px-4 text-sm font-medium text-gray-400">Side</th>
                    <th className="text-right py-3 px-4 text-sm font-medium text-gray-400">Size</th>
                    <th className="text-right py-3 px-4 text-sm font-medium text-gray-400">Entry Price</th>
                    <th className="text-right py-3 px-4 text-sm font-medium text-gray-400">Exit Price</th>
                    <th className="text-right py-3 px-4 text-sm font-medium text-gray-400">PnL</th>
                    <th className="text-right py-3 px-4 text-sm font-medium text-gray-400">Closed At</th>
                  </tr>
                </thead>
                <tbody>
                  {closedPositions.map((position: any) => {
                    const token = tokens?.find((t: any) => t.id === position.tokenId);
                    return (
                      <tr key={position.id} className="border-b border-gray-800 hover:bg-gray-900">
                        <td className="py-3 px-4">
                          <div>
                            <div className="font-semibold text-white">{token?.symbol}</div>
                            <div className="text-xs text-gray-400">{token?.name}</div>
                          </div>
                        </td>
                        <td className="py-3 px-4">
                          <span className={`px-2 py-1 rounded text-xs font-semibold ${
                            position.type === "LONG" 
                              ? "bg-green-900/50 text-green-400"
                              : "bg-red-900/50 text-red-400"
                          }`}>
                            {position.type}
                          </span>
                        </td>
                        <td className="py-3 px-4 text-right text-white">
                          {position.size.toFixed(4)}
                        </td>
                        <td className="py-3 px-4 text-right text-white">
                          ${position.entryPrice.toFixed(2)}
                        </td>
                        <td className="py-3 px-4 text-right text-white">
                          ${(position.markPrice || position.entryPrice).toFixed(2)}
                        </td>
                        <td className={`py-3 px-4 text-right font-semibold ${
                          (position.pnl || 0) >= 0 ? "text-green-500" : "text-red-500"
                        }`}>
                          ${(position.pnl || 0).toFixed(2)}
                        </td>
                        <td className="py-3 px-4 text-right text-gray-400">
                          {position.closedAt ? new Date(position.closedAt).toLocaleString() : "-"}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
              {closedPositions.length === 0 && (
                <div className="text-center py-8 text-gray-400">
                  No trade history
                </div>
              )}
            </div>
          </TabsContent>
        </Tabs>
      </Card>
    </div>
  );
}