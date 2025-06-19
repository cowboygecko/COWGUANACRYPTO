import React, { useState, useEffect } from 'react';

const CowboyLoadingScreen: React.FC = () => {
  const [loadingText, setLoadingText] = useState('Saddling up...');
  const [progress, setProgress] = useState(0);

  const loadingMessages = [
    'Saddling up...',
    'Loading your trusty six-shooter...',
    'Dusting off the trading spurs...',
    'Checking the market winds...',
    'Warming up the trading iron...',
    'Ready to ride, partner!'
  ];

  useEffect(() => {
    const progressInterval = setInterval(() => {
      setProgress(prev => {
        const newProgress = Math.min(prev + Math.random() * 15, 100);
        
        // Update loading message based on progress
        const messageIndex = Math.floor((newProgress / 100) * (loadingMessages.length - 1));
        setLoadingText(loadingMessages[messageIndex]);
        
        return newProgress;
      });
    }, 200);

    return () => clearInterval(progressInterval);
  }, []);

  return (
    <div className="fixed inset-0 bg-black flex items-center justify-center z-50">
      <div className="text-center">
        {/* Animated Cowboy */}
        <div className="text-8xl animate-bounce mb-8">
          🤠
        </div>
        
        {/* Cowguana Logo */}
        <div className="text-4xl font-bold text-[#00ffa3] mb-2">
          Cowguana
        </div>
        <div className="text-lg text-gray-400 mb-8">
          The Wild West of Crypto Trading
        </div>
        
        {/* Loading Text */}
        <div className="text-xl font-bold text-white mb-4 animate-pulse">
          {loadingText}
        </div>
        
        {/* Progress Bar */}
        <div className="w-80 bg-gray-700 rounded-full h-4 mb-4">
          <div 
            className="bg-gradient-to-r from-[#00ffa3] to-blue-500 h-4 rounded-full transition-all duration-300 ease-out"
            style={{ width: `${progress}%` }}
          ></div>
        </div>
        
        {/* Progress Percentage */}
        <div className="text-[#00ffa3] font-bold">
          {Math.round(progress)}%
        </div>
        
        {/* Animated Elements */}
        <div className="flex justify-center space-x-8 mt-8">
          <div className="text-2xl animate-spin">🌪️</div>
          <div className="text-2xl animate-bounce">🐎</div>
          <div className="text-2xl animate-pulse">⭐</div>
        </div>
      </div>
    </div>
  );
};

export default CowboyLoadingScreen;