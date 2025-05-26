import React from 'react';
import { TrendingUp, TrendingDown, DollarSign, Percent } from 'lucide-react';

interface ProfitTrackerProps {
  totalProfit: number;
  todayProfit: number;
  winRate: number;
  totalTrades: number;
}

const ProfitTracker: React.FC<ProfitTrackerProps> = ({
  totalProfit,
  todayProfit,
  winRate,
  totalTrades
}) => {
  return (
    <div className="bg-[#111111] rounded-xl p-6 border border-[#222222]">
      <h3 className="text-lg font-bold mb-4 flex items-center">
        <DollarSign className="w-5 h-5 mr-2 text-[#00ffa3]" />
        Profit Tracker
      </h3>
      
      <div className="grid grid-cols-2 gap-4">
        <div className="text-center p-4 bg-[#0a0a0a] rounded-lg border border-[#333333]">
          <div className={`text-2xl font-bold ${totalProfit >= 0 ? 'text-[#00ffa3]' : 'text-red-400'}`}>
            ${Math.abs(totalProfit).toLocaleString()}
          </div>
          <div className="text-sm text-gray-400 flex items-center justify-center mt-1">
            {totalProfit >= 0 ? (
              <TrendingUp className="w-4 h-4 mr-1" />
            ) : (
              <TrendingDown className="w-4 h-4 mr-1" />
            )}
            Total P&L
          </div>
        </div>
        
        <div className="text-center p-4 bg-[#0a0a0a] rounded-lg border border-[#333333]">
          <div className={`text-2xl font-bold ${todayProfit >= 0 ? 'text-[#00ffa3]' : 'text-red-400'}`}>
            ${Math.abs(todayProfit).toLocaleString()}
          </div>
          <div className="text-sm text-gray-400 flex items-center justify-center mt-1">
            {todayProfit >= 0 ? (
              <TrendingUp className="w-4 h-4 mr-1" />
            ) : (
              <TrendingDown className="w-4 h-4 mr-1" />
            )}
            Today's P&L
          </div>
        </div>
        
        <div className="text-center p-4 bg-[#0a0a0a] rounded-lg border border-[#333333]">
          <div className="text-2xl font-bold text-blue-400">
            {winRate}%
          </div>
          <div className="text-sm text-gray-400 flex items-center justify-center mt-1">
            <Percent className="w-4 h-4 mr-1" />
            Win Rate
          </div>
        </div>
        
        <div className="text-center p-4 bg-[#0a0a0a] rounded-lg border border-[#333333]">
          <div className="text-2xl font-bold text-yellow-400">
            {totalTrades}
          </div>
          <div className="text-sm text-gray-400 mt-1">
            Total Trades
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfitTracker;