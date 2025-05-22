import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { useWebSocket } from '@/lib/hooks/useWebSocket';
import { useToast } from '@/hooks/use-toast';
import { formatTimestamp } from '@/lib/utils';

interface ChatMessage {
  id: number;
  userId: number;
  username: string;
  content: string;
  timestamp: string | Date;
}

interface ChatContextType {
  messages: ChatMessage[];
  isConnected: boolean;
  sendMessage: (content: string) => void;
  error: string | null;
}

const ChatContext = createContext<ChatContextType>({
  messages: [],
  isConnected: false,
  sendMessage: () => {},
  error: null
});

export function useChat() {
  return useContext(ChatContext);
}

interface ChatProviderProps {
  children: ReactNode;
}

export function ChatProvider({ children }: ChatProviderProps) {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [error, setError] = useState<string | null>(null);
  const { toast } = useToast();

  // Get username from localStorage or generate one
  const getUsername = () => {
    let username = localStorage.getItem('cowguana-username');
    
    if (!username) {
      const randomUsername = `Cowboy${Math.floor(Math.random() * 10000)}`;
      localStorage.setItem('cowguana-username', randomUsername);
      username = randomUsername;
    }
    
    return username;
  };

  const username = getUsername();
  
  // Get userId from localStorage or generate one
  const getUserId = () => {
    let userId = localStorage.getItem('cowguana-userId');
    
    if (!userId) {
      const randomUserId = Math.floor(Math.random() * 1000000).toString();
      localStorage.setItem('cowguana-userId', randomUserId);
      userId = randomUserId;
    }
    
    return parseInt(userId, 10);
  };

  const userId = getUserId();

  const { isConnected, sendMessage: wsSendMessage } = useWebSocket({
    onOpen: () => {
      // Authenticate with the server
      wsSendMessage({
        type: 'auth',
        payload: { userId, username }
      });
      setError(null);
    },
    onMessage: (data) => {
      if (data.type === 'chat_history') {
        setMessages(data.payload.reverse());
      } else if (data.type === 'new_chat_message') {
        setMessages(prev => [data.payload, ...prev]);
      } else if (data.type === 'error') {
        setError(data.payload);
        toast({
          title: 'Chat Error',
          description: data.payload,
          variant: 'destructive',
        });
      }
    },
    onError: () => {
      setError('Failed to connect to chat server');
    }
  });

  const sendMessage = (content: string) => {
    if (!content.trim()) return;
    
    if (!isConnected) {
      toast({
        title: 'Not Connected',
        description: 'Could not send message - not connected to chat server',
        variant: 'destructive',
      });
      return;
    }

    wsSendMessage({
      type: 'chat_message',
      payload: { content }
    });
  };

  return (
    <ChatContext.Provider value={{ messages, isConnected, sendMessage, error }}>
      {children}
    </ChatContext.Provider>
  );
}
