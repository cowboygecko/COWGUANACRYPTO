import React from 'react';
import ChessGame from '@/components/ChessGame';
import BreadcrumbNavigation from '@/components/BreadcrumbNavigation';
import LiveCountdownTimer from '@/components/LiveCountdownTimer';
import NFTAnnouncement from '@/components/NFTAnnouncement';

const Chess: React.FC = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-900 via-orange-900 to-red-900 relative overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-32 h-32 bg-amber-400/20 rounded-full animate-bounce"></div>
        <div className="absolute top-40 right-20 w-24 h-24 bg-orange-400/20 rounded-full animate-pulse"></div>
        <div className="absolute bottom-20 left-1/4 w-20 h-20 bg-red-400/20 rounded-full animate-ping"></div>
        <div className="absolute bottom-40 right-1/3 w-28 h-28 bg-yellow-400/20 rounded-full animate-bounce delay-1000"></div>
      </div>

      <div className="relative z-10 p-4">
        <BreadcrumbNavigation 
          items={[
            { label: "Chess Challenge", icon: <span>♟️</span> }
          ]} 
        />
        
        {/* Live Countdown Timer */}
        <div className="mb-6">
          <LiveCountdownTimer />
        </div>

        {/* NFT Announcement */}
        <div className="mb-6">
          <NFTAnnouncement />
        </div>

        {/* Chess Game Header */}
        <div className="text-center mb-8">
          <h1 className="text-6xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-amber-200 via-orange-200 to-red-200 drop-shadow-2xl mb-4">
            🤠 Cowguana Chess Challenge 🏇
          </h1>
          <p className="text-2xl text-amber-100 drop-shadow-lg font-semibold">
            Test your strategy skills while waiting for the platform to go live!
          </p>
          <div className="mt-4 text-amber-200 text-lg">
            <span className="bg-amber-600/30 px-4 py-2 rounded-full border border-amber-400/50">
              ♛ Full Chess Game - Play Against Yourself or Friends ♛
            </span>
          </div>
        </div>

        {/* Chess Game Component */}
        <ChessGame />

        {/* Footer Info */}
        <div className="text-center mt-8 text-amber-200">
          <p className="text-lg font-semibold">
            🏆 Practice your strategic thinking before the trading platform launches! 🏆
          </p>
          <p className="text-base mt-2 opacity-90">
            Master the game of kings while you wait for the ultimate crypto trading experience
          </p>
        </div>
      </div>
    </div>
  );
};

export default Chess;