import React, { useState, useEffect } from 'react';
import { Bell, X, TrendingUp, TrendingDown, DollarSign } from 'lucide-react';
import { useSoundEffects } from './SoundEffects';

interface Notification {
  id: string;
  type: 'price_alert' | 'trade_complete' | 'achievement' | 'referral';
  title: string;
  message: string;
  timestamp: Date;
  icon: string;
  color: string;
}

const LiveNotifications: React.FC = () => {
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [isVisible, setIsVisible] = useState(true);
  const { playNotification, playTradeSuccess, playCoinSound } = useSoundEffects();

  const addNotification = (notification: Omit<Notification, 'id' | 'timestamp'>) => {
    const newNotification: Notification = {
      ...notification,
      id: Date.now().toString(),
      timestamp: new Date()
    };
    
    setNotifications(prev => [newNotification, ...prev.slice(0, 4)]);
    
    // Play sound based on type
    switch (notification.type) {
      case 'trade_complete':
        playTradeSuccess();
        break;
      case 'achievement':
        playCoinSound();
        break;
      default:
        playNotification();
    }
    
    // Auto remove after 5 seconds
    setTimeout(() => {
      removeNotification(newNotification.id);
    }, 5000);
  };

  const removeNotification = (id: string) => {
    setNotifications(prev => prev.filter(n => n.id !== id));
  };

  // Simulate live notifications
  useEffect(() => {
    const interval = setInterval(() => {
      const notificationTypes = [
        {
          type: 'price_alert' as const,
          title: 'Price Alert Triggered!',
          message: 'Wild Stallion reached $0.25',
          icon: '🎯',
          color: 'text-yellow-400'
        },
        {
          type: 'trade_complete' as const,
          title: 'Trade Completed',
          message: 'Long position closed +$47.32',
          icon: '💰',
          color: 'text-green-400'
        },
        {
          type: 'achievement' as const,
          title: 'Achievement Unlocked!',
          message: 'Trail Cowboy rank achieved',
          icon: '🏆',
          color: 'text-blue-400'
        },
        {
          type: 'referral' as const,
          title: 'Referral Bonus',
          message: 'Friend joined! +$10 bonus',
          icon: '🤝',
          color: 'text-purple-400'
        }
      ];
      
      if (Math.random() > 0.7) { // 30% chance every interval
        const randomNotification = notificationTypes[Math.floor(Math.random() * notificationTypes.length)];
        addNotification(randomNotification);
      }
    }, 8000);

    return () => clearInterval(interval);
  }, []);

  if (!isVisible || notifications.length === 0) {
    return (
      <div className="fixed top-4 right-4 z-50">
        <button
          onClick={() => setIsVisible(true)}
          className="bg-[#111111] border border-[#333333] rounded-lg p-2 hover:bg-[#222222] transition-colors"
        >
          <Bell className="w-5 h-5 text-[#00ffa3]" />
          {notifications.length > 0 && (
            <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full w-4 h-4 flex items-center justify-center">
              {notifications.length}
            </span>
          )}
        </button>
      </div>
    );
  }

  return (
    <div className="fixed top-4 right-4 z-50 space-y-2 max-w-sm">
      <div className="flex justify-between items-center mb-2">
        <h3 className="text-sm font-bold text-white">Live Updates</h3>
        <button
          onClick={() => setIsVisible(false)}
          className="text-gray-400 hover:text-white transition-colors"
        >
          <X className="w-4 h-4" />
        </button>
      </div>
      
      {notifications.map((notification) => (
        <div
          key={notification.id}
          className="bg-[#111111] border border-[#333333] rounded-lg p-4 backdrop-blur-sm bg-opacity-95 transform transition-all duration-300 hover:scale-105"
        >
          <div className="flex items-start space-x-3">
            <span className="text-lg">{notification.icon}</span>
            <div className="flex-1 min-w-0">
              <h4 className={`font-bold text-sm ${notification.color}`}>
                {notification.title}
              </h4>
              <p className="text-gray-300 text-xs mt-1">
                {notification.message}
              </p>
              <span className="text-gray-500 text-xs">
                {notification.timestamp.toLocaleTimeString()}
              </span>
            </div>
            <button
              onClick={() => removeNotification(notification.id)}
              className="text-gray-400 hover:text-white transition-colors"
            >
              <X className="w-3 h-3" />
            </button>
          </div>
        </div>
      ))}
    </div>
  );
};

export default LiveNotifications;