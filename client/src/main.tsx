import { createRoot } from "react-dom/client";
import App from "./App";
import "./index.css";
import { QueryClientProvider } from "@tanstack/react-query";
import { queryClient } from "./lib/queryClient";
import { WalletProvider } from "./contexts/WalletContext";
import { TradingProvider } from "./contexts/TradingContext";
import { ChatProvider } from "./contexts/ChatContext";

createRoot(document.getElementById("root")!).render(
  <QueryClientProvider client={queryClient}>
    <WalletProvider>
      <TradingProvider>
        <ChatProvider>
          <App />
        </ChatProvider>
      </TradingProvider>
    </WalletProvider>
  </QueryClientProvider>
);
