import React, { useState } from 'react';
import { X, BarChart3, Eye, EyeOff } from 'lucide-react';
import { Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import { useTrading } from '@/contexts/TradingContext';
import { formatTokenAddress, formatPrice } from '@/lib/utils';
import { DEFAULT_CHART_DATA } from '@/lib/constants';

interface PopupChartProps {
  title: string;
  iconName?: string;
  position?: 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right';
}

const PopupChart: React.FC<PopupChartProps> = ({ 
  title, 
  iconName = 'chart-line',
  position = 'top-left' 
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);
  const { selectedToken, isLoadingTokens } = useTrading();

  const chartData = DEFAULT_CHART_DATA.prices.map((price, index) => ({
    time: DEFAULT_CHART_DATA.times[index],
    price
  }));

  const getPositionClasses = () => {
    switch (position) {
      case 'top-left':
        return 'top-4 left-4';
      case 'top-right':
        return 'top-4 right-4';
      case 'bottom-left':
        return 'bottom-4 left-4';
      case 'bottom-right':
        return 'bottom-4 right-4';
      default:
        return 'top-4 left-4';
    }
  };

  if (!isOpen) {
    return (
      <div className={`fixed ${getPositionClasses()} z-30`}>
        <button
          onClick={() => setIsOpen(true)}
          className="bg-black/80 border border-[#333333] rounded-lg p-3 hover:border-[#00ffa3]/50 transition-colors group"
          title={`Open ${title}`}
        >
          <BarChart3 className="w-5 h-5 text-gray-400 group-hover:text-[#00ffa3]" />
        </button>
      </div>
    );
  }

  if (isMinimized) {
    return (
      <div className={`fixed ${getPositionClasses()} z-30`}>
        <button
          onClick={() => setIsMinimized(false)}
          className="bg-black/80 border border-[#333333] rounded-lg p-2 hover:border-[#00ffa3]/50 transition-colors"
          title={`Expand ${title}`}
        >
          <Eye className="w-4 h-4 text-gray-400" />
        </button>
      </div>
    );
  }

  return (
    <div className={`fixed ${getPositionClasses()} z-30 w-96 max-w-[90vw]`}>
      <div className="bg-black/95 backdrop-blur-sm border border-[#333333] rounded-xl overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between p-3 bg-[#111111] border-b border-[#333333]">
          <div className="flex items-center">
            <BarChart3 className="w-4 h-4 mr-2 text-[#00ffa3]" />
            <h3 className="font-bold text-[#00ffa3] text-sm">{title}</h3>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={() => setIsMinimized(true)}
              className="text-gray-400 hover:text-white transition-colors"
              title="Minimize"
            >
              <EyeOff className="w-4 h-4" />
            </button>
            <button
              onClick={() => setIsOpen(false)}
              className="text-gray-400 hover:text-white transition-colors"
              title="Close"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Content */}
        <div className="p-4">
          {selectedToken && !isLoadingTokens ? (
            <>
              <div className="flex items-center mb-4">
                <div className="h-6 w-6 bg-[#00ffa3] rounded-full flex items-center justify-center text-black mr-2">
                  <i className={`fas fa-${selectedToken.icon} text-xs`}></i>
                </div>
                <div>
                  <div className="font-bold text-white text-sm">{selectedToken.name}</div>
                  <div className="text-xs text-gray-400">
                    {formatTokenAddress(selectedToken.address)} • ${formatPrice(selectedToken.currentPrice)}
                  </div>
                </div>
              </div>

              <div className="bg-[#0a0a0a] rounded-lg p-3">
                <ResponsiveContainer width="100%" height={200}>
                  <LineChart data={chartData}>
                    <XAxis 
                      dataKey="time" 
                      stroke="#666" 
                      tick={{ fill: '#666', fontSize: 10 }} 
                      axisLine={false}
                      tickLine={false}
                    />
                    <YAxis 
                      stroke="#666" 
                      tick={{ fill: '#666', fontSize: 10 }}
                      axisLine={false}
                      tickLine={false}
                    />
                    <Tooltip 
                      contentStyle={{ 
                        backgroundColor: '#000', 
                        border: '1px solid #333',
                        borderRadius: '8px',
                        fontSize: '12px'
                      }}
                      labelStyle={{ color: '#00ffa3' }}
                    />
                    <Line 
                      type="monotone" 
                      dataKey="price" 
                      stroke="#00ffa3" 
                      strokeWidth={2}
                      dot={false}
                      activeDot={{ r: 4, fill: '#00ffa3' }}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>

              <div className="mt-3 text-xs text-gray-400 text-center">
                Real-time price data • Click and drag to zoom
              </div>
            </>
          ) : (
            <div className="text-center py-8">
              <div className="text-gray-400 text-sm">
                {isLoadingTokens ? 'Loading chart data...' : 'Select a token to view chart'}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default PopupChart;