import { useState, useEffect } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Slider } from "@/components/ui/slider";
import { useQuery, useMutation } from "@tanstack/react-query";
import { queryClient } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { TrendingUp, TrendingDown, DollarSign, Percent, Shield, AlertTriangle } from "lucide-react";

interface OrderBookEntry {
  price: number;
  size: number;
  total: number;
}

export function AdvancedTradingTerminal() {
  const { toast } = useToast();
  const [selectedToken, setSelectedToken] = useState(1);
  const [orderType, setOrderType] = useState<"market" | "limit" | "stop-limit">("market");
  const [side, setSide] = useState<"LONG" | "SHORT">("LONG");
  const [leverage, setLeverage] = useState(10);
  const [size, setSize] = useState("");
  const [price, setPrice] = useState("");
  const [stopPrice, setStopPrice] = useState("");
  const [marginType, setMarginType] = useState<"isolated" | "cross">("isolated");
  const [collateralCurrency, setCollateralCurrency] = useState<"USDT" | "SOL" | "XRP">("USDT");

  // Fetch tokens
  const { data: tokens } = useQuery({
    queryKey: ["/api/tokens"],
  });

  // Fetch order book
  const { data: orderBook } = useQuery({
    queryKey: ["/api/orderbook", selectedToken],
    enabled: !!selectedToken,
    refetchInterval: 2000,
  });

  // Fetch recent trades
  const { data: recentTrades } = useQuery({
    queryKey: ["/api/trades", selectedToken],
    enabled: !!selectedToken,
    refetchInterval: 3000,
  });

  // Fetch user positions
  const { data: positions } = useQuery({
    queryKey: ["/api/positions"],
    refetchInterval: 5000,
  });

  // Fetch trading stats
  const { data: tradingStats } = useQuery({
    queryKey: ["/api/trading/stats"],
    refetchInterval: 5000,
  });

  // Create position mutation
  const createPositionMutation = useMutation({
    mutationFn: async (data: any) => {
      const response = await fetch("/api/positions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify(data),
      });
      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.message || "Failed to create position");
      }
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/positions"] });
      queryClient.invalidateQueries({ queryKey: ["/api/trading/stats"] });
      toast({
        title: "Position Created",
        description: `${side} position opened successfully`,
      });
      setSize("");
      setPrice("");
      setStopPrice("");
    },
    onError: (error: Error) => {
      toast({
        title: "Failed to Create Position",
        description: error.message,
        variant: "destructive",
      });
    },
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
    },
    onError: (error: Error) => {
      toast({
        title: "Failed to Close Position",
        description: error.message,
        variant: "destructive",
      });
    },
  });

  const handleSubmit = () => {
    if (!size || parseFloat(size) <= 0) {
      toast({
        title: "Invalid Size",
        description: "Please enter a valid position size",
        variant: "destructive",
      });
      return;
    }

    createPositionMutation.mutate({
      tokenId: selectedToken,
      type: side,
      size: parseFloat(size),
      leverage,
      marginType,
      collateralCurrency,
    });
  };

  const selectedTokenData = tokens?.find((t: any) => t.id === selectedToken);
  const estimatedMargin = selectedTokenData 
    ? (parseFloat(size) || 0) * selectedTokenData.currentPrice / leverage
    : 0;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-4 gap-4">
      {/* Trading Pairs List */}
      <Card className="lg:col-span-1 p-4 bg-gray-950 border-gray-800">
        <h3 className="text-lg font-bold mb-4 text-white">Trading Pairs</h3>
        <div className="space-y-2 max-h-[600px] overflow-y-auto">
          {tokens?.map((token: any) => (
            <div
              key={token.id}
              onClick={() => setSelectedToken(token.id)}
              className={`p-3 rounded cursor-pointer transition-all ${
                selectedToken === token.id
                  ? "bg-amber-900/30 border border-amber-600"
                  : "bg-gray-900 hover:bg-gray-800"
              }`}
            >
              <div className="flex justify-between items-center">
                <div>
                  <div className="font-semibold text-white">{token.symbol}</div>
                  <div className="text-xs text-gray-400">{token.name}</div>
                </div>
                <div className="text-right">
                  <div className="text-white">${token.currentPrice.toFixed(2)}</div>
                  <div className={`text-xs flex items-center ${
                    token.priceChange24h >= 0 ? "text-green-500" : "text-red-500"
                  }`}>
                    {token.priceChange24h >= 0 ? <TrendingUp className="w-3 h-3 mr-1" /> : <TrendingDown className="w-3 h-3 mr-1" />}
                    {Math.abs(token.priceChange24h).toFixed(2)}%
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </Card>

      {/* Order Book */}
      <Card className="lg:col-span-1 p-4 bg-gray-950 border-gray-800">
        <h3 className="text-lg font-bold mb-4 text-white">Order Book</h3>
        {orderBook && (
          <div>
            <div className="text-sm text-gray-400 mb-2">
              Spread: ${orderBook.spread.toFixed(2)} ({((orderBook.spread / orderBook.midPrice) * 100).toFixed(3)}%)
            </div>
            
            {/* Asks */}
            <div className="space-y-1 mb-4">
              {orderBook.asks.slice(0, 10).reverse().map((ask: OrderBookEntry, i: number) => (
                <div key={i} className="grid grid-cols-3 text-xs">
                  <div className="text-red-500">{ask.price.toFixed(2)}</div>
                  <div className="text-gray-400 text-right">{ask.size.toFixed(4)}</div>
                  <div className="text-gray-500 text-right">{ask.total.toFixed(4)}</div>
                </div>
              ))}
            </div>
            
            {/* Mid Price */}
            <div className="py-2 text-center font-bold text-lg text-white border-y border-gray-800">
              ${orderBook.midPrice.toFixed(2)}
            </div>
            
            {/* Bids */}
            <div className="space-y-1 mt-4">
              {orderBook.bids.slice(0, 10).map((bid: OrderBookEntry, i: number) => (
                <div key={i} className="grid grid-cols-3 text-xs">
                  <div className="text-green-500">{bid.price.toFixed(2)}</div>
                  <div className="text-gray-400 text-right">{bid.size.toFixed(4)}</div>
                  <div className="text-gray-500 text-right">{bid.total.toFixed(4)}</div>
                </div>
              ))}
            </div>
          </div>
        )}
      </Card>

      {/* Main Trading Interface */}
      <Card className="lg:col-span-2 p-6 bg-gray-950 border-gray-800">
        <div className="mb-6">
          <h2 className="text-2xl font-bold text-white mb-2">
            {selectedTokenData?.name} ({selectedTokenData?.symbol})
          </h2>
          <div className="flex gap-4 text-sm">
            <div>
              <span className="text-gray-400">Price:</span>
              <span className="text-white ml-2">${selectedTokenData?.currentPrice.toFixed(2)}</span>
            </div>
            <div>
              <span className="text-gray-400">24h Volume:</span>
              <span className="text-white ml-2">${selectedTokenData?.volume24h.toFixed(0)}</span>
            </div>
            <div>
              <span className="text-gray-400">Open Interest:</span>
              <span className="text-white ml-2">${selectedTokenData?.openInterest.toFixed(0)}</span>
            </div>
          </div>
        </div>

        {/* Trading Form */}
        <div className="space-y-4">
          {/* Side Selection */}
          <div className="grid grid-cols-2 gap-2">
            <Button
              onClick={() => setSide("LONG")}
              className={`font-bold ${
                side === "LONG"
                  ? "bg-green-600 hover:bg-green-700 text-white"
                  : "bg-gray-800 hover:bg-gray-700 text-gray-400"
              }`}
            >
              LONG <TrendingUp className="ml-2 w-4 h-4" />
            </Button>
            <Button
              onClick={() => setSide("SHORT")}
              className={`font-bold ${
                side === "SHORT"
                  ? "bg-red-600 hover:bg-red-700 text-white"
                  : "bg-gray-800 hover:bg-gray-700 text-gray-400"
              }`}
            >
              SHORT <TrendingDown className="ml-2 w-4 h-4" />
            </Button>
          </div>

          {/* Order Type */}
          <Select value={orderType} onValueChange={(v: any) => setOrderType(v)}>
            <SelectTrigger className="bg-gray-900 border-gray-700 text-white">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="market">Market Order</SelectItem>
              <SelectItem value="limit">Limit Order</SelectItem>
              <SelectItem value="stop-limit">Stop-Limit Order</SelectItem>
            </SelectContent>
          </Select>

          {/* Size Input */}
          <div>
            <label className="text-sm text-gray-400 mb-1 block">Size ({selectedTokenData?.symbol})</label>
            <Input
              type="number"
              value={size}
              onChange={(e) => setSize(e.target.value)}
              placeholder="0.00"
              className="bg-gray-900 border-gray-700 text-white"
            />
          </div>

          {/* Price Input (for limit orders) */}
          {orderType !== "market" && (
            <div>
              <label className="text-sm text-gray-400 mb-1 block">Price (USDT)</label>
              <Input
                type="number"
                value={price}
                onChange={(e) => setPrice(e.target.value)}
                placeholder="0.00"
                className="bg-gray-900 border-gray-700 text-white"
              />
            </div>
          )}

          {/* Stop Price (for stop-limit orders) */}
          {orderType === "stop-limit" && (
            <div>
              <label className="text-sm text-gray-400 mb-1 block">Stop Price (USDT)</label>
              <Input
                type="number"
                value={stopPrice}
                onChange={(e) => setStopPrice(e.target.value)}
                placeholder="0.00"
                className="bg-gray-900 border-gray-700 text-white"
              />
            </div>
          )}

          {/* Leverage Slider */}
          <div>
            <div className="flex justify-between mb-2">
              <label className="text-sm text-gray-400">Leverage</label>
              <span className="text-white font-bold">{leverage}x</span>
            </div>
            <Slider
              value={[leverage]}
              onValueChange={(v) => setLeverage(v[0])}
              max={200}
              min={1}
              step={1}
              className="cursor-pointer"
            />
            <div className="flex justify-between text-xs text-gray-500 mt-1">
              <span>1x</span>
              <span>50x</span>
              <span>100x</span>
              <span>150x</span>
              <span>200x</span>
            </div>
          </div>

          {/* Margin Type */}
          <div className="grid grid-cols-2 gap-2">
            <Button
              onClick={() => setMarginType("isolated")}
              className={`text-sm ${
                marginType === "isolated"
                  ? "bg-amber-600 hover:bg-amber-700 text-white"
                  : "bg-gray-800 hover:bg-gray-700 text-gray-400"
              }`}
            >
              <Shield className="w-4 h-4 mr-2" />
              Isolated
            </Button>
            <Button
              onClick={() => setMarginType("cross")}
              className={`text-sm ${
                marginType === "cross"
                  ? "bg-amber-600 hover:bg-amber-700 text-white"
                  : "bg-gray-800 hover:bg-gray-700 text-gray-400"
              }`}
            >
              <AlertTriangle className="w-4 h-4 mr-2" />
              Cross
            </Button>
          </div>

          {/* Collateral Currency */}
          <Select value={collateralCurrency} onValueChange={(v: any) => setCollateralCurrency(v)}>
            <SelectTrigger className="bg-gray-900 border-gray-700 text-white">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="USDT">USDT Collateral</SelectItem>
              <SelectItem value="SOL">SOL Collateral</SelectItem>
              <SelectItem value="XRP">XRP Collateral</SelectItem>
            </SelectContent>
          </Select>

          {/* Position Summary */}
          <div className="bg-gray-900 p-4 rounded-lg space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-gray-400">Estimated Margin:</span>
              <span className="text-white">{estimatedMargin.toFixed(2)} {collateralCurrency}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-400">Maker Fee (0.02%):</span>
              <span className="text-white">{(estimatedMargin * 0.0002).toFixed(4)} {collateralCurrency}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-400">Taker Fee (0.06%):</span>
              <span className="text-white">{(estimatedMargin * 0.0006).toFixed(4)} {collateralCurrency}</span>
            </div>
          </div>

          {/* Submit Button */}
          <Button
            onClick={handleSubmit}
            disabled={createPositionMutation.isPending}
            className={`w-full font-bold text-lg py-6 ${
              side === "LONG"
                ? "bg-green-600 hover:bg-green-700"
                : "bg-red-600 hover:bg-red-700"
            } text-white`}
          >
            {createPositionMutation.isPending ? "Creating Position..." : `${side} ${selectedTokenData?.symbol}`}
          </Button>
        </div>

        {/* Trading Stats */}
        {tradingStats && (
          <div className="mt-6 grid grid-cols-3 gap-4 text-center">
            <div className="bg-gray-900 p-3 rounded">
              <div className="text-xs text-gray-400">Total Margin</div>
              <div className="text-lg font-bold text-white">
                {tradingStats.marginByCurrency.USDT.toFixed(2)} USDT
              </div>
            </div>
            <div className="bg-gray-900 p-3 rounded">
              <div className="text-xs text-gray-400">Unrealized PnL</div>
              <div className={`text-lg font-bold ${
                tradingStats.totalUnrealizedPnl >= 0 ? "text-green-500" : "text-red-500"
              }`}>
                ${tradingStats.totalUnrealizedPnl.toFixed(2)}
              </div>
            </div>
            <div className="bg-gray-900 p-3 rounded">
              <div className="text-xs text-gray-400">Open Positions</div>
              <div className="text-lg font-bold text-white">
                {tradingStats.openPositions}
              </div>
            </div>
          </div>
        )}

        {/* Recent Trades */}
        <div className="mt-6">
          <h3 className="text-lg font-bold text-white mb-3">Recent Trades</h3>
          <div className="space-y-1 max-h-40 overflow-y-auto">
            {recentTrades?.slice(0, 20).map((trade: any) => (
              <div key={trade.id} className="grid grid-cols-4 text-xs text-gray-400">
                <div>{new Date(trade.timestamp).toLocaleTimeString()}</div>
                <div className={trade.side === "BUY" ? "text-green-500" : "text-red-500"}>
                  {trade.side}
                </div>
                <div className="text-right">{trade.price.toFixed(2)}</div>
                <div className="text-right">{trade.size.toFixed(4)}</div>
              </div>
            ))}
          </div>
        </div>
      </Card>
    </div>
  );
}