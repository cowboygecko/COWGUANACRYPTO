import React from 'react';
import SimpleSaloonChat from '@/components/SimpleSaloonChat';

const Chat: React.FC = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-900/20 via-black to-amber-900/20 p-6">
      {/* Hero Section */}
      <section className="py-8 mb-8">
        <div className="text-center">
          <h1 className="text-4xl font-bold mb-4 text-amber-400">🤠 Saloon Chat</h1>
          <p className="text-lg text-amber-600">Connect with fellow traders in the Wild West</p>
        </div>
      </section>

      {/* Chat Section */}
      <section className="py-4 h-[calc(100vh-200px)]">
        <SimpleSaloonChat />
      </section>
    </div>
  );
};

export default Chat;
