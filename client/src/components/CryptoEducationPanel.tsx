import React, { useState } from 'react';
import { BookOpen, ChevronDown, ChevronUp, ExternalLink } from 'lucide-react';
import { Card, CardContent, CardHeader } from '@/components/ui/card';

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
  },
  'Golden Lasso': {
    name: 'Golden Lasso',
    realCrypto: 'Solana (SOL)',
    description: 'A high-performance blockchain designed for decentralized applications and crypto projects. Known for its speed and low transaction costs.',
    keyFeatures: ['Fast transactions', 'Low fees', 'Proof of History', 'Scalable'],
    useCase: 'DeFi, NFTs, Web3 applications, fast payments',
    symbol: 'SOL',
    marketCap: '$108B',
    website: 'solana.com',
    yearCreated: '2020',
    creator: 'Anatoly Yakovenko'
  },
  'Desert Cactus': {
    name: 'Desert Cactus',
    realCrypto: 'Cardano (ADA)',
    description: 'A blockchain platform focused on sustainability and academic research. Built using peer-reviewed research and formal methods.',
    keyFeatures: ['Proof of Stake', 'Academic research', 'Sustainability', 'Formal verification'],
    useCase: 'Smart contracts, academic verification, sustainable blockchain',
    symbol: 'ADA',
    marketCap: '$34B',
    website: 'cardano.org',
    yearCreated: '2017',
    creator: 'Charles Hoskinson'
  },
  "Outlaw's Bounty": {
    name: "Outlaw's Bounty",
    realCrypto: 'Ripple (XRP)',
    description: 'A digital payment protocol designed for fast, low-cost international money transfers. Primarily used by financial institutions.',
    keyFeatures: ['Fast settlements', 'Low costs', 'Bank partnerships', 'Cross-border payments'],
    useCase: 'International transfers, bank settlements, remittances',
    symbol: 'XRP',
    marketCap: '$153B',
    website: 'ripple.com',
    yearCreated: '2012',
    creator: 'Chris Larsen & Jed McCaleb'
  }
};

const CryptoEducationPanel: React.FC = () => {
  const [expandedToken, setExpandedToken] = useState<string | null>(null);

  const toggleExpanded = (tokenName: string) => {
    setExpandedToken(expandedToken === tokenName ? null : tokenName);
  };

  return (
    <Card className="bg-[#111111] border border-[#222222]">
      <CardHeader className="pb-3">
        <div className="flex items-center">
          <BookOpen className="w-5 h-5 mr-2 text-[#00ffa3]" />
          <h3 className="text-lg font-bold text-[#00ffa3]">Crypto Education 🤠</h3>
        </div>
        <p className="text-sm text-gray-400">Learn what each token represents in the real crypto world</p>
      </CardHeader>
      <CardContent className="space-y-3">
        {Object.entries(CRYPTO_EDUCATION).map(([tokenName, info]) => (
          <div key={tokenName} className="border border-[#333333] rounded-lg overflow-hidden">
            <button
              onClick={() => toggleExpanded(tokenName)}
              className="w-full p-3 text-left bg-[#0a0a0a] hover:bg-[#1a1a1a] transition-colors flex items-center justify-between"
            >
              <div>
                <div className="font-bold text-white">{info.name}</div>
                <div className="text-sm text-[#00ffa3]">Represents: {info.realCrypto}</div>
              </div>
              {expandedToken === tokenName ? 
                <ChevronUp className="w-5 h-5 text-gray-400" /> : 
                <ChevronDown className="w-5 h-5 text-gray-400" />
              }
            </button>
            
            {expandedToken === tokenName && (
              <div className="p-4 bg-[#0d0d0d] space-y-3">
                <p className="text-sm text-gray-300 leading-relaxed">
                  {info.description}
                </p>
                
                <div className="grid grid-cols-2 gap-4 text-xs">
                  <div>
                    <div className="text-gray-400">Created</div>
                    <div className="text-white font-bold">{info.yearCreated}</div>
                  </div>
                  <div>
                    <div className="text-gray-400">Market Cap</div>
                    <div className="text-white font-bold">{info.marketCap}</div>
                  </div>
                  <div>
                    <div className="text-gray-400">Symbol</div>
                    <div className="text-white font-bold">{info.symbol}</div>
                  </div>
                  <div>
                    <div className="text-gray-400">Creator</div>
                    <div className="text-white font-bold">{info.creator}</div>
                  </div>
                </div>
                
                <div>
                  <div className="text-xs text-gray-400 mb-1">Key Features</div>
                  <div className="flex flex-wrap gap-1">
                    {info.keyFeatures.map((feature, index) => (
                      <span key={index} className="text-xs bg-[#00ffa3]/20 text-[#00ffa3] px-2 py-1 rounded">
                        {feature}
                      </span>
                    ))}
                  </div>
                </div>
                
                <div>
                  <div className="text-xs text-gray-400 mb-1">Primary Use Case</div>
                  <div className="text-sm text-gray-300">{info.useCase}</div>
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
      </CardContent>
    </Card>
  );
};

export default CryptoEducationPanel;