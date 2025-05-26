import React, { useState } from 'react';
import { Bell, Plus, X, Target } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

interface PriceAlert {
  id: number;
  tokenName: string;
  targetPrice: number;
  currentPrice: number;
  direction: 'above' | 'below';
  active: boolean;
}

const PriceAlerts: React.FC = () => {
  const { toast } = useToast();
  const [alerts, setAlerts] = useState<PriceAlert[]>([
    {
      id: 1,
      tokenName: "Wild Stallion",
      targetPrice: 0.25,
      currentPrice: 0.22,
      direction: 'above',
      active: true
    },
    {
      id: 2,
      tokenName: "Sheriff's Badge",
      targetPrice: 105000,
      currentPrice: 109208,
      direction: 'below',
      active: true
    }
  ]);

  const [showNewAlert, setShowNewAlert] = useState(false);
  const [newAlert, setNewAlert] = useState({
    tokenName: '',
    targetPrice: '',
    direction: 'above' as 'above' | 'below'
  });

  const createAlert = () => {
    if (!newAlert.tokenName || !newAlert.targetPrice) {
      toast({
        title: "Missing Information",
        description: "Please fill in all fields to create a price alert",
        variant: "destructive"
      });
      return;
    }

    const alert: PriceAlert = {
      id: Date.now(),
      tokenName: newAlert.tokenName,
      targetPrice: parseFloat(newAlert.targetPrice),
      currentPrice: Math.random() * 100, // Would be real price in production
      direction: newAlert.direction,
      active: true
    };

    setAlerts(prev => [...prev, alert]);
    setNewAlert({ tokenName: '', targetPrice: '', direction: 'above' });
    setShowNewAlert(false);

    toast({
      title: "Price Alert Created! 🔔",
      description: `You'll be notified when ${alert.tokenName} goes ${alert.direction} $${alert.targetPrice}`
    });
  };

  const deleteAlert = (id: number) => {
    setAlerts(prev => prev.filter(alert => alert.id !== id));
    toast({
      title: "Alert Deleted",
      description: "Price alert has been removed"
    });
  };

  const toggleAlert = (id: number) => {
    setAlerts(prev => prev.map(alert => 
      alert.id === id ? { ...alert, active: !alert.active } : alert
    ));
  };

  return (
    <div className="bg-[#111111] rounded-xl p-6 border border-[#222222]">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-bold flex items-center">
          <Bell className="w-5 h-5 mr-2 text-[#00ffa3]" />
          Price Alerts
        </h3>
        <button 
          onClick={() => setShowNewAlert(true)}
          className="bg-[#00ffa3] text-black p-2 rounded-lg hover:bg-[#00cc88] transition-colors"
        >
          <Plus className="w-4 h-4" />
        </button>
      </div>

      {showNewAlert && (
        <div className="mb-4 p-4 bg-[#0a0a0a] rounded-lg border border-[#333333]">
          <h4 className="font-bold mb-3">Create New Alert</h4>
          <div className="space-y-3">
            <select 
              value={newAlert.tokenName}
              onChange={(e) => setNewAlert(prev => ({ ...prev, tokenName: e.target.value }))}
              className="w-full bg-[#1a1a1a] border border-[#333333] rounded-lg px-3 py-2"
            >
              <option value="">Select Token</option>
              <option value="Wild Stallion">Wild Stallion (DOGE)</option>
              <option value="Sheriff's Badge">Sheriff's Badge (BTC)</option>
              <option value="Cowboy Boots">Cowboy Boots (ETH)</option>
              <option value="Golden Lasso">Golden Lasso (SOL)</option>
              <option value="Desert Cactus">Desert Cactus (ADA)</option>
              <option value="Outlaw's Bounty">Outlaw's Bounty (XRP)</option>
            </select>
            
            <input 
              type="number"
              step="0.01"
              placeholder="Target Price"
              value={newAlert.targetPrice}
              onChange={(e) => setNewAlert(prev => ({ ...prev, targetPrice: e.target.value }))}
              className="w-full bg-[#1a1a1a] border border-[#333333] rounded-lg px-3 py-2"
            />
            
            <select 
              value={newAlert.direction}
              onChange={(e) => setNewAlert(prev => ({ ...prev, direction: e.target.value as 'above' | 'below' }))}
              className="w-full bg-[#1a1a1a] border border-[#333333] rounded-lg px-3 py-2"
            >
              <option value="above">Above Target</option>
              <option value="below">Below Target</option>
            </select>
            
            <div className="flex space-x-2">
              <button 
                onClick={createAlert}
                className="flex-1 bg-[#00ffa3] text-black py-2 rounded-lg font-bold hover:bg-[#00cc88] transition-colors"
              >
                Create Alert
              </button>
              <button 
                onClick={() => setShowNewAlert(false)}
                className="px-4 py-2 bg-[#333333] rounded-lg hover:bg-[#444444] transition-colors"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      <div className="space-y-3">
        {alerts.length === 0 ? (
          <div className="text-center py-8 text-gray-400">
            <Target className="w-8 h-8 mx-auto mb-2 opacity-50" />
            <p>No price alerts set</p>
            <p className="text-sm">Create alerts to track price movements</p>
          </div>
        ) : (
          alerts.map((alert) => (
            <div key={alert.id} className={`p-4 rounded-lg border transition-colors ${
              alert.active 
                ? 'border-[#00ffa3]/30 bg-[#00ffa3]/5' 
                : 'border-[#333333] bg-[#0a0a0a]'
            }`}>
              <div className="flex items-center justify-between">
                <div className="flex-1">
                  <div className="flex items-center space-x-2">
                    <h4 className="font-bold">{alert.tokenName}</h4>
                    <span className={`text-xs px-2 py-1 rounded-full ${
                      alert.direction === 'above' 
                        ? 'bg-green-500/20 text-green-400' 
                        : 'bg-red-500/20 text-red-400'
                    }`}>
                      {alert.direction === 'above' ? '↗️' : '↘️'} {alert.direction}
                    </span>
                    {alert.active && (
                      <span className="w-2 h-2 bg-[#00ffa3] rounded-full animate-pulse"></span>
                    )}
                  </div>
                  <div className="text-sm text-gray-400 mt-1">
                    Target: ${alert.targetPrice.toLocaleString()} | 
                    Current: ${alert.currentPrice.toLocaleString()}
                  </div>
                </div>
                
                <div className="flex items-center space-x-2">
                  <button 
                    onClick={() => toggleAlert(alert.id)}
                    className={`px-3 py-1 rounded text-xs font-bold transition-colors ${
                      alert.active 
                        ? 'bg-[#00ffa3] text-black hover:bg-[#00cc88]' 
                        : 'bg-[#333333] text-gray-400 hover:bg-[#444444]'
                    }`}
                  >
                    {alert.active ? 'Active' : 'Paused'}
                  </button>
                  <button 
                    onClick={() => deleteAlert(alert.id)}
                    className="p-1 text-red-400 hover:bg-red-500/20 rounded transition-colors"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default PriceAlerts;