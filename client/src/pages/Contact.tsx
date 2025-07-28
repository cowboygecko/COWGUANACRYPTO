import React from 'react';
import ContactInfo from '@/components/ContactInfo';
import LiveCountdownTimer from '@/components/LiveCountdownTimer';
import NFTAnnouncement from '@/components/NFTAnnouncement';

const Contact: React.FC = () => {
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
        {/* Live Countdown Timer */}
        <div className="mb-6">
          <LiveCountdownTimer />
        </div>

        {/* NFT Announcement */}
        <div className="mb-6">
          <NFTAnnouncement />
        </div>

        {/* Contact Header */}
        <div className="text-center mb-8">
          <h1 className="text-6xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-amber-200 via-orange-200 to-red-200 drop-shadow-2xl mb-4">
            🤠 Get Support, Partner! 🤠
          </h1>
          <p className="text-2xl text-amber-100 drop-shadow-lg font-semibold">
            Need help navigating the Wild West of crypto? We're here for you!
          </p>
        </div>

        {/* Contact Info Component */}
        <div className="max-w-4xl mx-auto">
          <ContactInfo />
        </div>

        {/* Additional Info */}
        <div className="text-center mt-8 text-amber-200 max-w-2xl mx-auto">
          <div className="bg-amber-900/30 border border-amber-400/50 rounded-xl p-6">
            <h3 className="text-2xl font-bold mb-4">🌟 Why Choose Cowguana Support? 🌟</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-lg">
              <div>✅ Expert crypto knowledge</div>
              <div>✅ Friendly cowboy attitude</div>
              <div>✅ Fast response times</div>
              <div>✅ Technical problem solving</div>
            </div>
            <p className="text-xl mt-4 font-semibold">
              Ride with confidence knowing our support team has your back!
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;