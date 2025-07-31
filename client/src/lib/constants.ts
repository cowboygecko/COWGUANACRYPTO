export const TOKENS = [
  "9SHyEFo7q6Q2mW6sdB1iBKaueA5yDaNDcwUPHg7ppump",
  "7ZrEEhvrR58wDH2Dzu7kMgfdbHFUmzJ29nqQDDeYpump",
  "38WKXMNi4vufFjdQv26gjQ64CwyRv6sPL9hTPKjnpump",
  "GTCG25kzoGXwgrPwrPujfLME4fCq3oTD6QkBw3yppump",
  "2WxCAis6bi98jkGzCH1RSXAYcwwuaRHFR3pDEkAUpump",
  "2QLWSLrmtPr3JH1nyYkmzPR6xTcqz2rviRtsg4qipump",
  "XRP-LEDGER-TOKEN-ADDRESS-PLACEHOLDER"
];

export const TOKEN_ICONS = {
  "9SHyEFo7q6Q2mW6sdB1iBKaueA5yDaNDcwUPHg7ppump": "horse-head",
  "7ZrEEhvrR58wDH2Dzu7kMgfdbHFUmzJ29nqQDDeYpump": "hat-cowboy",
  "38WKXMNi4vufFjdQv26gjQ64CwyRv6sPL9hTPKjnpump": "boot",
  "GTCG25kzoGXwgrPwrPujfLME4fCq3oTD6QkBw3yppump": "lasso",
  "2WxCAis6bi98jkGzCH1RSXAYcwwuaRHFR3pDEkAUpump": "cactus",
  "2QLWSLrmtPr3JH1nyYkmzPR6xTcqz2rviRtsg4qipump": "sheriff",
  "XRP-LEDGER-TOKEN-ADDRESS-PLACEHOLDER": "coins"
};

export const LEVERAGE_OPTIONS = [1, 2, 5, 10, 20];

export const DEFAULT_CHART_DATA = {
  prices: [0.0115, 0.0118, 0.0122, 0.0120, 0.0125, 0.0127, 0.0132, 0.0129, 0.0133, 0.0137, 0.0135, 0.0142, 0.0138, 0.0135, 0.0127],
  times: ["10:00", "10:30", "11:00", "11:30", "12:00", "12:30", "13:00", "13:30", "14:00", "14:30", "15:00", "15:30", "16:00", "16:30", "17:00"]
};

export const RANCH_STATS = {
  volume24h: "$12.7M",
  activeTraders: "1,243",
  openPositions: "5,892"
};

export const MARKET_ACTIVITY_TYPES = {
  LONG: "LONG",
  SHORT: "SHORT",
  LIQUIDATION: "LIQUIDATION"
};

export const NAV_ITEMS = [
  { name: "Trading", icon: "chart-line", path: "/" },
  { name: "Pro Terminal", icon: "chart-bar", path: "/advanced-trading" },
  { name: "Dollar Fortress 💵", icon: "dollar-sign", path: "/#outlaw-hideout" },
  { name: "DEX Swap", icon: "exchange-alt", path: "/dex" },
  { name: "Demo Trading", icon: "coins", path: "/demo-trading" },
  { name: "NFT Mint", icon: "wallet", path: "/mint" },
  { name: "Chess Challenge", icon: "chess", path: "/chess" },
  { name: "Game 🐊", icon: "gamepad", path: "/game" },
  { name: "Leaderboard", icon: "trophy", path: "/leaderboard" },
  { name: "Rewards", icon: "gift", path: "/rewards" },
  { name: "Saloon Chat", icon: "comments", path: "/chat" },
  { name: "Security 🔐", icon: "shield-alt", path: "/security" },
  { name: "Support 🤠", icon: "headset", path: "/contact" },
  { name: "Movie 🎬", icon: "film", path: "/movie" }
];

export const ACHIEVEMENT_LEVELS = {
  ROOKIE: { name: "🤠 Ranch Rookie", minProfit: 0, color: "#8B4513" },
  COWBOY: { name: "🐴 Trail Cowboy", minProfit: 100, color: "#CD853F" },
  GUNSLINGER: { name: "🔫 Quick Gunslinger", minProfit: 500, color: "#DAA520" },
  SHERIFF: { name: "⭐ Town Sheriff", minProfit: 1000, color: "#FFD700" },
  LEGEND: { name: "👑 Wild West Legend", minProfit: 5000, color: "#00ffa3" }
};

export const REFERRAL_REWARDS = {
  SIGNUP_BONUS: 10, // $10 for each referral signup
  TRADING_COMMISSION: 0.05, // 5% of trading fees from referrals
  MONTHLY_BONUS: 50 // $50 monthly bonus for active referrers
};

export const DAILY_CHALLENGES = [
  { id: 1, title: "First Trade", description: "Make your first trade of the day", reward: 5, icon: "🎯" },
  { id: 2, title: "Profit Hunter", description: "Close a position with 10%+ profit", reward: 15, icon: "💰" },
  { id: 3, title: "Volume Trader", description: "Trade $1000+ volume today", reward: 25, icon: "📈" },
  { id: 4, title: "Chat Cowboy", description: "Send 5 messages in Saloon Chat", reward: 10, icon: "💬" },
  { id: 5, title: "NFT Collector", description: "Mint a Cowguana NFT", reward: 20, icon: "🎨" }
];
