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
  const [typingUsers, setTypingUsers] = useState<string[]>([]);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const wsRef = useRef<WebSocket | null>(null);
  const typingTimeoutRef = useRef<NodeJS.Timeout>();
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

    // Auto-authenticate the user when connecting
    setTimeout(() => {
      if (wsRef.current && wsRef.current.readyState === WebSocket.OPEN) {
        wsRef.current.send(JSON.stringify({
          type: 'auth',
          payload: {
            userId: Math.floor(Math.random() * 10000),
            username: username
          }
        }));
      }
    }, 1000);

    return () => {
      if (wsRef.current) {
        wsRef.current.close();
      }
    };
  }, [username]);

  const connectWebSocket = () => {
    try {
      const protocol = window.location.protocol === 'https:' ? 'wss:' : 'ws:';
      const wsUrl = `${protocol}//${window.location.host}/ws`;
      
      wsRef.current = new WebSocket(wsUrl);
      
      wsRef.current.onopen = () => {
        setIsConnected(true);
        console.log('Saloon Chat WebSocket connected');
        
        // Auto-authenticate when connection opens
        if (wsRef.current) {
          wsRef.current.send(JSON.stringify({
            type: 'auth',
            payload: {
              userId: Math.floor(Math.random() * 10000),
              username: username
            }
          }));
        }
      };
      
      wsRef.current.onmessage = (event) => {
        try {
          const data = JSON.parse(event.data);
          
          switch (data.type) {
            case 'enhanced_chat_message':
            case 'chat_message':
              addMessage(data.username || data.payload?.username, data.message || data.payload?.message, 'user');
              break;
              
            case 'user_joined':
              setOnlineUsers(prev => prev + 1);
              addMessage('System', `${data.username || 'A cowboy'} just rode into the saloon! 🤠`, 'system');
              break;
              
            case 'user_left':
              setOnlineUsers(prev => Math.max(1, prev - 1));
              addMessage('System', `${data.username || 'A cowboy'} left the saloon`, 'system');
              break;
              
            case 'online_count':
              setOnlineUsers(data.count || 42);
              break;
              
            case 'typing':
              if (data.username && data.username !== username) {
                setTypingUsers(prev => {
                  if (!prev.includes(data.username)) {
                    return [...prev, data.username];
                  }
                  return prev;
                });
                // Remove typing indicator after 3 seconds
                setTimeout(() => {
                  setTypingUsers(prev => prev.filter(u => u !== data.username));
                }, 3000);
              }
              break;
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

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setInputMessage(e.target.value);
    
    // Send typing indicator
    if (wsRef.current && wsRef.current.readyState === WebSocket.OPEN) {
      // Clear previous timeout
      if (typingTimeoutRef.current) {
        clearTimeout(typingTimeoutRef.current);
      }
      
      // Send typing indicator
      wsRef.current.send(JSON.stringify({
        type: 'typing',
        username: username
      }));
      
      // Set timeout to stop typing indicator
      typingTimeoutRef.current = setTimeout(() => {
        if (wsRef.current && wsRef.current.readyState === WebSocket.OPEN) {
          wsRef.current.send(JSON.stringify({
            type: 'stop_typing',
            username: username
          }));
        }
      }, 2000);
    }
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
    }
    
    // Always simulate bot responses to create lively chat atmosphere
    setTimeout(() => {
      const responses = [
        "Howdy partner! 🤠",
        "Looking forward to trading when we go live!",
        "This platform is gonna be legendary!",
        "Can't wait to try the chess challenge!",
        "All aboard the profit train! 🚂",
        "See you on the trading floor!",
        "Yeehaw! Ready to rope some profits! 🐄",
        "That's some fine trading wisdom!",
        "This saloon keeps getting better!",
        "Count me in for the next big trade!",
        "The wild west of crypto! 🌵",
        "Trading like a true cowboy!",
        "Best platform in the frontier!",
        "Ready to ride the bull market! 🐂"
      ];
      const randomResponse = responses[Math.floor(Math.random() * responses.length)];
      const botNames = ['Fellow Cowboy', 'Trading Partner', 'Crypto Cowboy', 'Desert Trader', 'Saloon Patron'];
      const randomBotName = botNames[Math.floor(Math.random() * botNames.length)];
      addMessage(randomBotName, randomResponse, 'bot');
    }, 1500 + Math.random() * 4000);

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
        return 'bg-blue-500/20 border-l-4 border-l-blue-400 text-blue-200 border-blue-400/60';
      case 'bot':
        return 'bg-green-500/20 border-l-4 border-l-green-400 text-green-200 border-green-400/60';
      default:
        return 'bg-amber-500/20 border-l-4 border-l-amber-400 text-amber-200 border-amber-400/60';
    }
  };

  return (
    <div className="h-full max-w-4xl mx-auto">
      <Card className="bg-gradient-to-br from-amber-900/40 to-orange-900/40 border-2 border-amber-400/70 h-full flex flex-col shadow-2xl shadow-amber-500/30 backdrop-blur-sm overflow-hidden relative">
        <div className="absolute inset-0 bg-gradient-to-r from-amber-600/10 to-orange-600/10 animate-pulse"></div>
        <div className="relative z-10 h-full flex flex-col">
        <CardHeader className="pb-3">
          <CardTitle className="text-amber-200 flex items-center justify-between text-xl font-bold drop-shadow-lg">
            <div className="flex items-center gap-3">
              <MessageCircle className="h-6 w-6 animate-pulse" />
              <span className="text-2xl animate-bounce">🤠</span> Saloon Chat
              {isAdmin && <Shield className="h-5 w-5 text-red-300 animate-pulse" />}
            </div>
            <div className="flex items-center gap-3 text-base">
              {isAdmin && (
                <Button
                  onClick={clearAllMessages}
                  size="sm"
                  variant="outline"
                  className="border-2 border-red-400 text-red-300 hover:bg-red-500/20 h-8 px-3 font-semibold shadow-lg hover:shadow-red-500/20 transition-all duration-300"
                >
                  <Trash2 className="h-4 w-4" />
                </Button>
              )}
              <Users className="h-5 w-5" />
              <span className="text-green-300 font-bold">{onlineUsers}</span>
              <div className={`w-3 h-3 rounded-full shadow-lg ${isConnected ? 'bg-green-400 animate-ping' : 'bg-red-400 animate-pulse'}`} />
            </div>
          </CardTitle>
        </CardHeader>
        
        <CardContent className="flex-1 flex flex-col p-4">
          {/* Messages Area */}
          <div className="flex-1 overflow-y-auto space-y-3 mb-4" style={{ minHeight: '400px', maxHeight: '600px' }}>
            {messages.map((message) => (
              <div
                key={message.id}
                className={`p-4 rounded-xl ${getMessageStyle(message.type)} group relative shadow-lg border-2 border-transparent hover:border-amber-400/50 transition-all duration-300 hover:scale-105`}
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex-1 min-w-0">
                    <div className="font-bold text-base drop-shadow-md">
                      {message.username}
                      {message.username === username && (
                        <span className="ml-2 text-sm text-amber-300 bg-amber-500/20 px-2 py-1 rounded-full">(You)</span>
                      )}
                    </div>
                    <div className="text-base mt-2 break-words leading-relaxed">{message.message}</div>
                  </div>
                  <div className="flex items-center gap-2">
                    {isAdmin && message.type !== 'system' && (
                      <Button
                        onClick={() => deleteMessage(message.id)}
                        size="sm"
                        variant="ghost"
                        className="h-6 w-6 p-0 opacity-0 group-hover:opacity-100 text-red-400 hover:text-red-300 hover:bg-red-500/20 transition-all duration-300 rounded-full"
                      >
                        <X className="h-4 w-4" />
                      </Button>
                    )}
                    <div className="text-sm opacity-80 text-right font-medium">
                      {formatTime(message.timestamp)}
                    </div>
                  </div>
                </div>
              </div>
            ))}
            <div ref={messagesEndRef} />
          </div>

          {/* Typing Indicators */}
          {typingUsers.length > 0 && (
            <div className="mb-2 text-sm text-amber-400 italic animate-pulse">
              {typingUsers.length === 1 
                ? `${typingUsers[0]} is typing...`
                : `${typingUsers.join(', ')} are typing...`
              }
            </div>
          )}

          {/* Input Area */}
          <div className="flex gap-3">
            <Input
              value={inputMessage}
              onChange={handleInputChange}
              onKeyPress={handleKeyPress}
              placeholder="Type your message, partner..."
              className="flex-1 bg-black/60 border-2 border-amber-400/70 text-amber-200 placeholder:text-amber-500 rounded-xl px-4 py-3 text-base shadow-lg focus:border-amber-300 focus:shadow-amber-500/20 transition-all duration-300"
            />
            <Button
              onClick={sendMessage}
              disabled={!inputMessage.trim()}
              className="bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-400 hover:to-orange-400 text-black px-6 py-3 rounded-xl font-bold shadow-lg hover:shadow-xl transition-all duration-300 disabled:opacity-50"
            >
              <Send className="h-5 w-5" />
            </Button>
          </div>

          <div className="text-sm text-amber-500 mt-3 text-center font-semibold">
            {isConnected ? (
              <span className="text-green-300 bg-green-500/20 px-4 py-2 rounded-full border border-green-400/50">
                💬 Connected to live chat
              </span>
            ) : (
              <span className="text-orange-300 bg-orange-500/20 px-4 py-2 rounded-full border border-orange-400/50">
                💬 Demo mode - Live chat connects when platform goes live
              </span>
            )}
          </div>
        </CardContent>
        </div>
      </Card>
    </div>
  );
};

export default SimpleSaloonChat;