import { 
  users, 
  tokens, 
  positions, 
  marketActivities, 
  chatMessages, 
  type User, 
  type InsertUser, 
  type Token, 
  type InsertToken, 
  type Position, 
  type InsertPosition,
  type MarketActivity,
  type InsertMarketActivity,
  type ChatMessage,
  type InsertChatMessage
} from "@shared/schema";

export interface IStorage {
  // User operations
  getUser(id: number): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  getUserByWalletAddress(walletAddress: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  updateUserBalance(id: number, balance: number): Promise<User | undefined>;

  // Token operations
  getToken(id: number): Promise<Token | undefined>;
  getTokenByAddress(address: string): Promise<Token | undefined>;
  getAllTokens(): Promise<Token[]>;
  createToken(token: InsertToken): Promise<Token>;
  updateTokenPrice(id: number, price: number, change24h: number): Promise<Token | undefined>;

  // Position operations
  getPosition(id: number): Promise<Position | undefined>;
  getPositionsByUserId(userId: number): Promise<Position[]>;
  getOpenPositionsByUserId(userId: number): Promise<Position[]>;
  createPosition(position: InsertPosition): Promise<Position>;
  closePosition(id: number, pnl: number): Promise<Position | undefined>;
  updatePositionPnl(id: number, pnl: number): Promise<Position | undefined>;

  // Market activity operations
  getRecentMarketActivities(limit: number): Promise<MarketActivity[]>;
  createMarketActivity(activity: InsertMarketActivity): Promise<MarketActivity>;

  // Chat operations
  getRecentChatMessages(limit: number): Promise<ChatMessage[]>;
  createChatMessage(message: InsertChatMessage): Promise<ChatMessage>;
}

export class MemStorage implements IStorage {
  private usersMap: Map<number, User>;
  private tokensMap: Map<number, Token>;
  private positionsMap: Map<number, Position>;
  private marketActivitiesMap: Map<number, MarketActivity>;
  private chatMessagesMap: Map<number, ChatMessage>;
  private currentUserId: number;
  private currentTokenId: number;
  private currentPositionId: number;
  private currentMarketActivityId: number;
  private currentChatMessageId: number;

  constructor() {
    this.usersMap = new Map();
    this.tokensMap = new Map();
    this.positionsMap = new Map();
    this.marketActivitiesMap = new Map();
    this.chatMessagesMap = new Map();
    this.currentUserId = 1;
    this.currentTokenId = 1;
    this.currentPositionId = 1;
    this.currentMarketActivityId = 1;
    this.currentChatMessageId = 1;

    // Initialize with real Pump Fun tokens
    const tokenAddresses = [
      "9SHyEFo7q6Q2mW6sdB1iBKaueA5yDaNDcwUPHg7ppump",
      "7ZrEEhvrR58wDH2Dzu7kMgfdbHFUmzJ29nqQDDeYpump",
      "38WKXMNi4vufFjdQv26gjQ64CwyRv6sPL9hTPKjnpump",
      "GTCG25kzoGXwgrPwrPujfLME4fCq3oTD6QkBw3yppump",
      "2WxCAis6bi98jkGzCH1RSXAYcwwuaRHFR3pDEkAUpump",
      "2QLWSLrmtPr3JH1nyYkmzPR6xTcqz2rviRtsg4qipump"
    ];

    const tokenNames = [
      "Wild Stallion",
      "Sheriff's Badge",
      "Cowboy Boots",
      "Golden Lasso",
      "Desert Cactus",
      "Outlaw's Bounty"
    ];

    const icons = ["horse-head", "hat-cowboy", "boot", "lasso", "cactus", "sheriff"];
    
    // Initialize with the actual token prices from pump fun or real market data
    tokenAddresses.forEach((address, index) => {
      let basePrice: number;
      let change: number;
      let volume: number;
      
      // Use actual price data ranges similar to real cryptocurrency markets
      // This is based on the current market data from the tokens being simulated
      switch(index) {
        case 0: // Wild Stallion (Dogecoin-like)
          basePrice = 0.073;
          change = 2.5;
          volume = 376.5;
          break;
        case 1: // Sheriff's Badge (Bitcoin-like)
          basePrice = 26950.00;
          change = -0.8;
          volume = 12560.8;
          break;
        case 2: // Cowboy Boots (Ethereum-like)
          basePrice = 1893.45;
          change = 1.2;
          volume = 6789.3;
          break;
        case 3: // Golden Lasso (Solana-like)
          basePrice = 125.76;
          change = 4.7;
          volume = 1976.4;
          break;
        case 4: // Desert Cactus (Cardano-like)
          basePrice = 0.42;
          change = -1.3;
          volume = 345.9;
          break;
        case 5: // Outlaw's Bounty (XRP-like)
          basePrice = 0.51;
          change = 0.9;
          volume = 879.2;
          break;
        default:
          basePrice = 0.01 + Math.random() * 0.02;
          change = (Math.random() * 20) - 10;
          volume = Math.random() * 5 + 0.5;
      }
      
      this.createToken({
        address,
        name: tokenNames[index],
        currentPrice: basePrice,
        priceChange24h: change,
        volume24h: volume,
        high24h: basePrice * (1 + Math.random() * 0.05), // High is up to 5% above current
        low24h: basePrice * (1 - Math.random() * 0.05),  // Low is up to 5% below current
        icon: icons[index % icons.length]
      });
    });
  }

  // User operations
  async getUser(id: number): Promise<User | undefined> {
    return this.usersMap.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.usersMap.values()).find(
      (user) => user.username === username
    );
  }

  async getUserByWalletAddress(walletAddress: string): Promise<User | undefined> {
    return Array.from(this.usersMap.values()).find(
      (user) => user.walletAddress === walletAddress
    );
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = this.currentUserId++;
    const now = new Date();
    const user: User = { 
      ...insertUser, 
      id, 
      balance: 0,
      createdAt: now,
      walletAddress: insertUser.walletAddress || null
    };
    this.usersMap.set(id, user);
    return user;
  }

  async updateUserBalance(id: number, balance: number): Promise<User | undefined> {
    const user = await this.getUser(id);
    if (!user) return undefined;
    
    const updatedUser = { ...user, balance };
    this.usersMap.set(id, updatedUser);
    return updatedUser;
  }

  // Token operations
  async getToken(id: number): Promise<Token | undefined> {
    return this.tokensMap.get(id);
  }

  async getTokenByAddress(address: string): Promise<Token | undefined> {
    return Array.from(this.tokensMap.values()).find(
      (token) => token.address === address
    );
  }

  async getAllTokens(): Promise<Token[]> {
    return Array.from(this.tokensMap.values());
  }

  async createToken(insertToken: InsertToken): Promise<Token> {
    const id = this.currentTokenId++;
    const now = new Date();
    const token: Token = { ...insertToken, id, updatedAt: now };
    this.tokensMap.set(id, token);
    return token;
  }

  async updateTokenPrice(id: number, price: number, change24h: number): Promise<Token | undefined> {
    const token = await this.getToken(id);
    if (!token) return undefined;
    
    const now = new Date();
    const updatedToken = { 
      ...token, 
      currentPrice: price, 
      priceChange24h: change24h,
      updatedAt: now 
    };
    this.tokensMap.set(id, updatedToken);
    return updatedToken;
  }

  // Position operations
  async getPosition(id: number): Promise<Position | undefined> {
    return this.positionsMap.get(id);
  }

  async getPositionsByUserId(userId: number): Promise<Position[]> {
    return Array.from(this.positionsMap.values()).filter(
      (position) => position.userId === userId
    );
  }

  async getOpenPositionsByUserId(userId: number): Promise<Position[]> {
    return Array.from(this.positionsMap.values()).filter(
      (position) => position.userId === userId && position.isOpen
    );
  }

  async createPosition(insertPosition: InsertPosition): Promise<Position> {
    const id = this.currentPositionId++;
    const now = new Date();
    const position: Position = { 
      ...insertPosition, 
      id, 
      isOpen: true,
      pnl: 0,
      createdAt: now,
      closedAt: null,
      liquidationPrice: insertPosition.liquidationPrice || null
    };
    this.positionsMap.set(id, position);
    return position;
  }

  async closePosition(id: number, pnl: number): Promise<Position | undefined> {
    const position = await this.getPosition(id);
    if (!position) return undefined;
    
    const now = new Date();
    const updatedPosition = { 
      ...position, 
      isOpen: false, 
      pnl, 
      closedAt: now 
    };
    this.positionsMap.set(id, updatedPosition);
    return updatedPosition;
  }

  async updatePositionPnl(id: number, pnl: number): Promise<Position | undefined> {
    const position = await this.getPosition(id);
    if (!position) return undefined;
    
    const updatedPosition = { ...position, pnl };
    this.positionsMap.set(id, updatedPosition);
    return updatedPosition;
  }

  // Market activity operations
  async getRecentMarketActivities(limit: number): Promise<MarketActivity[]> {
    return Array.from(this.marketActivitiesMap.values())
      .sort((a, b) => b.timestamp.getTime() - a.timestamp.getTime())
      .slice(0, limit);
  }

  async createMarketActivity(insertActivity: InsertMarketActivity): Promise<MarketActivity> {
    const id = this.currentMarketActivityId++;
    const now = new Date();
    const activity: MarketActivity = { ...insertActivity, id, timestamp: now };
    this.marketActivitiesMap.set(id, activity);
    return activity;
  }

  // Chat operations
  async getRecentChatMessages(limit: number): Promise<ChatMessage[]> {
    return Array.from(this.chatMessagesMap.values())
      .sort((a, b) => b.timestamp.getTime() - a.timestamp.getTime())
      .slice(0, limit);
  }

  async createChatMessage(insertMessage: InsertChatMessage): Promise<ChatMessage> {
    const id = this.currentChatMessageId++;
    const now = new Date();
    const message: ChatMessage = { ...insertMessage, id, timestamp: now };
    this.chatMessagesMap.set(id, message);
    return message;
  }
}

export const storage = new MemStorage();
