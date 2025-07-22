import React from 'react';
import { Info, ExternalLink } from 'lucide-react';
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";

interface TokenInfo {
  name: string;
  realCrypto: string;
  description: string;
  symbol: string;
  marketCap?: string;
  website?: string;
}

const TOKEN_INFO_MAP: Record<string, TokenInfo> = {
  'Wild Stallion': {
    name: 'Wild Stallion',
    realCrypto: 'Dogecoin (DOGE)',
    description: 'The original meme coin featuring the Shiba Inu dog. Started as a joke but became a serious cryptocurrency with massive community support.',
    symbol: 'DOGE',
    marketCap: '$12.8B',
    website: 'dogecoin.com'
  },
  "Sheriff's Badge": {
    name: "Sheriff's Badge",
    realCrypto: 'Bitcoin (BTC)',
    description: 'The first and most valuable cryptocurrency. Digital gold that serves as the backbone of the crypto ecosystem and store of value.',
    symbol: 'BTC',
    marketCap: '$1.9T',
    website: 'bitcoin.org'
  },
  'Cowboy Boots': {
    name: 'Cowboy Boots',
    realCrypto: 'Ethereum (ETH)',
    description: 'The second-largest cryptocurrency and platform for smart contracts, DeFi, and NFTs. Powers most decentralized applications.',
    symbol: 'ETH',
    marketCap: '$420B',
    website: 'ethereum.org'
  },
  'Golden Lasso': {
    name: 'Golden Lasso',
    realCrypto: 'Solana (SOL)',
    description: 'Fast, low-cost blockchain platform known for its speed and efficiency. Popular for DeFi and NFT applications.',
    symbol: 'SOL',
    marketCap: '$108B',
    website: 'solana.com'
  },
  'Desert Cactus': {
    name: 'Desert Cactus',
    realCrypto: 'Cardano (ADA)',
    description: 'Academic blockchain platform focused on sustainability and scalability. Known for its peer-reviewed research approach.',
    symbol: 'ADA',
    marketCap: '$34B',
    website: 'cardano.org'
  },
  "Outlaw's Bounty": {
    name: "Outlaw's Bounty",
    realCrypto: 'Ripple (XRP)',
    description: 'Digital payment protocol designed for fast, low-cost international money transfers. Used by financial institutions worldwide.',
    symbol: 'XRP',
    marketCap: '$153B',
    website: 'ripple.com'
  }
};

interface TokenInfoTooltipProps {
  tokenName: string;
  children: React.ReactNode;
}

const TokenInfoTooltip: React.FC<TokenInfoTooltipProps> = ({ tokenName, children }) => {
  const tokenInfo = TOKEN_INFO_MAP[tokenName];

  if (!tokenInfo) {
    return <>{children}</>;
  }

  return (
    <TooltipProvider>
      <Tooltip>
        <TooltipTrigger asChild>
          <div className="inline-flex items-center gap-1 cursor-help">
            {children}
            <Info className="w-3 h-3 text-gray-400 hover:text-[#00ffa3] transition-colors" />
          </div>
        </TooltipTrigger>
        <TooltipContent side="right" className="max-w-80 p-4 bg-black/95 border border-[#00ffa3]/30">
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <div>
                <h4 className="font-bold text-[#00ffa3]">{tokenInfo.name}</h4>
                <p className="text-sm text-gray-300">Represents: {tokenInfo.realCrypto}</p>
              </div>
              <div className="text-right">
                <div className="text-xs text-gray-400">Market Cap</div>
                <div className="text-sm font-bold text-white">{tokenInfo.marketCap}</div>
              </div>
            </div>
            
            <p className="text-xs text-gray-300 leading-relaxed">
              {tokenInfo.description}
            </p>
            
            <div className="flex items-center justify-between text-xs">
              <span className="text-gray-400">Symbol: <span className="text-white font-bold">{tokenInfo.symbol}</span></span>
              {tokenInfo.website && (
                <a 
                  href={`https://${tokenInfo.website}`} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="flex items-center gap-1 text-[#00ffa3] hover:text-[#00ffa3]/80 transition-colors"
                >
                  {tokenInfo.website}
                  <ExternalLink className="w-3 h-3" />
                </a>
              )}
            </div>
          </div>
        </TooltipContent>
      </Tooltip>
    </TooltipProvider>
  );
};

export default TokenInfoTooltip;