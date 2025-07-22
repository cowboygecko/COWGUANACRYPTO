import { pgTable, text, serial, integer, boolean, timestamp, real, jsonb } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const users = pgTable("users", {
  id: serial("id").primaryKey(),
  username: text("username").notNull().unique(),
  walletAddress: text("wallet_address").notNull().unique(), // Primary login credential
  walletType: text("wallet_type").notNull(), // 'phantom' or 'xrp'
  displayName: text("display_name"), // Optional display name
  balance: real("balance").default(0).notNull(),
  solBalance: real("sol_balance").default(1000).notNull(), // SOL wallet balance
  xrpBalance: real("xrp_balance").default(1000).notNull(), // XRP wallet balance
  usdtBalance: real("usdt_balance").default(10000).notNull(), // USDT collateral balance
  marginMode: text("margin_mode").default('isolated').notNull(), // 'isolated' or 'cross'
  totalEquity: real("total_equity").default(0).notNull(), // Total account equity across all currencies
  availableBalance: real("available_balance").default(0).notNull(), // Available for new positions
  usedMargin: real("used_margin").default(0).notNull(), // Margin currently in use
  referralCode: text("referral_code").notNull().unique(), // User's unique referral code
  referredBy: text("referred_by"), // Referral code of the user who referred this user
  totalReferrals: integer("total_referrals").default(0).notNull(), // Total number of users referred
  referralEarnings: real("referral_earnings").default(0).notNull(), // Total earnings from referrals
  createdAt: timestamp("created_at").defaultNow().notNull()
});

export const tokens = pgTable("tokens", {
  id: serial("id").primaryKey(),
  address: text("address").notNull().unique(),
  name: text("name").notNull(),
  currentPrice: real("current_price").notNull(),
  markPrice: real("mark_price").notNull(), // Mark price for fair value calculation
  indexPrice: real("index_price").notNull(), // Index price from spot exchanges
  fundingRate: real("funding_rate").default(0).notNull(), // 8-hour funding rate
  openInterest: real("open_interest").default(0).notNull(), // Total open interest
  priceChange24h: real("price_change_24h").notNull(),
  volume24h: real("volume_24h").notNull(),
  high24h: real("high_24h").notNull(),
  low24h: real("low_24h").notNull(),
  maxLeverage: integer("max_leverage").default(100).notNull(), // Maximum allowed leverage
  maintenanceMarginRate: real("maintenance_margin_rate").default(0.005).notNull(), // 0.5% default
  makerFee: real("maker_fee").default(0.0002).notNull(), // 0.02% maker fee
  takerFee: real("taker_fee").default(0.0006).notNull(), // 0.06% taker fee
  icon: text("icon").notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull()
});

export const positions = pgTable("positions", {
  id: serial("id").primaryKey(),
  userId: integer("user_id").notNull().references(() => users.id),
  tokenId: integer("token_id").notNull().references(() => tokens.id),
  type: text("type").notNull(), // "LONG" or "SHORT"
  size: real("size").notNull(),
  leverage: integer("leverage").notNull(),
  entryPrice: real("entry_price").notNull(),
  liquidationPrice: real("liquidation_price"),
  markPrice: real("mark_price"), // Current mark price for PnL calculation
  marginType: text("margin_type").notNull().default('isolated'), // 'isolated' or 'cross'
  initialMargin: real("initial_margin").notNull(), // Required margin to open position
  maintenanceMargin: real("maintenance_margin").notNull(), // Minimum margin to keep position open
  collateralCurrency: text("collateral_currency").notNull().default('SOL'), // 'SOL' or 'XRP' or 'USDT'
  fundingRate: real("funding_rate").default(0), // Current funding rate for perpetual contracts
  lastFundingTime: timestamp("last_funding_time"),
  isOpen: boolean("is_open").default(true).notNull(),
  pnl: real("pnl"),
  unrealizedPnl: real("unrealized_pnl"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  closedAt: timestamp("closed_at")
});

export const marketActivities = pgTable("market_activities", {
  id: serial("id").primaryKey(),
  tokenId: integer("token_id").notNull().references(() => tokens.id),
  type: text("type").notNull(), // "LONG", "SHORT", "LIQUIDATION"
  price: real("price").notNull(),
  size: real("size").notNull(),
  value: real("value").notNull(),
  timestamp: timestamp("timestamp").defaultNow().notNull()
});

export const chatMessages = pgTable("chat_messages", {
  id: serial("id").primaryKey(),
  userId: integer("user_id").notNull().references(() => users.id),
  content: text("content").notNull(),
  timestamp: timestamp("timestamp").defaultNow().notNull()
});

// Insert schemas
export const insertUserSchema = createInsertSchema(users).pick({
  username: true,
  walletAddress: true,
  walletType: true,
  displayName: true
});

export const walletLoginSchema = z.object({
  walletAddress: z.string().min(1, "Wallet address is required"),
  walletType: z.enum(["phantom", "metamask", "xumm"], {
    required_error: "Wallet type must be phantom, metamask, or xumm"
  }),
  displayName: z.string().optional(),
  referralCode: z.string().optional()
});

export const insertTokenSchema = createInsertSchema(tokens).pick({
  address: true,
  name: true,
  currentPrice: true,
  priceChange24h: true,
  volume24h: true,
  high24h: true,
  low24h: true,
  icon: true
});

export const insertPositionSchema = createInsertSchema(positions).pick({
  userId: true,
  tokenId: true,
  type: true,
  size: true,
  leverage: true,
  entryPrice: true,
  liquidationPrice: true
});

export const insertMarketActivitySchema = createInsertSchema(marketActivities).pick({
  tokenId: true,
  type: true,
  price: true,
  size: true,
  value: true
});

export const insertChatMessageSchema = createInsertSchema(chatMessages).pick({
  userId: true,
  content: true
});

// Types
export type InsertUser = z.infer<typeof insertUserSchema>;
export type InsertToken = z.infer<typeof insertTokenSchema>;
export type InsertPosition = z.infer<typeof insertPositionSchema>;
export type InsertMarketActivity = z.infer<typeof insertMarketActivitySchema>;
export type InsertChatMessage = z.infer<typeof insertChatMessageSchema>;

export type User = typeof users.$inferSelect;
export type Token = typeof tokens.$inferSelect;
export type Position = typeof positions.$inferSelect;
export type MarketActivity = typeof marketActivities.$inferSelect;
export type ChatMessage = typeof chatMessages.$inferSelect;
