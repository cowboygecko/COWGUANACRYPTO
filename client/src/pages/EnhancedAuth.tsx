import React from 'react';
import EnhancedWalletAuth from '@/components/EnhancedWalletAuth';
import { useAuth } from '@/contexts/AuthContext';

const EnhancedAuth: React.FC = () => {
  const { login } = useAuth();

  const handleAuthSuccess = (userData: any) => {
    console.log('Enhanced auth success:', userData);
    // Integration with main auth system
    login(userData);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-900/20 via-black to-amber-900/20 p-6">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-amber-400 mb-4">
            🤠 Cowguana Enhanced Login Experience
          </h1>
          <p className="text-amber-600 text-lg">
            The complete western trading frontier authentication & chat system
          </p>
        </div>
        
        <EnhancedWalletAuth onAuthSuccess={handleAuthSuccess} />
        
        <div className="mt-8 text-center">
          <p className="text-amber-600 text-sm">
            Experience includes: Multi-wallet authentication, integrated chat, western theming, and referral system
          </p>
        </div>
      </div>
    </div>
  );
};

export default EnhancedAuth;