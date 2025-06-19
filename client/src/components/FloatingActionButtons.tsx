import React, { useState } from 'react';
import { Plus, Target, TrendingUp, Zap, Settings, Volume2, VolumeX } from 'lucide-react';

const FloatingActionButtons: React.FC = () => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [soundEnabled, setSoundEnabled] = useState(true);

  const actions = [
    { icon: <Target className="w-5 h-5" />, label: 'Quick Trade', color: 'bg-green-500 hover:bg-green-600' },
    { icon: <TrendingUp className="w-5 h-5" />, label: 'Market Analysis', color: 'bg-blue-500 hover:bg-blue-600' },
    { icon: <Zap className="w-5 h-5" />, label: 'Auto Trade', color: 'bg-purple-500 hover:bg-purple-600' },
    { icon: <Settings className="w-5 h-5" />, label: 'Settings', color: 'bg-gray-500 hover:bg-gray-600' },
  ];

  return (
    <div className="fixed bottom-20 right-6 z-40">
      {/* Sound Toggle Button */}
      <div className="mb-4">
        <button
          onClick={() => setSoundEnabled(!soundEnabled)}
          className={`w-12 h-12 rounded-full flex items-center justify-center transition-all duration-300 ${
            soundEnabled ? 'bg-[#00ffa3] text-black' : 'bg-gray-600 text-white'
          } hover:scale-110`}
        >
          {soundEnabled ? <Volume2 className="w-5 h-5" /> : <VolumeX className="w-5 h-5" />}
        </button>
      </div>

      {/* Action Buttons */}
      <div className="relative">
        {isExpanded && (
          <div className="absolute bottom-16 right-0 space-y-3">
            {actions.map((action, index) => (
              <div
                key={index}
                className="flex items-center space-x-3 animate-in slide-in-from-right duration-300"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <span className="bg-black/80 text-white px-3 py-1 rounded-lg text-sm font-medium whitespace-nowrap">
                  {action.label}
                </span>
                <button
                  className={`w-12 h-12 rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110 ${action.color}`}
                >
                  {action.icon}
                </button>
              </div>
            ))}
          </div>
        )}

        {/* Main FAB */}
        <button
          onClick={() => setIsExpanded(!isExpanded)}
          className={`w-14 h-14 rounded-full bg-[#00ffa3] text-black flex items-center justify-center transition-all duration-300 hover:scale-110 ${
            isExpanded ? 'rotate-45' : 'rotate-0'
          }`}
        >
          <Plus className="w-6 h-6" />
        </button>
      </div>
    </div>
  );
};

export default FloatingActionButtons;