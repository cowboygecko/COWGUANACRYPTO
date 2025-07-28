import { useState, useEffect } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Brain, TrendingUp, TrendingDown, Zap, AlertTriangle, Shield, Target } from "lucide-react";

export function AITradingInsights() {
  const [activeSignal, setActiveSignal] = useState(0);
  
  // Simulated AI signals
  const aiSignals = [
    {
      token: "Sheriff's Badge (BTC)",
      action: "LONG",
      confidence: 92,
      entry: 117700,
      target: 125000,
      stopLoss: 115000,
      reasoning: "Strong bullish momentum with institutional buying. RSI showing oversold bounce from 30 level. Volume spike indicates accumulation phase.",
      timeframe: "4H",
      risk: "LOW",
    },
    {
      token: "Golden Lasso (SOL)",
      action: "SHORT",
      confidence: 78,
      entry: 185,
      target: 170,
      stopLoss: 190,
      reasoning: "Bearish divergence on 4H chart. Breaking down from ascending wedge pattern. Selling pressure from large wallets detected.",
      timeframe: "1D",
      risk: "MEDIUM",
    },
    {
      token: "Desert Cactus (XRP)",
      action: "LONG",
      confidence: 85,
      entry: 3.14,
      target: 3.50,
      stopLoss: 3.00,
      reasoning: "Breakout from consolidation zone with high volume. Positive regulatory news driving sentiment. Support holding at $3.00 level.",
      timeframe: "2H",
      risk: "LOW",
    },
  ];

  // Rotate through signals
  useEffect(() => {
    const interval = setInterval(() => {
      setActiveSignal((prev) => (prev + 1) % aiSignals.length);
    }, 10000);
    return () => clearInterval(interval);
  }, []);

  const signal = aiSignals[activeSignal];

  return (
    <div className="space-y-6">
      {/* AI Signal Card */}
      <Card className="p-6 bg-gradient-to-br from-purple-900/20 to-blue-900/20 border-purple-700">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-xl font-bold text-white flex items-center">
            <Brain className="w-6 h-6 mr-2 text-purple-400" />
            AI Trading Signal #{activeSignal + 1}
          </h3>
          <div className="flex items-center space-x-2">
            <span className="text-sm text-gray-400">Confidence:</span>
            <div className="flex items-center">
              <Progress value={signal.confidence} className="w-20 h-2" />
              <span className="ml-2 text-white font-bold">{signal.confidence}%</span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Signal Details */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-gray-400">Asset:</span>
              <span className="text-white font-semibold">{signal.token}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-gray-400">Action:</span>
              <span className={`font-bold flex items-center ${
                signal.action === "LONG" ? "text-green-500" : "text-red-500"
              }`}>
                {signal.action}
                {signal.action === "LONG" ? <TrendingUp className="w-4 h-4 ml-1" /> : <TrendingDown className="w-4 h-4 ml-1" />}
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-gray-400">Entry Price:</span>
              <span className="text-white">${signal.entry.toLocaleString()}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-gray-400">Target:</span>
              <span className="text-green-400">${signal.target.toLocaleString()}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-gray-400">Stop Loss:</span>
              <span className="text-red-400">${signal.stopLoss.toLocaleString()}</span>
            </div>
          </div>

          {/* Risk and Timeframe */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-gray-400">Timeframe:</span>
              <span className="text-white font-semibold">{signal.timeframe}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-gray-400">Risk Level:</span>
              <span className={`font-semibold flex items-center ${
                signal.risk === "LOW" ? "text-green-500" : 
                signal.risk === "MEDIUM" ? "text-yellow-500" : 
                "text-red-500"
              }`}>
                {signal.risk === "LOW" ? <Shield className="w-4 h-4 mr-1" /> : 
                 signal.risk === "MEDIUM" ? <AlertTriangle className="w-4 h-4 mr-1" /> : 
                 <AlertTriangle className="w-4 h-4 mr-1" />}
                {signal.risk}
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-gray-400">R:R Ratio:</span>
              <span className="text-white font-semibold">
                1:{((Math.abs(signal.target - signal.entry) / Math.abs(signal.entry - signal.stopLoss)).toFixed(1))}
              </span>
            </div>
          </div>
        </div>

        {/* AI Reasoning */}
        <div className="mt-4 p-4 bg-gray-900/50 rounded-lg">
          <h4 className="text-sm font-semibold text-purple-400 mb-2">AI Analysis:</h4>
          <p className="text-sm text-gray-300">{signal.reasoning}</p>
        </div>

        {/* Action Buttons */}
        <div className="mt-4 flex gap-2">
          <Button 
            className="flex-1 bg-purple-600 hover:bg-purple-700"
            onClick={() => {/* Implement copy trade */}}
          >
            <Zap className="w-4 h-4 mr-2" />
            Copy Trade
          </Button>
          <Button 
            variant="outline" 
            className="flex-1"
            onClick={() => setActiveSignal((prev) => (prev + 1) % aiSignals.length)}
          >
            Next Signal
          </Button>
        </div>
      </Card>

      {/* AI Performance Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="p-4 bg-gray-900 border-gray-800">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-gray-400">Win Rate</span>
            <Target className="w-4 h-4 text-green-500" />
          </div>
          <div className="text-2xl font-bold text-white">73.8%</div>
          <div className="text-xs text-gray-500">Last 30 days</div>
        </Card>

        <Card className="p-4 bg-gray-900 border-gray-800">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-gray-400">Total Signals</span>
            <Brain className="w-4 h-4 text-purple-500" />
          </div>
          <div className="text-2xl font-bold text-white">842</div>
          <div className="text-xs text-gray-500">This month</div>
        </Card>

        <Card className="p-4 bg-gray-900 border-gray-800">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-gray-400">Avg Profit</span>
            <TrendingUp className="w-4 h-4 text-green-500" />
          </div>
          <div className="text-2xl font-bold text-green-500">+18.5%</div>
          <div className="text-xs text-gray-500">Per signal</div>
        </Card>

        <Card className="p-4 bg-gray-900 border-gray-800">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-gray-400">Active Bots</span>
            <Zap className="w-4 h-4 text-yellow-500" />
          </div>
          <div className="text-2xl font-bold text-white">24</div>
          <div className="text-xs text-gray-500">Running now</div>
        </Card>
      </div>
    </div>
  );
}