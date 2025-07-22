import React from 'react';
import SaloonChat from '@/components/SaloonChat';

const Chat: React.FC = () => {
  return (
    <div className="bg-dark min-h-screen">
      {/* Hero Section */}
      <section className="py-8 mb-8 border-b border-[#333333]">
        <div className="text-center">
          <h1 className="text-4xl font-bold mb-4">🤠 Saloon Chat</h1>
          <p className="text-lg text-gray-400">Connect with fellow traders in the Wild West</p>
        </div>
      </section>

      {/* Chat Section */}
      <section className="py-4">
        <SaloonChat />
      </section>
    </div>
  );
};

export default Chat;
