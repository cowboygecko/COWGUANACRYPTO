import React from 'react';

interface CowboySpinnerProps {
  size?: 'sm' | 'md' | 'lg';
  text?: string;
}

const CowboySpinner: React.FC<CowboySpinnerProps> = ({ 
  size = 'md', 
  text = 'Roundin\' up the data...' 
}) => {
  const sizeClasses = {
    sm: 'w-8 h-8',
    md: 'w-12 h-12', 
    lg: 'w-16 h-16'
  };

  const textSizes = {
    sm: 'text-sm',
    md: 'text-base',
    lg: 'text-lg'
  };

  return (
    <div className="flex flex-col items-center justify-center space-y-4">
      {/* Animated Lasso */}
      <div className="relative">
        <div className={`${sizeClasses[size]} relative`}>
          {/* Cowboy Hat */}
          <div className="absolute inset-0 flex items-center justify-center">
            <i className="fas fa-hat-cowboy text-[#8B4513] text-2xl animate-bounce"></i>
          </div>
          
          {/* Rotating Lasso */}
          <svg 
            className={`${sizeClasses[size]} animate-spin`} 
            viewBox="0 0 24 24" 
            fill="none"
          >
            <circle
              cx="12"
              cy="12"
              r="10"
              stroke="#DAA520"
              strokeWidth="2"
              strokeLinecap="round"
              strokeDasharray="31.416"
              strokeDashoffset="31.416"
              className="animate-lasso"
            />
            <circle
              cx="12"
              cy="12"
              r="6"
              stroke="#CD853F"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeDasharray="18.85"
              strokeDashoffset="18.85"
              className="animate-lasso-inner"
            />
          </svg>
        </div>
        
        {/* Sparkle effects */}
        <div className="absolute -top-1 -right-1">
          <div className="w-2 h-2 bg-[#00ffa3] rounded-full animate-ping"></div>
        </div>
        <div className="absolute -bottom-1 -left-1">
          <div className="w-1.5 h-1.5 bg-yellow-400 rounded-full animate-pulse"></div>
        </div>
      </div>
      
      {/* Loading Text */}
      {text && (
        <div className={`${textSizes[size]} text-[#00ffa3] font-bold animate-pulse`}>
          {text}
        </div>
      )}
      
      {/* Western dots */}
      <div className="flex space-x-1">
        <div className="w-2 h-2 bg-[#DAA520] rounded-full animate-bounce delay-0"></div>
        <div className="w-2 h-2 bg-[#CD853F] rounded-full animate-bounce delay-150"></div>
        <div className="w-2 h-2 bg-[#8B4513] rounded-full animate-bounce delay-300"></div>
      </div>
    </div>
  );
};

export default CowboySpinner;