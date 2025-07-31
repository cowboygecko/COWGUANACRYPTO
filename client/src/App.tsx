import { Switch, Route } from "wouter";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";
import CowguanaLayout from "@/components/CowguanaLayout";
import Trading from "@/pages/Trading";
import Chat from "@/pages/Chat";
import MintPage from "@/pages/MintPage";
import Leaderboard from "@/pages/Leaderboard";
import Rewards from "@/pages/Rewards";
import Movie from "@/pages/Movie";
import ReferralDemo from "@/pages/ReferralDemo";
import ChessChallenge from "@/pages/ChessChallenge";
import Chess from "@/pages/Chess";
import Contact from "@/pages/Contact";
import Security from "@/pages/Security";
import WalletTest from "@/pages/WalletTest";
import CowboyEasterEggs from "@/components/CowboyEasterEggs";
import WalletAuth from "@/components/WalletAuth";
import EnhancedAuth from "@/pages/EnhancedAuth";
import ChatModeration from "@/pages/ChatModeration";
import JupiterDEX from "@/pages/JupiterDEX";
import MultiChainWallet from "@/components/MultiChainWallet";
import DemoTrading from "@/pages/demo-trading";
import AdvancedTrading from "@/pages/advanced-trading";
import GameAnnouncement from "@/pages/GameAnnouncement";
import { AuthProvider, useAuth } from "@/contexts/AuthContext";
import { WalletProvider } from "@/components/WalletAdapter";
import { useEffect } from "react";
import { useToast } from "@/hooks/use-toast";

function Router() {
  return (
    <Switch>
      {/* Main trading page */}
      <Route path="/" component={Trading} />
      
      {/* Chat page - for mobile view */}
      <Route path="/chat" component={Chat} />
      
      {/* Trading page duplicate for consistency */}
      <Route path="/trading" component={Trading} />
      
      {/* Phantom wallet integration */}
      <Route path="/mint" component={MintPage} />
      
      {/* Leaderboard and rewards */}
      <Route path="/leaderboard" component={Leaderboard} />
      <Route path="/rewards" component={Rewards} />
      
      {/* Movie page */}
      <Route path="/movie" component={Movie} />
      
      {/* Referral system demo */}
      <Route path="/referral" component={ReferralDemo} />
      
      {/* Chess Challenge */}
      <Route path="/chess" component={Chess} />
      <Route path="/chess-challenge" component={ChessChallenge} />
      
      {/* Contact/Support */}
      <Route path="/contact" component={Contact} />
      <Route path="/support" component={Contact} />
      
      {/* Security */}
      <Route path="/security" component={Security} />
      
      {/* Enhanced wallet authentication */}
      <Route path="/wallet-enhanced" component={EnhancedAuth} />
      
      {/* Chat moderation panel */}
      <Route path="/chat-moderation" component={ChatModeration} />
      
      {/* Jupiter DEX Integration */}
      <Route path="/dex" component={JupiterDEX} />
      <Route path="/swap" component={JupiterDEX} />
      
      {/* Demo Trading with 100% accurate prices */}
      <Route path="/demo-trading" component={DemoTrading} />
      
      {/* Advanced Trading Terminal */}
      <Route path="/advanced-trading" component={AdvancedTrading} />
      
      {/* Cowguana Game Announcement */}
      <Route path="/game" component={GameAnnouncement} />
      <Route path="/cowguana-game" component={GameAnnouncement} />
      
      {/* Multi-chain wallet connection */}
      <Route path="/wallet-multichain" component={MultiChainWallet} />
      
      {/* Simple wallet test */}
      <Route path="/wallet-test" component={WalletTest} />
      
      {/* Fallback to 404 */}
      <Route component={NotFound} />
    </Switch>
  );
}

function AppContent() {
  const { user, isAuthenticated, isLoading, login } = useAuth();
  const { toast } = useToast();

  useEffect(() => {
    if (isAuthenticated && user) {
      // Welcome message when user is authenticated
      toast({
        title: `Welcome back, ${user.displayName || user.username}!`,
        description: "Your wallet-based account is ready for professional trading.",
        duration: 5000,
      });
    }
  }, [isAuthenticated, user, toast]);

  // Use effect to handle auto-login to prevent render cycle issues
  useEffect(() => {
    if (!isAuthenticated && !isLoading) {
      // Auto-login as demo user to access the app
      login({ 
        id: 1, 
        username: 'DemoUser', 
        displayName: 'Demo Cowboy',
        walletAddress: 'demo123456789'
      });
    }
  }, [isAuthenticated, isLoading, login]);

  // Show loading while checking authentication
  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-orange-900 via-red-900 to-yellow-800 flex items-center justify-center">
        <div className="text-white text-xl">Loading...</div>
      </div>
    );
  }

  return (
    <CowguanaLayout>
      <Router />
    </CowguanaLayout>
  );
}

function App() {
  return (
    <TooltipProvider>
      <AuthProvider>
        <WalletProvider>
          <Toaster />
          <CowboyEasterEggs />
          <AppContent />
        </WalletProvider>
      </AuthProvider>
    </TooltipProvider>
  );
}

export default App;
