import React, { useState } from 'react';
import { X, BookOpen, Eye, EyeOff, ChevronDown, ChevronUp, ExternalLink } from 'lucide-react';

interface CryptoInfo {
  name: string;
  realCrypto: string;
  description: string;
  keyFeatures: string[];
  useCase: string;
  symbol: string;
  marketCap: string;
  website: string;
  yearCreated: string;
  creator: string;
}

const CRYPTO_EDUCATION: Record<string, CryptoInfo> = {
  'Wild Stallion': {
    name: 'Wild Stallion',
    realCrypto: 'Dogecoin (DOGE)',
    description: 'Originally created as a joke cryptocurrency featuring the famous Shiba Inu "Doge" meme. Despite its humorous origins, Dogecoin has become a legitimate digital currency with a passionate community.',
    keyFeatures: ['Fast transactions', 'Low fees', 'Infinite supply', 'Strong community'],
    useCase: 'Digital payments, tipping online, micropayments',
    symbol: 'DOGE',
    marketCap: '$12.8B',
    website: 'dogecoin.com',
    yearCreated: '2013',
    creator: 'Billy Markus & Jackson Palmer'
  },
  "Sheriff's Badge": {
    name: "Sheriff's Badge",
    realCrypto: 'Bitcoin (BTC)',
    description: 'The first and most well-known cryptocurrency. Bitcoin introduced the concept of decentralized digital money and blockchain technology to the world.',
    keyFeatures: ['Decentralized', 'Limited supply (21M)', 'Store of value', 'Digital gold'],
    useCase: 'Store of value, digital payments, hedge against inflation',
    symbol: 'BTC',
    marketCap: '$1.9T',
    website: 'bitcoin.org',
    yearCreated: '2009',
    creator: 'Satoshi Nakamoto'
  },
  'Cowboy Boots': {
    name: 'Cowboy Boots',
    realCrypto: 'Ethereum (ETH)',
    description: 'A decentralized platform that enables smart contracts and decentralized applications (dApps). Ethereum expanded blockchain beyond simple transactions.',
    keyFeatures: ['Smart contracts', 'DApps platform', 'NFTs', 'DeFi ecosystem'],
    useCase: 'Smart contracts, DeFi, NFTs, decentralized applications',
    symbol: 'ETH',
    marketCap: '$420B',
    website: 'ethereum.org',
    yearCreated: '2015',
    creator: 'Vitalik Buterin'
  }
};

interface PopupEducationPanelProps {
  position?: 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right';
}

const PopupEducationPanel: React.FC<PopupEducationPanelProps> = ({ position = 'top-left' }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);
  const [expandedToken, setExpandedToken] = useState<string | null>(null);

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

  const toggleExpanded = (tokenName: string) => {
    setExpandedToken(expandedToken === tokenName ? null : tokenName);
  };

  if (!isOpen) {
    return (
      <div className={`fixed ${getPositionClasses()} z-30`}>
        <button
          onClick={() => setIsOpen(true)}
          className="bg-black/80 border border-[#333333] rounded-lg p-3 hover:border-[#00ffa3]/50 transition-colors group"
          title="Open Crypto Education"
        >
          <BookOpen className="w-5 h-5 text-gray-400 group-hover:text-[#00ffa3]" />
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
          title="Expand Crypto Education"
        >
          <Eye className="w-4 h-4 text-gray-400" />
        </button>
      </div>
    );
  }

  return (
    <div className={`fixed ${getPositionClasses()} z-30 w-96 max-w-[90vw] max-h-[80vh] overflow-hidden`}>
      <div className="bg-black/95 backdrop-blur-sm border border-[#333333] rounded-xl overflow-hidden h-full flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between p-3 bg-[#111111] border-b border-[#333333]">
          <div className="flex items-center">
            <BookOpen className="w-4 h-4 mr-2 text-[#00ffa3]" />
            <h3 className="font-bold text-[#00ffa3] text-sm">Crypto Education</h3>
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
        <div className="p-4 flex-1 overflow-y-auto">
          <p className="text-sm text-gray-400 mb-4">Learn what each token represents in the real crypto world</p>
          
          <div className="space-y-3">
            {Object.entries(CRYPTO_EDUCATION).map(([tokenName, info]) => (
              <div key={tokenName} className="border border-[#333333] rounded-lg overflow-hidden">
                <button
                  onClick={() => toggleExpanded(tokenName)}
                  className="w-full p-3 text-left bg-[#0a0a0a] hover:bg-[#1a1a1a] transition-colors flex items-center justify-between"
                >
                  <div>
                    <div className="font-bold text-white text-sm">{info.name}</div>
                    <div className="text-xs text-[#00ffa3]">Represents: {info.realCrypto}</div>
                  </div>
                  {expandedToken === tokenName ? 
                    <ChevronUp className="w-4 h-4 text-gray-400" /> : 
                    <ChevronDown className="w-4 h-4 text-gray-400" />
                  }
                </button>
                
                {expandedToken === tokenName && (
                  <div className="p-3 bg-[#0d0d0d] space-y-3">
                    <p className="text-xs text-gray-300 leading-relaxed">
                      {info.description}
                    </p>
                    
                    <div className="grid grid-cols-2 gap-3 text-xs">
                      <div>
                        <div className="text-gray-400">Created</div>
                        <div className="text-white font-bold">{info.yearCreated}</div>
                      </div>
                      <div>
                        <div className="text-gray-400">Market Cap</div>
                        <div className="text-white font-bold">{info.marketCap}</div>
                      </div>
                    </div>
                    
                    <a 
                      href={`https://${info.website}`} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs text-[#00ffa3] hover:text-[#00ffa3]/80 transition-colors"
                    >
                      Learn more at {info.website}
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default PopupEducationPanel;