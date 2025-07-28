import { useState } from "react";
import CowguanaLayout from "@/components/CowguanaLayout";
import { AdvancedTradingTerminal } from "@/components/AdvancedTradingTerminal";
import { MarketOverview } from "@/components/MarketOverview";
import { ProfessionalPortfolio } from "@/components/ProfessionalPortfolio";
import { Button } from "@/components/ui/button";
import { BarChart3, LineChart, Wallet } from "lucide-react";

export default function AdvancedTrading() {
  const [activeView, setActiveView] = useState<"terminal" | "overview" | "portfolio">("terminal");

  return (
    <CowguanaLayout>
      <div className="min-h-screen bg-gray-950">
        {/* Navigation Bar */}
        <div className="border-b border-gray-800 bg-gray-900">
          <div className="container mx-auto px-4">
            <div className="flex items-center justify-between py-4">
              <h1 className="text-2xl font-bold text-white">Professional Trading Terminal</h1>
              <div className="flex gap-2">
                <Button
                  onClick={() => setActiveView("terminal")}
                  variant={activeView === "terminal" ? "default" : "ghost"}
                  className={activeView === "terminal" ? "bg-amber-600 hover:bg-amber-700" : ""}
                >
                  <BarChart3 className="w-4 h-4 mr-2" />
                  Trading Terminal
                </Button>
                <Button
                  onClick={() => setActiveView("overview")}
                  variant={activeView === "overview" ? "default" : "ghost"}
                  className={activeView === "overview" ? "bg-amber-600 hover:bg-amber-700" : ""}
                >
                  <LineChart className="w-4 h-4 mr-2" />
                  Market Overview
                </Button>
                <Button
                  onClick={() => setActiveView("portfolio")}
                  variant={activeView === "portfolio" ? "default" : "ghost"}
                  className={activeView === "portfolio" ? "bg-amber-600 hover:bg-amber-700" : ""}
                >
                  <Wallet className="w-4 h-4 mr-2" />
                  Portfolio
                </Button>
              </div>
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="container mx-auto px-4 py-6">
          {activeView === "terminal" && <AdvancedTradingTerminal />}
          {activeView === "overview" && <MarketOverview />}
          {activeView === "portfolio" && <ProfessionalPortfolio />}
        </div>
      </div>
    </CowguanaLayout>
  );
}