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
import CowboyEasterEggs from "@/components/CowboyEasterEggs";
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
      
      {/* Fallback to 404 */}
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  const { toast } = useToast();

  useEffect(() => {
    // Welcome message when the app first loads
    toast({
      title: "Welcome to Cowguana!",
      description: "Professional derivatives trading with 200x leverage. Connect your real wallet to start trading.",
      duration: 5000,
    });
  }, []);

  return (
    <TooltipProvider>
      <Toaster />
      <CowboyEasterEggs />
      <CowguanaLayout>
        <Router />
      </CowguanaLayout>
    </TooltipProvider>
  );
}

export default App;
