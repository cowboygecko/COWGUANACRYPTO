import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

const NFTAnnouncement: React.FC = () => {
  return (
    <Card className="bg-gradient-to-r from-cyan-400/40 to-blue-400/40 border-2 border-cyan-300 shadow-lg animate-pulse">
      <CardContent className="p-4">
        <div className="text-center">
          <div className="flex items-center justify-center gap-3 mb-3">
            <Badge className="bg-cyan-600 text-white px-3 py-1 text-lg font-bold">
              🚨 BREAKING NEWS 🚨
            </Badge>
          </div>
          <h2 className="text-2xl font-bold text-cyan-100 mb-2">
            🤠 Cowguana DEX Aggregator
          </h2>
          <p className="text-lg text-white">
            <strong className="text-cyan-200">Cowguana NFTs</strong> will drop on{' '}
            <a 
              href="https://xrp.cafe" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-cyan-300 underline hover:text-cyan-100 transition-colors font-bold"
            >
              XRP.cafe
            </a>{' '}
            as soon as the live trading timer hits zero!
          </p>
          <div className="mt-3">
            <Badge variant="outline" className="text-cyan-200 border-cyan-300 bg-cyan-500/20">
              💎 Limited Edition NFTs 💎
            </Badge>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default NFTAnnouncement;