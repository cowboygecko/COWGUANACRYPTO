import React from 'react';
import { RANCH_STATS } from '@/lib/constants';

const RanchStats: React.FC = () => {
  return (
    <>
      <h3 className="font-western text-secondary text-lg mb-2">Ranch Stats</h3>
      <div className="bg-dark border border-primary rounded-lg p-3">
        <div className="flex justify-between text-sm mb-1">
          <span className="text-neutral">Total Volume (24h)</span>
          <span className="text-neutral font-bold">{RANCH_STATS.volume24h}</span>
        </div>
        <div className="flex justify-between text-sm mb-1">
          <span className="text-neutral">Active Traders</span>
          <span className="text-neutral font-bold">{RANCH_STATS.activeTraders}</span>
        </div>
        <div className="flex justify-between text-sm">
          <span className="text-neutral">Open Positions</span>
          <span className="text-neutral font-bold">{RANCH_STATS.openPositions}</span>
        </div>
      </div>
    </>
  );
};

export default RanchStats;
