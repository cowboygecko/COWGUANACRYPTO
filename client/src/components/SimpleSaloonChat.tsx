import React, { useState, useRef, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Send, MessageCircle, Users, Shield, Trash2, X } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

interface Message {
  id: string;
  username: string;
  message: string;
  timestamp: Date;
  type?: 'user' | 'system' | 'bot';
}

const SimpleSaloonChat: React.FC = () => {
  // Get username from localStorage or use default
  const savedUser = localStorage.getItem('cowguana_user') || 'Anonymous Cowboy';
  const isAdmin = savedUser === 'admin' || savedUser === 'sheriff';
  
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputMessage, setInputMessage] = useState('');
  const [username] = useState(savedUser);
  const [isConnected, setIsConnected] = useState(false);
  const [onlineUsers, setOnlineUsers] = useState(42);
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
    // Load saved messages from localStorage
    const savedMessages = JSON.parse(localStorage.getItem('cowguana_chat_messages') || '[]');
    const initialMessages = [
      {
        id: '1',
        username: 'Sheriff Bot',
        message: 'Welcome to the Cowguana Saloon! Share your trading wisdom and connect with fellow cowboys.',
        timestamp: new Date(),
        type: 'system' as const
      },
      ...savedMessages.map((msg: any) => ({
        ...msg,
        timestamp: new Date(msg.timestamp)
      }))
    ];
    setMessages(initialMessages);

    // Try to connect WebSocket
    connectWebSocket();

    return () => {
      if (wsRef.current) {
        wsRef.current.close();
      }
    };
  }, []);

  const connectWebSocket = () => {
    try {
      const protocol = window.location.protocol === 'https:' ? 'wss:' : 'ws:';
      const wsUrl = `${protocol}//${window.location.host}/ws`;
      
      wsRef.current = new WebSocket(wsUrl);
      
      wsRef.current.onopen = () => {
        setIsConnected(true);
        console.log('Saloon Chat WebSocket connected');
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
        console.log('Saloon Chat WebSocket disconnected');
        // Attempt to reconnect after 5 seconds
        setTimeout(connectWebSocket, 5000);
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
      message: text,
      timestamp: new Date(),
      type
    };
    setMessages(prev => [...prev, newMessage]);
    
    // Save to localStorage for persistence
    const savedMessages = JSON.parse(localStorage.getItem('cowguana_chat_messages') || '[]');
    savedMessages.push(newMessage);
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
      message: 'Welcome to the Cowguana Saloon! Chat has been cleared by the admin.',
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

    // Add message locally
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
    } else {
      // Simulate bot response in demo mode
      setTimeout(() => {
        const responses = [
          "Howdy partner! 🤠",
          "Looking forward to trading when we go live!",
          "This platform is gonna be legendary!",
          "Can't wait to try the chess challenge!",
          "All aboard the profit train! 🚂",
          "See you on the trading floor!",
          "Yeehaw! Ready to rope some profits! 🐄"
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
    <div className="h-full max-w-4xl mx-auto">
      <Card className="bg-black/50 border-amber-500 h-full flex flex-col">
        <CardHeader className="pb-3">
          <CardTitle className="text-amber-400 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <MessageCircle className="h-5 w-5" />
              🤠 Saloon Chat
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
          <div className="flex-1 overflow-y-auto space-y-2 mb-4" style={{ minHeight: '400px', maxHeight: '600px' }}>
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
                    <div className="text-sm mt-1 break-words">{message.message}</div>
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
              placeholder="Type your message, partner..."
              className="flex-1 bg-black/50 border-amber-500/50 text-amber-300 placeholder:text-amber-600"
            />
            <Button
              onClick={sendMessage}
              disabled={!inputMessage.trim()}
              className="bg-amber-600 hover:bg-amber-700 text-black"
            >
              <Send className="h-4 w-4" />
            </Button>
          </div>

          <div className="text-xs text-amber-600 mt-2 text-center">
            {isConnected ? (
              <span className="text-green-400">💬 Connected to live chat</span>
            ) : (
              <span className="text-orange-400">💬 Demo mode - Live chat connects when platform goes live</span>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default SimpleSaloonChat;