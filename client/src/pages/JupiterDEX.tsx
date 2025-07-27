import React from 'react';
import JupiterSwap from '@/components/JupiterSwap';

const JupiterDEX: React.FC = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-900/20 via-black to-amber-900/20 p-6">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-amber-400 mb-4">
            🤠 Cowguana DEX
          </h1>
          <p className="text-amber-600 text-lg mb-2">
            Powered by Jupiter Protocol - The Best Solana DEX Aggregator
          </p>
          <p className="text-amber-700 text-sm">
            Swap tokens with the best rates across all Solana liquidity
          </p>
        </div>
        
        {/* DEX Interface */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main Swap Interface */}
          <div className="lg:col-span-2">
            <JupiterSwap />
          </div>
          
          {/* Info Panel */}
          <div className="space-y-4">
            {/* Features */}
            <div className="bg-black/50 border border-amber-500/30 rounded-lg p-4">
              <h3 className="text-amber-400 font-semibold mb-3">DEX Features</h3>
              <ul className="space-y-2 text-amber-600 text-sm">
                <li>✓ Best rates across all Solana DEXs</li>
                <li>✓ Zero platform fees</li>
                <li>✓ Phantom wallet integration</li>
                <li>✓ Real-time price quotes</li>
                <li>✓ Low slippage protection</li>
                <li>✓ Instant token swaps</li>
              </ul>
            </div>
            
            {/* Supported Tokens */}
            <div className="bg-black/50 border border-amber-500/30 rounded-lg p-4">
              <h3 className="text-amber-400 font-semibold mb-3">Popular Tokens</h3>
              <div className="grid grid-cols-2 gap-2 text-xs">
                <div className="bg-amber-500/10 rounded px-2 py-1 text-amber-300">SOL</div>
                <div className="bg-amber-500/10 rounded px-2 py-1 text-amber-300">USDT</div>
                <div className="bg-amber-500/10 rounded px-2 py-1 text-amber-300">USDC</div>
                <div className="bg-amber-500/10 rounded px-2 py-1 text-amber-300">RAY</div>
                <div className="bg-amber-500/10 rounded px-2 py-1 text-amber-300">SRM</div>
                <div className="bg-amber-500/10 rounded px-2 py-1 text-amber-300">+1000s</div>
              </div>
            </div>
            
            {/* Stats */}
            <div className="bg-black/50 border border-amber-500/30 rounded-lg p-4">
              <h3 className="text-amber-400 font-semibold mb-3">Platform Stats</h3>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-amber-600">24h Volume:</span>
                  <span className="text-amber-300">$2.1M+</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-amber-600">Total Swaps:</span>
                  <span className="text-amber-300">15,234</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-amber-600">Avg. Slippage:</span>
                  <span className="text-green-400">0.12%</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-amber-600">Success Rate:</span>
                  <span className="text-green-400">99.8%</span>
                </div>
              </div>
            </div>
            
            {/* Live Platform Timer */}
            <div className="bg-gradient-to-r from-amber-500/20 to-orange-500/20 border border-amber-500 rounded-lg p-4">
              <h3 className="text-amber-400 font-semibold mb-2">🚀 Full Platform Launch</h3>
              <p className="text-amber-600 text-sm mb-2">
                Advanced features coming August 9th, 2025
              </p>
              <div className="text-xs text-amber-700">
                DEX swapping available now - Full derivatives trading soon!
              </div>
            </div>
          </div>
        </div>
        
        {/* Disclaimer */}
        <div className="mt-8 p-4 bg-orange-500/10 border border-orange-500/30 rounded-lg">
          <h4 className="text-orange-400 font-semibold mb-2">⚠️ Trading Disclaimer</h4>
          <p className="text-orange-300 text-sm">
            This DEX interface connects to Jupiter Protocol for real Solana token swaps. 
            You are trading with real cryptocurrencies. Always verify transaction details 
            before confirming. Cowguana is not responsible for trading losses or failed transactions. 
            Use at your own risk and never trade more than you can afford to lose.
          </p>
        </div>
      </div>
    </div>
  );
};

export default JupiterDEX;