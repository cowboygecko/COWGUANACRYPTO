import React, { useState } from 'react';
import { Info, Eye, EyeOff } from 'lucide-react';

const TOKEN_MAPPINGS = [
  { cowboy: 'Wild Stallion 🐴', real: 'Dogecoin (DOGE)', color: '#FFA500' },
  { cowboy: "Sheriff's Badge ⭐", real: 'Bitcoin (BTC)', color: '#F7931A' },
  { cowboy: 'Cowboy Boots 👢', real: 'Ethereum (ETH)', color: '#627EEA' },
  { cowboy: 'Golden Lasso 🤠', real: 'Solana (SOL)', color: '#9945FF' },
  { cowboy: 'Desert Cactus 🌵', real: 'Cardano (ADA)', color: '#0033AD' },
  { cowboy: "Outlaw's Bounty 💰", real: 'Ripple (XRP)', color: '#23292F' }
];

const TokenMappingLegend: React.FC = () => {
  const [isVisible, setIsVisible] = useState(true);

  if (!isVisible) {
    return (
      <div className="fixed top-32 right-4 z-30">
        <button
          onClick={() => setIsVisible(true)}
          className="bg-black/80 border border-[#333333] rounded-lg p-2 hover:border-[#00ffa3]/50 transition-colors"
          title="Show token mappings"
        >
          <Eye className="w-4 h-4 text-gray-400" />
        </button>
      </div>
    );
  }

  return (
    <div className="fixed top-32 right-4 bg-black/90 backdrop-blur-sm rounded-xl p-4 border border-[#333333] z-30 max-w-xs">
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center">
          <Info className="w-4 h-4 mr-2 text-[#00ffa3]" />
          <h4 className="font-bold text-[#00ffa3] text-sm">Token Guide</h4>
        </div>
        <button
          onClick={() => setIsVisible(false)}
          className="text-gray-400 hover:text-white transition-colors"
          title="Hide token mappings"
        >
          <EyeOff className="w-4 h-4" />
        </button>
      </div>

      <div className="space-y-2">
        {TOKEN_MAPPINGS.map((mapping, index) => (
          <div key={index} className="flex items-center justify-between text-xs">
            <div className="font-semibold text-white">
              {mapping.cowboy}
            </div>
            <div className="text-gray-400">
              ↔ {mapping.real}
            </div>
          </div>
        ))}
      </div>

      <div className="mt-3 pt-3 border-t border-[#333333]">
        <p className="text-xs text-gray-400 text-center">
          All prices are real cryptocurrency data with western theming 🤠
        </p>
      </div>
    </div>
  );
};

export default TokenMappingLegend;