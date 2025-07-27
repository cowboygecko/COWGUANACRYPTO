import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Shield, Trash2, Users, MessageCircle, Ban, AlertTriangle } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

interface ChatModerationPanelProps {
  isAdmin: boolean;
}

const ChatModerationPanel: React.FC<ChatModerationPanelProps> = ({ isAdmin }) => {
  const [bannedWords, setBannedWords] = useState<string[]>([]);
  const [newBannedWord, setNewBannedWord] = useState('');
  const [chatStats, setChatStats] = useState({
    totalMessages: 0,
    activeUsers: 0,
    messagesDeleted: 0
  });
  const { toast } = useToast();

  useEffect(() => {
    // Load banned words from localStorage
    const saved = localStorage.getItem('cowguana_banned_words');
    if (saved) {
      setBannedWords(JSON.parse(saved));
    }

    // Load chat stats
    const messages = JSON.parse(localStorage.getItem('cowguana_chat_messages') || '[]');
    setChatStats(prev => ({
      ...prev,
      totalMessages: messages.length
    }));
  }, []);

  const addBannedWord = () => {
    if (!newBannedWord.trim()) return;
    
    const updatedWords = [...bannedWords, newBannedWord.toLowerCase().trim()];
    setBannedWords(updatedWords);
    localStorage.setItem('cowguana_banned_words', JSON.stringify(updatedWords));
    setNewBannedWord('');
    
    toast({
      title: "Word Banned",
      description: `"${newBannedWord}" has been added to the banned words list.`,
    });
  };

  const removeBannedWord = (word: string) => {
    const updatedWords = bannedWords.filter(w => w !== word);
    setBannedWords(updatedWords);
    localStorage.setItem('cowguana_banned_words', JSON.stringify(updatedWords));
    
    toast({
      title: "Word Unbanned",
      description: `"${word}" has been removed from the banned words list.`,
    });
  };

  const clearAllChatData = () => {
    localStorage.removeItem('cowguana_chat_messages');
    localStorage.removeItem('cowguana_banned_words');
    setBannedWords([]);
    setChatStats({ totalMessages: 0, activeUsers: 0, messagesDeleted: 0 });
    
    toast({
      title: "Chat Data Cleared",
      description: "All chat messages and settings have been reset.",
      variant: "destructive",
    });
  };

  if (!isAdmin) {
    return (
      <Card className="bg-black/50 border-red-500">
        <CardContent className="p-6 text-center">
          <AlertTriangle className="h-12 w-12 text-red-400 mx-auto mb-4" />
          <h3 className="text-red-400 font-semibold mb-2">Access Denied</h3>
          <p className="text-red-300 text-sm">
            Admin privileges required to access chat moderation panel.
          </p>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="space-y-6">
      {/* Stats Card */}
      <Card className="bg-black/50 border-amber-500">
        <CardHeader>
          <CardTitle className="text-amber-400 flex items-center gap-2">
            <Shield className="h-5 w-5" />
            Chat Moderation Panel
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-3 gap-4">
            <div className="text-center p-3 bg-amber-500/10 rounded-lg">
              <MessageCircle className="h-6 w-6 text-amber-400 mx-auto mb-1" />
              <div className="text-xl font-bold text-amber-400">{chatStats.totalMessages}</div>
              <div className="text-xs text-amber-600">Total Messages</div>
            </div>
            <div className="text-center p-3 bg-green-500/10 rounded-lg">
              <Users className="h-6 w-6 text-green-400 mx-auto mb-1" />
              <div className="text-xl font-bold text-green-400">{chatStats.activeUsers}</div>
              <div className="text-xs text-green-600">Active Users</div>
            </div>
            <div className="text-center p-3 bg-red-500/10 rounded-lg">
              <Trash2 className="h-6 w-6 text-red-400 mx-auto mb-1" />
              <div className="text-xl font-bold text-red-400">{chatStats.messagesDeleted}</div>
              <div className="text-xs text-red-600">Messages Deleted</div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Banned Words Management */}
      <Card className="bg-black/50 border-red-500">
        <CardHeader>
          <CardTitle className="text-red-400 flex items-center gap-2">
            <Ban className="h-5 w-5" />
            Banned Words Filter
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex gap-2">
            <Input
              value={newBannedWord}
              onChange={(e) => setNewBannedWord(e.target.value)}
              placeholder="Enter word to ban..."
              className="bg-black/50 border-red-500/50 text-red-300"
              onKeyPress={(e) => e.key === 'Enter' && addBannedWord()}
            />
            <Button
              onClick={addBannedWord}
              className="bg-red-600 hover:bg-red-700"
            >
              Add Ban
            </Button>
          </div>

          <div className="space-y-2 max-h-40 overflow-y-auto">
            {bannedWords.length === 0 ? (
              <p className="text-gray-400 text-sm text-center py-4">
                No banned words configured
              </p>
            ) : (
              bannedWords.map((word, index) => (
                <div
                  key={index}
                  className="flex items-center justify-between p-2 bg-red-500/10 border border-red-500/30 rounded"
                >
                  <span className="text-red-300 font-mono">{word}</span>
                  <Button
                    onClick={() => removeBannedWord(word)}
                    size="sm"
                    variant="ghost"
                    className="text-red-400 hover:text-red-300 hover:bg-red-500/10"
                  >
                    <Trash2 className="h-3 w-3" />
                  </Button>
                </div>
              ))
            )}
          </div>
        </CardContent>
      </Card>

      {/* Danger Zone */}
      <Card className="bg-black/50 border-red-600">
        <CardHeader>
          <CardTitle className="text-red-400 flex items-center gap-2">
            <AlertTriangle className="h-5 w-5" />
            Danger Zone
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="p-4 border border-red-500/50 rounded-lg bg-red-500/5">
            <h4 className="text-red-400 font-semibold mb-2">Clear All Chat Data</h4>
            <p className="text-red-300 text-sm mb-4">
              This will permanently delete all chat messages and reset moderation settings. 
              This action cannot be undone.
            </p>
            <Button
              onClick={clearAllChatData}
              variant="destructive"
              className="bg-red-600 hover:bg-red-700"
            >
              <Trash2 className="h-4 w-4 mr-2" />
              Clear All Data
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default ChatModerationPanel;