import React from 'react';
import ChatModerationPanel from '@/components/ChatModerationPanel';
import { useAuth } from '@/contexts/AuthContext';
import { Card, CardContent } from '@/components/ui/card';
import { AlertTriangle } from 'lucide-react';

const ChatModeration: React.FC = () => {
  const { user, isAuthenticated } = useAuth();
  
  // Check if user is admin (you can modify this logic based on your auth system)
  const isAdmin = user?.username === 'admin' || user?.username === 'sheriff' || user?.displayName?.toLowerCase().includes('admin');

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-amber-900/20 via-black to-amber-900/20 p-6">
        <div className="max-w-4xl mx-auto">
          <Card className="bg-black/50 border-red-500">
            <CardContent className="p-8 text-center">
              <AlertTriangle className="h-16 w-16 text-red-400 mx-auto mb-4" />
              <h2 className="text-2xl font-bold text-red-400 mb-4">Authentication Required</h2>
              <p className="text-red-300">
                Please log in to access the chat moderation panel.
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-900/20 via-black to-amber-900/20 p-6">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-amber-400 mb-4">
            🤠 Saloon Chat Moderation
          </h1>
          <p className="text-amber-600 text-lg">
            Manage and moderate the Cowguana chat experience
          </p>
        </div>
        
        <ChatModerationPanel isAdmin={isAdmin} />
        
        <div className="mt-8 text-center">
          <p className="text-amber-600 text-sm">
            Admin controls: Message deletion, banned words filter, chat statistics, and data management
          </p>
        </div>
      </div>
    </div>
  );
};

export default ChatModeration;