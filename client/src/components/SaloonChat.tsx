import React, { useState, useRef, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Skeleton } from '@/components/ui/skeleton';
import { useChat } from '@/contexts/ChatContext';
import { formatTime } from '@/lib/utils';
import { useWallet } from '@/contexts/WalletContext';

const SaloonChat: React.FC = () => {
  const { messages, isConnected: isChatConnected, sendMessage, error } = useChat();
  const { isConnected: isWalletConnected, connect } = useWallet();
  const [messageInput, setMessageInput] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Scroll to bottom when new messages arrive
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!messageInput.trim()) return;
    
    // Check for banned words
    const bannedWords = JSON.parse(localStorage.getItem('cowguana_banned_words') || '[]');
    const hasBannedWord = bannedWords.some((word: string) => 
      messageInput.toLowerCase().includes(word.toLowerCase())
    );
    
    if (hasBannedWord) {
      alert("Your message contains prohibited content, partner!");
      return;
    }
    
    // Always allow chat - don't require wallet connection for chat
    sendMessage(messageInput);
    setMessageInput('');
    
    // Save message to localStorage for persistence
    const newMessage = {
      id: Date.now().toString(),
      username: localStorage.getItem('cowguana_user') || 'Anonymous Cowboy',
      message: messageInput,
      timestamp: new Date(),
      type: 'user'
    };
    
    const savedMessages = JSON.parse(localStorage.getItem('cowguana_chat_messages') || '[]');
    savedMessages.push(newMessage);
    if (savedMessages.length > 100) {
      savedMessages.splice(0, savedMessages.length - 100);
    }
    localStorage.setItem('cowguana_chat_messages', JSON.stringify(savedMessages));
  };

  return (
    <Card className="bg-dark border border-primary rounded-lg overflow-hidden h-full flex flex-col">
      <CardHeader className="bg-primary bg-opacity-30 p-3 flex justify-between items-center">
        <CardTitle className="font-western text-secondary">Saloon Chat</CardTitle>
        <div className="flex space-x-2">
          <Button variant="ghost" size="icon" className="text-neutral hover:text-secondary">
            <i className="fas fa-users"></i>
          </Button>
          <Button variant="ghost" size="icon" className="text-neutral hover:text-secondary">
            <i className="fas fa-bell"></i>
          </Button>
        </div>
      </CardHeader>
      
      <CardContent className="flex-grow p-4 overflow-y-auto space-y-4 bg-dark bg-opacity-90" style={{ minHeight: '400px', maxHeight: '800px' }}>
        {!isChatConnected ? (
          <div className="flex items-center justify-center h-full">
            <div className="text-center">
              <i className="fas fa-sync fa-spin text-secondary text-2xl mb-3"></i>
              <p className="text-neutral">Connecting to saloon chat...</p>
              {error && <p className="text-destructive mt-2">{error}</p>}
            </div>
          </div>
        ) : messages.length === 0 ? (
          <div className="flex items-center justify-center h-full">
            <div className="text-center">
              <i className="fas fa-comments text-secondary text-2xl mb-3"></i>
              <p className="text-neutral">No messages yet. Be the first to start the conversation!</p>
            </div>
          </div>
        ) : (
          <>
            {messages.map((message) => {
              const isCurrentUser = message.username === localStorage.getItem('cowguana_user');
              
              return (
                <div key={message.id} className={`flex items-start ${isCurrentUser ? 'justify-end' : ''}`}>
                  {!isCurrentUser && (
                    <div className="h-8 w-8 bg-secondary rounded-full flex items-center justify-center text-primary mr-2 flex-shrink-0">
                      <i className="fas fa-user"></i>
                    </div>
                  )}
                  
                  <div className={`chat-message ${isCurrentUser ? 'bg-secondary bg-opacity-20' : 'bg-primary bg-opacity-20'} p-3 rounded-lg`}>
                    <div className="flex justify-between mb-1">
                      <span className="font-bold text-secondary">{isCurrentUser ? 'You' : message.username}</span>
                      <span className="text-xs text-neutral opacity-70">{formatTime(message.timestamp)}</span>
                    </div>
                    <p className="text-neutral">{message.content || message.message}</p>
                  </div>
                  
                  {isCurrentUser && (
                    <div className="h-8 w-8 bg-secondary rounded-full flex items-center justify-center text-primary ml-2 flex-shrink-0">
                      <i className="fas fa-user"></i>
                    </div>
                  )}
                </div>
              );
            })}
            <div ref={messagesEndRef} />
          </>
        )}
      </CardContent>
      
      <div className="p-3 border-t border-primary">
        <form className="flex items-center" onSubmit={handleSubmit}>
          <Input 
            type="text" 
            placeholder="Send a message..." 
            value={messageInput}
            onChange={(e) => setMessageInput(e.target.value)}
            className="flex-grow bg-background border border-primary text-foreground rounded-l px-3 py-2 focus:border-secondary focus:outline-none placeholder:text-muted-foreground" 
          />
          <Button 
            type="submit"
            className="bg-secondary text-primary px-4 py-2 rounded-r font-bold hover:bg-opacity-90 transition duration-200"
            disabled={!isChatConnected}
          >
            <i className="fas fa-paper-plane"></i>
          </Button>
        </form>
      </div>
    </Card>
  );
};

export default SaloonChat;
