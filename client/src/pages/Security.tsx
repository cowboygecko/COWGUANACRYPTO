import React from 'react';
import SecurityFeatures from '@/components/SecurityFeatures';
import LiveCountdownTimer from '@/components/LiveCountdownTimer';
import NFTAnnouncement from '@/components/NFTAnnouncement';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

const Security: React.FC = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-black to-gray-800 relative overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-32 h-32 bg-amber-400/10 rounded-full animate-pulse"></div>
        <div className="absolute top-40 right-20 w-24 h-24 bg-green-400/10 rounded-full animate-bounce"></div>
        <div className="absolute bottom-20 left-1/4 w-20 h-20 bg-blue-400/10 rounded-full animate-ping"></div>
        <div className="absolute bottom-40 right-1/3 w-28 h-28 bg-purple-400/10 rounded-full animate-pulse"></div>
      </div>

      <div className="relative z-10 p-4">
        {/* Live Countdown Timer */}
        <div className="mb-6">
          <LiveCountdownTimer />
        </div>

        {/* NFT Announcement */}
        <div className="mb-6">
          <NFTAnnouncement />
        </div>

        {/* Security Header */}
        <div className="text-center mb-8">
          <h1 className="text-6xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-amber-300 via-white to-green-300 drop-shadow-2xl mb-4">
            🔐 Fort Knox Security 🔐
          </h1>
          <p className="text-2xl text-gray-200 drop-shadow-lg font-semibold">
            Your crypto, your keys, your control - always!
          </p>
        </div>

        {/* Main Security Features */}
        <div className="max-w-6xl mx-auto mb-8">
          <SecurityFeatures />
        </div>

        {/* Additional Security Information */}
        <div className="max-w-4xl mx-auto space-y-6">
          <Card className="bg-gradient-to-br from-green-900/40 to-emerald-900/40 border-2 border-green-400/70 shadow-2xl shadow-green-500/30">
            <CardHeader>
              <CardTitle className="text-green-200 text-2xl font-bold flex items-center gap-3">
                <span className="text-3xl">🛡️</span>
                Battle-Tested Security
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 text-green-100">
              <p className="text-lg">
                Cowguana has been built from the ground up with security as the foundation. 
                Every line of code has been crafted to protect your assets and privacy.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="bg-green-500/20 border border-green-400/50 rounded-lg p-4">
                  <h4 className="font-bold text-lg mb-2">🔒 Zero Trust Architecture</h4>
                  <p>We never ask for private keys, passwords, or personal information.</p>
                </div>
                <div className="bg-green-500/20 border border-green-400/50 rounded-lg p-4">
                  <h4 className="font-bold text-lg mb-2">🌐 Decentralized Design</h4>
                  <p>No single point of failure, no central authority controlling your funds.</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-blue-900/40 to-cyan-900/40 border-2 border-blue-400/70 shadow-2xl shadow-blue-500/30">
            <CardHeader>
              <CardTitle className="text-blue-200 text-2xl font-bold flex items-center gap-3">
                <span className="text-3xl">🤝</span>
                Community-Driven Trust
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 text-blue-100">
              <p className="text-lg">
                Built by the crypto community, for the crypto community. No VCs, no corporate overlords.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="text-center">
                  <div className="text-3xl mb-2">🏗️</div>
                  <p className="font-bold">Open Source</p>
                  <p className="text-sm">Every line auditable</p>
                </div>
                <div className="text-center">
                  <div className="text-3xl mb-2">👥</div>
                  <p className="font-bold">Community Owned</p>
                  <p className="text-sm">No corporate control</p>
                </div>
                <div className="text-center">
                  <div className="text-3xl mb-2">🌍</div>
                  <p className="font-bold">Global Access</p>
                  <p className="text-sm">No geographic restrictions</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Contact for Security Questions */}
        <div className="text-center mt-8 text-gray-200 max-w-2xl mx-auto">
          <Card className="bg-amber-900/30 border border-amber-400/50">
            <CardContent className="p-6">
              <h3 className="text-2xl font-bold mb-4">🔍 Security Questions?</h3>
              <p className="text-lg mb-4">
                Our security-first approach means transparency in everything we do.
              </p>
              <div className="flex justify-center gap-4">
                <Badge className="bg-amber-600 text-white px-4 py-2">
                  Discord: https://discord.gg/zJ7caaP5
                </Badge>
                <Badge className="bg-amber-600 text-white px-4 py-2">
                  X: @cowboygecko
                </Badge>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default Security;