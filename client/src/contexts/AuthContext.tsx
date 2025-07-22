import { createContext, useContext, useState, useEffect, ReactNode } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";

interface User {
  id: number;
  username: string;
  walletAddress: string;
  walletType: string;
  displayName: string | null;
  balance: number;
  solBalance: number;
  xrpBalance: number;
  usdtBalance: number;
  marginMode: string;
  totalEquity: number;
  availableBalance: number;
  usedMargin: number;
  createdAt: Date;
}

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (walletAddress: string, walletType: string, displayName?: string) => Promise<void>;
  logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const queryClient = useQueryClient();

  // Query to get current user
  const { data: user, isLoading } = useQuery({
    queryKey: ["/api/users/me"],
    enabled: isAuthenticated,
    retry: false,
  });

  // Check if user is authenticated on app load
  useEffect(() => {
    const checkAuth = async () => {
      try {
        const response = await fetch("/api/users/me", {
          credentials: "include",
        });
        if (response.ok) {
          setIsAuthenticated(true);
        }
      } catch (error) {
        // User not authenticated
        setIsAuthenticated(false);
      }
    };

    checkAuth();
  }, []);

  const loginMutation = useMutation({
    mutationFn: async (data: { walletAddress: string; walletType: string; displayName?: string }) =>
      apiRequest("/api/users/wallet-auth", {
        method: "POST",
        body: JSON.stringify(data),
      }),
    onSuccess: () => {
      setIsAuthenticated(true);
      queryClient.invalidateQueries({ queryKey: ["/api/users/me"] });
    },
  });

  const logoutMutation = useMutation({
    mutationFn: async () =>
      apiRequest("/api/users/logout", {
        method: "POST",
      }),
    onSuccess: () => {
      setIsAuthenticated(false);
      queryClient.clear();
    },
  });

  const login = async (walletAddress: string, walletType: string, displayName?: string) => {
    await loginMutation.mutateAsync({ walletAddress, walletType, displayName });
  };

  const logout = async () => {
    await logoutMutation.mutateAsync();
  };

  return (
    <AuthContext.Provider
      value={{
        user: user || null,
        isAuthenticated,
        isLoading: isLoading || loginMutation.isPending || logoutMutation.isPending,
        login,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}