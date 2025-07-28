import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

const ContactInfo: React.FC = () => {
  return (
    <Card className="bg-gradient-to-br from-amber-900/40 to-orange-900/40 border-2 border-amber-400/70 shadow-2xl shadow-amber-500/30 backdrop-blur-sm">
      <CardHeader className="pb-4">
        <CardTitle className="text-amber-200 text-2xl font-bold drop-shadow-lg flex items-center gap-3">
          <span className="text-3xl">🤠</span>
          Need Help, Partner?
        </CardTitle>
      </CardHeader>
      
      <CardContent className="space-y-6">
        <div className="text-amber-100 text-lg">
          Got questions about trading, technical issues, or want to share feedback? 
          Our team is here to help you ride the crypto frontier!
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Discord Support */}
          <div className="bg-indigo-500/20 border border-indigo-400/50 rounded-xl p-4 hover:bg-indigo-500/30 transition-all duration-300">
            <div className="flex items-center gap-3 mb-3">
              <i className="fab fa-discord text-2xl text-indigo-300"></i>
              <h3 className="text-xl font-bold text-indigo-200">Discord Community</h3>
            </div>
            <p className="text-indigo-100 mb-4">
              Join our active community for real-time support, trading tips, and announcements.
            </p>
            <a href="https://discord.gg/zJ7caaP5" target="_blank" rel="noopener noreferrer">
              <Button className="w-full bg-indigo-600 hover:bg-indigo-500 text-white font-bold py-2 px-4 rounded-lg transition-all duration-300 shadow-lg hover:shadow-xl">
                Join Discord Server
              </Button>
            </a>
          </div>
          
          {/* X/Twitter Contact */}
          <div className="bg-blue-500/20 border border-blue-400/50 rounded-xl p-4 hover:bg-blue-500/30 transition-all duration-300">
            <div className="flex items-center gap-3 mb-3">
              <i className="fab fa-x-twitter text-2xl text-blue-300"></i>
              <h3 className="text-xl font-bold text-blue-200">X (Twitter) Support</h3>
            </div>
            <p className="text-blue-100 mb-4">
              Follow us for updates and send direct messages for personalized support.
            </p>
            <a href="https://x.com/cowboygecko" target="_blank" rel="noopener noreferrer">
              <Button className="w-full bg-blue-600 hover:bg-blue-500 text-white font-bold py-2 px-4 rounded-lg transition-all duration-300 shadow-lg hover:shadow-xl">
                Follow @cowboygecko
              </Button>
            </a>
          </div>
        </div>
        
        <div className="bg-amber-500/20 border border-amber-400/50 rounded-xl p-4">
          <h4 className="text-amber-200 font-bold text-lg mb-2">Quick Response Times</h4>
          <div className="grid grid-cols-2 gap-4 text-amber-100">
            <div>
              <strong>Discord:</strong> Usually within 30 minutes
            </div>
            <div>
              <strong>X/Twitter:</strong> Within 2-4 hours
            </div>
          </div>
        </div>
        
        <div className="text-center text-amber-200">
          <p className="text-lg font-semibold">
            🏆 Best support team in the Wild West of crypto! 🏆
          </p>
        </div>
      </CardContent>
    </Card>
  );
};

export default ContactInfo;