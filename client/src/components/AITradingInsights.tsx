import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';

const AITradingInsights: React.FC = () => {
  const aiPredictions = [
    {
      asset: "BTC",
      prediction: "BULLISH",
      confidence: 87,
      targetPrice: "$67,500",
      timeframe: "7 days",
      reasoning: "Strong institutional inflows and technical breakout pattern"
    },
    {
      asset: "ETH",
      prediction: "BULLISH",
      confidence: 82,
      targetPrice: "$3,650",
      timeframe: "5 days",
      reasoning: "Layer 2 adoption surge and upcoming network upgrades"
    },
    {
      asset: "SOL",
      prediction: "NEUTRAL",
      confidence: 65,
      targetPrice: "$195",
      timeframe: "3 days",
      reasoning: "Mixed signals from ecosystem growth vs market conditions"
    }
  ];

  const marketSignals = [
    { name: "RSI Divergence", status: "DETECTED", strength: 78, description: "Bullish divergence on 4H chart" },
    { name: "Volume Analysis", status: "POSITIVE", strength: 85, description: "Above average buying volume" },
    { name: "Whale Activity", status: "ACTIVE", strength: 92, description: "Large accumulation detected" },
    { name: "Social Sentiment", status: "BULLISH", strength: 73, description: "Positive sentiment trending" }
  ];

  const getPredictionColor = (prediction: string) => {
    switch (prediction) {
      case 'BULLISH': return 'bg-green-600 text-white';
      case 'BEARISH': return 'bg-red-600 text-white';
      default: return 'bg-gray-600 text-white';
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'DETECTED':
      case 'POSITIVE':
      case 'ACTIVE':
      case 'BULLISH': return 'text-green-400';
      case 'NEGATIVE':
      case 'BEARISH': return 'text-red-400';
      default: return 'text-gray-400';
    }
  };

  return (
    <Card className="bg-gradient-to-br from-violet-900/40 to-fuchsia-900/40 border-2 border-violet-400/70 shadow-2xl shadow-violet-500/30">
      <CardHeader>
        <div className="text-center">
          <Badge className="bg-violet-600 text-white px-4 py-2 text-lg font-bold mb-4">
            🤖 AI TRADING INSIGHTS 🤖
          </Badge>
          <CardTitle className="text-3xl font-bold text-violet-200 mb-2">
            Next-Generation Market Analysis
          </CardTitle>
          <p className="text-violet-100">
            Powered by advanced machine learning algorithms
          </p>
        </div>
      </CardHeader>
      
      <CardContent className="space-y-6">
        {/* AI Predictions */}
        <div>
          <h3 className="text-violet-200 font-bold text-xl mb-4 flex items-center gap-2">
            🎯 AI Price Predictions
          </h3>
          <div className="space-y-4">
            {aiPredictions.map((prediction, index) => (
              <div
                key={index}
                className="bg-violet-800/30 border border-violet-400/50 rounded-lg p-4"
              >
                <div className="flex justify-between items-start mb-3">
                  <div className="flex items-center gap-3">
                    <div className="text-white font-bold text-lg">{prediction.asset}</div>
                    <Badge className={getPredictionColor(prediction.prediction)}>
                      {prediction.prediction}
                    </Badge>
                    <div className="text-violet-300 text-sm">{prediction.timeframe}</div>
                  </div>
                  <div className="text-right">
                    <div className="text-violet-200 font-bold">{prediction.targetPrice}</div>
                    <div className="text-violet-300 text-sm">{prediction.confidence}% confidence</div>
                  </div>
                </div>
                <Progress value={prediction.confidence} className="mb-2 h-2" />
                <p className="text-violet-100 text-sm">{prediction.reasoning}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Market Signals */}
        <div>
          <h3 className="text-violet-200 font-bold text-xl mb-4 flex items-center gap-2">
            📡 Live Market Signals
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {marketSignals.map((signal, index) => (
              <div
                key={index}
                className="bg-violet-800/30 border border-violet-400/50 rounded-lg p-4"
              >
                <div className="flex justify-between items-center mb-2">
                  <div className="text-violet-200 font-bold">{signal.name}</div>
                  <div className={`font-bold ${getStatusColor(signal.status)}`}>
                    {signal.status}
                  </div>
                </div>
                <div className="mb-2">
                  <div className="flex justify-between text-sm mb-1">
                    <span className="text-violet-300">Strength</span>
                    <span className="text-violet-200">{signal.strength}%</span>
                  </div>
                  <Progress value={signal.strength} className="h-1" />
                </div>
                <p className="text-violet-100 text-sm">{signal.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* AI Trading Bot Status */}
        <div className="bg-gradient-to-r from-violet-600/20 to-fuchsia-600/20 border border-violet-400/50 rounded-xl p-6">
          <h3 className="text-violet-200 font-bold text-xl mb-4 text-center">
            🎪 AI Trading Bot Performance
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
            <div>
              <div className="text-green-400 text-2xl font-bold">+234%</div>
              <div className="text-green-300 text-sm">Total Return</div>
            </div>
            <div>
              <div className="text-violet-400 text-2xl font-bold">78%</div>
              <div className="text-violet-300 text-sm">Win Rate</div>
            </div>
            <div>
              <div className="text-blue-400 text-2xl font-bold">1.4%</div>
              <div className="text-blue-300 text-sm">Max Drawdown</div>
            </div>
            <div>
              <div className="text-orange-400 text-2xl font-bold">1,247</div>
              <div className="text-orange-300 text-sm">Total Trades</div>
            </div>
          </div>
          <div className="mt-4 text-center">
            <Button className="bg-violet-600 hover:bg-violet-500 text-white px-6 py-2">
              Enable AI Trading Bot
            </Button>
          </div>
        </div>

        {/* Risk Assessment */}
        <div className="bg-violet-800/30 border border-violet-400/50 rounded-xl p-6">
          <h3 className="text-violet-200 font-bold text-xl mb-4 text-center">
            ⚖️ AI Risk Assessment
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="text-center">
              <div className="text-green-400 text-2xl font-bold">LOW</div>
              <div className="text-green-300 text-sm">Market Risk</div>
              <div className="text-green-200 text-xs mt-1">Stable conditions detected</div>
            </div>
            <div className="text-center">
              <div className="text-yellow-400 text-2xl font-bold">MEDIUM</div>
              <div className="text-yellow-300 text-sm">Volatility Risk</div>
              <div className="text-yellow-200 text-xs mt-1">Moderate price swings expected</div>
            </div>
            <div className="text-center">
              <div className="text-green-400 text-2xl font-bold">LOW</div>
              <div className="text-green-300 text-sm">Liquidity Risk</div>
              <div className="text-green-200 text-xs mt-1">High liquidity across markets</div>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default AITradingInsights;