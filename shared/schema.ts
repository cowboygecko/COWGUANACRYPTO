import { pgTable, text, serial, integer, boolean, timestamp, real, jsonb } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const users = pgTable("users", {
  id: serial("id").primaryKey(),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
  walletAddress: text("wallet_address"),
  balance: real("balance").default(0).notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull()
});

export const tokens = pgTable("tokens", {
  id: serial("id").primaryKey(),
  address: text("address").notNull().unique(),
  name: text("name").notNull(),
  currentPrice: real("current_price").notNull(),
  priceChange24h: real("price_change_24h").notNull(),
  volume24h: real("volume_24h").notNull(),
  high24h: real("high_24h").notNull(),
  low24h: real("low_24h").notNull(),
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
  isOpen: boolean("is_open").default(true).notNull(),
  pnl: real("pnl"),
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
  password: true,
  walletAddress: true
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
