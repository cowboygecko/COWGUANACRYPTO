import React, { useState, useRef, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { MessageCircle, Send, Users, Trash2, Shield, X } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

interface Message {
  id: string;
  username: string;
  text: string;
  timestamp: Date;
  type: 'user' | 'system' | 'bot';
}

interface IntegratedChatProps {
  username?: string;
  isAuthenticated?: boolean;
  isAdmin?: boolean;
}

const IntegratedChat: React.FC<IntegratedChatProps> = ({ 
  username = 'Anonymous Cowboy', 
  isAuthenticated = false,
  isAdmin = false
}) => {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      username: 'Sheriff Bot',
      text: 'Welcome to the Cowguana Saloon! Chat with fellow traders while the platform prepares for launch.',
      timestamp: new Date(),
      type: 'system'
    }
  ]);
  const [inputMessage, setInputMessage] = useState('');
  const [isConnected, setIsConnected] = useState(false);
  const [onlineUsers, setOnlineUsers] = useState(42); // Demo counter
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const wsRef = useRef<WebSocket | null>(null);
  const { toast } = useToast();

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  useEffect(() => {
    // Load saved messages from localStorage only once
    const savedMessages = JSON.parse(localStorage.getItem('cowguana_chat_messages') || '[]');
    if (savedMessages.length > 0) {
      setMessages([
        {
          id: '1',
          username: 'Sheriff Bot',
          text: 'Welcome to the Cowguana Saloon! Chat with fellow traders while the platform prepares for launch.',
          timestamp: new Date(),
          type: 'system'
        },
        ...savedMessages.map((msg: any) => ({
          ...msg,
          timestamp: new Date(msg.timestamp)
        }))
      ]);
    }

    // Initialize WebSocket connection when authenticated
    if (isAuthenticated) {
      connectWebSocket();
      // Add welcome message for authenticated user - only if not already added
      setTimeout(() => {
        addMessage('System', `${username} has joined the saloon! 🤠`, 'system');
      }, 500);
    }

    return () => {
      if (wsRef.current) {
        wsRef.current.close();
      }
    };
  }, [isAuthenticated, username]);

  const connectWebSocket = () => {
    try {
      const protocol = window.location.protocol === 'https:' ? 'wss:' : 'ws:';
      const wsUrl = `${protocol}//${window.location.host}/ws`;
      
      wsRef.current = new WebSocket(wsUrl);
      
      wsRef.current.onopen = () => {
        setIsConnected(true);
        console.log('Chat WebSocket connected');
      };
      
      wsRef.current.onmessage = (event) => {
        try {
          const data = JSON.parse(event.data);
          if (data.type === 'enhanced_chat_message' || data.type === 'chat_message') {
            addMessage(data.username, data.message, 'user');
          }
        } catch (error) {
          console.error('Error parsing WebSocket message:', error);
        }
      };
      
      wsRef.current.onclose = () => {
        setIsConnected(false);
        console.log('Chat WebSocket disconnected');
        // Attempt to reconnect after 3 seconds
        setTimeout(connectWebSocket, 3000);
      };
      
      wsRef.current.onerror = (error) => {
        console.error('WebSocket error:', error);
        setIsConnected(false);
      };
    } catch (error) {
      console.error('Failed to connect WebSocket:', error);
    }
  };

  const addMessage = (user: string, text: string, type: 'user' | 'system' | 'bot' = 'user') => {
    const newMessage: Message = {
      id: Date.now().toString(),
      username: user,
      text,
      timestamp: new Date(),
      type
    };
    setMessages(prev => [...prev, newMessage]);
    
    // Save to localStorage for persistence
    const savedMessages = JSON.parse(localStorage.getItem('cowguana_chat_messages') || '[]');
    savedMessages.push(newMessage);
    // Keep only last 100 messages
    if (savedMessages.length > 100) {
      savedMessages.splice(0, savedMessages.length - 100);
    }
    localStorage.setItem('cowguana_chat_messages', JSON.stringify(savedMessages));
  };

  const deleteMessage = (messageId: string) => {
    setMessages(prev => prev.filter(msg => msg.id !== messageId));
    
    // Update localStorage
    const savedMessages = JSON.parse(localStorage.getItem('cowguana_chat_messages') || '[]');
    const updatedMessages = savedMessages.filter((msg: Message) => msg.id !== messageId);
    localStorage.setItem('cowguana_chat_messages', JSON.stringify(updatedMessages));
    
    toast({
      title: "Message Deleted",
      description: "Message has been removed from the chat.",
    });
  };

  const clearAllMessages = () => {
    setMessages([{
      id: '1',
      username: 'Sheriff Bot',
      text: 'Welcome to the Cowguana Saloon! Chat has been cleared by the admin.',
      timestamp: new Date(),
      type: 'system'
    }]);
    
    localStorage.removeItem('cowguana_chat_messages');
    
    toast({
      title: "Chat Cleared",
      description: "All messages have been removed by admin.",
    });
  };

  const sendMessage = () => {
    if (!inputMessage.trim()) {
      toast({
        title: "Empty Message",
        description: "Can't send an empty message, partner!",
        variant: "destructive",
      });
      return;
    }

    const messageText = inputMessage.trim();
    
    // Check for banned words
    const bannedWords = JSON.parse(localStorage.getItem('cowguana_banned_words') || '[]');
    const hasBannedWord = bannedWords.some((word: string) => 
      messageText.toLowerCase().includes(word.toLowerCase())
    );
    
    if (hasBannedWord) {
      toast({
        title: "Message Blocked",
        description: "Your message contains prohibited content, partner!",
        variant: "destructive",
      });
      return;
    }

    if (!isAuthenticated) {
      toast({
        title: "Authentication Required",
        description: "Please log in to chat with fellow traders!",
        variant: "destructive",
      });
      return;
    }

    // Add message locally first
    addMessage(username, messageText, 'user');
    
    // Send via WebSocket if connected
    if (wsRef.current && wsRef.current.readyState === WebSocket.OPEN) {
      wsRef.current.send(JSON.stringify({
        type: 'enhanced_chat_message',
        payload: {
          username,
          message: messageText
        }
      }));
      
      toast({
        title: "Message Sent",
        description: "Your message has been broadcast to the saloon!",
      });
    } else {
      // Simulate bot responses in demo mode when not connected
      setTimeout(() => {
        const responses = [
          "Howdy partner! 🤠",
          "Looking forward to trading when we go live!",
          "This platform is gonna be legendary!",
          "Can't wait to try the chess challenge!",
          "All aboard the profit train! 🚂",
          "See you on the trading floor!",
          "Yeehaw! Ready to rope some profits! 🐄",
          "That's some good frontier wisdom!",
          "Partner, you're speaking my language!",
          "Can't wait to see those green candles!"
        ];
        const randomResponse = responses[Math.floor(Math.random() * responses.length)];
        addMessage('Fellow Cowboy', randomResponse, 'bot');
      }, 1000 + Math.random() * 3000);
    }

    // Clear input
    setInputMessage('');
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  const getMessageStyle = (type: string) => {
    switch (type) {
      case 'system':
        return 'bg-blue-500/10 border-l-4 border-l-blue-500 text-blue-300';
      case 'bot':
        return 'bg-green-500/10 border-l-4 border-l-green-500 text-green-300';
      default:
        return 'bg-amber-500/10 border-l-4 border-l-amber-500 text-amber-300';
    }
  };

  return (
    <Card className="bg-black/50 border-amber-500 h-full flex flex-col">
      <CardHeader className="pb-3">
        <CardTitle className="text-amber-400 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <MessageCircle className="h-5 w-5" />
            Saloon Chat
            {isAdmin && <Shield className="h-4 w-4 text-red-400" title="Admin" />}
          </div>
          <div className="flex items-center gap-2 text-sm">
            {isAdmin && (
              <Button
                onClick={clearAllMessages}
                size="sm"
                variant="outline"
                className="border-red-500 text-red-400 hover:bg-red-500/10 h-6 px-2"
              >
                <Trash2 className="h-3 w-3" />
              </Button>
            )}
            <Users className="h-4 w-4" />
            <span className="text-green-400">{onlineUsers}</span>
            <div className={`w-2 h-2 rounded-full ${isConnected ? 'bg-green-500' : 'bg-red-500'}`} />
          </div>
        </CardTitle>
      </CardHeader>
      
      <CardContent className="flex-1 flex flex-col p-4">
        {/* Messages Area */}
        <div className="flex-1 overflow-y-auto space-y-2 mb-4 max-h-64 min-h-40">
          {messages.map((message) => (
            <div
              key={message.id}
              className={`p-3 rounded-lg ${getMessageStyle(message.type)} group relative`}
            >
              <div className="flex items-start justify-between gap-2">
                <div className="flex-1 min-w-0">
                  <div className="font-bold text-sm">
                    {message.username}
                    {message.username === username && (
                      <span className="ml-1 text-xs text-amber-400">(You)</span>
                    )}
                  </div>
                  <div className="text-sm mt-1 break-words">{message.text}</div>
                </div>
                <div className="flex items-center gap-1">
                  {isAdmin && message.type !== 'system' && (
                    <Button
                      onClick={() => deleteMessage(message.id)}
                      size="sm"
                      variant="ghost"
                      className="h-4 w-4 p-0 opacity-0 group-hover:opacity-100 text-red-400 hover:text-red-300 hover:bg-red-500/10"
                    >
                      <X className="h-3 w-3" />
                    </Button>
                  )}
                  <div className="text-xs opacity-60 text-right">
                    {formatTime(message.timestamp)}
                  </div>
                </div>
              </div>
            </div>
          ))}
          <div ref={messagesEndRef} />
        </div>

        {/* Input Area */}
        <div className="flex gap-2">
          <Input
            value={inputMessage}
            onChange={(e) => setInputMessage(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder={isAuthenticated ? "Type your message, partner..." : "Login to chat with fellow traders..."}
            disabled={!isAuthenticated}
            className="flex-1 bg-black/50 border-amber-500/50 text-amber-300 placeholder:text-amber-600"
          />
          <Button
            onClick={sendMessage}
            disabled={!isAuthenticated || !inputMessage.trim()}
            className="bg-amber-600 hover:bg-amber-700 text-black"
          >
            <Send className="h-4 w-4" />
          </Button>
        </div>

        {!isAuthenticated && (
          <div className="text-xs text-amber-600 mt-2 text-center">
            Connect your wallet to join the conversation!
          </div>
        )}
        
        {isAuthenticated && !isConnected && (
          <div className="text-xs text-orange-400 mt-2 text-center">
            💬 Demo mode - Live chat connects when platform goes live
          </div>
        )}
      </CardContent>
    </Card>
  );
};

export default IntegratedChat;