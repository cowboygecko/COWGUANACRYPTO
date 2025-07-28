import React from 'react';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';

const StatusIndicators: React.FC = () => {
  return (
    <Card className="bg-gradient-to-r from-gray-800/50 to-gray-700/50 border border-gray-600 mb-4">
      <CardContent className="p-4">
        <div className="flex flex-wrap items-center justify-between gap-4">
          {/* Connection Status */}
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
            <span className="text-green-300 text-sm font-medium">Live Market Data</span>
          </div>
          
          {/* Trading Status */}
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 bg-blue-400 rounded-full animate-pulse"></div>
            <span className="text-blue-300 text-sm font-medium">Trading Active</span>
          </div>
          
          {/* Platform Status */}
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 bg-purple-400 rounded-full animate-pulse"></div>
            <span className="text-purple-300 text-sm font-medium">All Systems Normal</span>
          </div>
          
          {/* User Friendly Indicator */}
          <Badge className="bg-amber-600 text-white px-3 py-1 animate-pulse">
            🚀 Beginner Friendly
          </Badge>
        </div>
      </CardContent>
    </Card>
  );
};

export default StatusIndicators;