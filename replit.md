# Cowguana Trading Platform

## Overview

Cowguana is a fee-free crypto trading platform with a western theme. The application allows users to trade cryptocurrencies with features like shorting positions, leverage trading, and real-time chat with other traders. Now featuring an exciting movie announcement with a countdown timer for the upcoming Cowguana movie trailer release! It's built as a full-stack JavaScript/TypeScript application with a React frontend and an Express backend, using Drizzle ORM for database operations.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

The application follows a modern web application architecture with clear separation of concerns:

1. **Frontend**: React application using Vite as the build tool
   - Uses Shadcn UI components for consistent styling
   - Tailwind CSS for styling
   - React Query for data fetching and state management
   - Context API for global state (wallet, trading, chat)
   - WebSocket for real-time updates and chat

2. **Backend**: Node.js with Express
   - RESTful API for user authentication, trading operations
   - WebSocket server for real-time updates and chat
   - Drizzle ORM for database interactions
   - Schema validation with Zod

3. **Database**: PostgreSQL (via Drizzle ORM)
   - Tables for users, tokens, positions, and market activities
   - Session management with connect-pg-simple

4. **Communication**:
   - REST API for most operations
   - WebSockets for real-time updates and chat

## Key Components

### Frontend Components

1. **Layout and Navigation**:
   - `CowguanaLayout`: Main layout wrapper with header, sidebar, and footer
   - `Header`: Navigation and wallet connection
   - `Sidebar`: Navigation links and token list
   - `Footer`: Site footer with links and info

2. **Trading Interface**:
   - `TradingView`: Chart display for token prices
   - `TradingControls`: Interface for creating long/short positions
   - `OpenPositions`: Table showing user's open positions
   - `MarketActivity`: Real-time feed of market activities

3. **Chat Interface**:
   - `SaloonChat`: Western-themed chat room for traders

4. **State Management**:
   - `WalletContext`: Manages wallet connection and balance
   - `TradingContext`: Manages trading state (tokens, positions)
   - `ChatContext`: Manages chat messages and websocket connection

### Backend Components

1. **API Routes**:
   - User authentication and management
   - Token price and information
   - Trading operations (create/close positions)
   - Market activities

2. **WebSocket Server**:
   - Real-time price updates
   - Chat message broadcasting
   - Trading notifications

3. **Storage Layer**:
   - Database interface for all data operations
   - Abstraction over Drizzle ORM

## Data Flow

1. **Authentication Flow**:
   - User registers or connects wallet
   - Session is established and stored in database
   - Frontend stores wallet information in local storage

2. **Trading Flow**:
   - User selects token from sidebar
   - Price chart is displayed in TradingView
   - User enters amount and leverage in TradingControls
   - Position is created via API call
   - Real-time updates on position PnL via WebSocket

3. **Chat Flow**:
   - WebSocket connection established on app load
   - Chat messages are sent via WebSocket
   - New messages are broadcasted to all connected clients

## External Dependencies

### Frontend Dependencies
- React and React DOM for UI
- React Query for data fetching
- Shadcn UI and Radix UI primitives for components
- Tailwind CSS for styling
- Recharts for charting
- WebSocket for real-time communication

### Backend Dependencies
- Express for API server
- Drizzle ORM for database operations
- Zod for schema validation
- WebSocket for real-time updates
- Neon Database serverless driver

## Database Schema

The database schema consists of the following tables:

1. **users**:
   - Primary user information
   - Wallet address and balance
   - Authentication details

2. **tokens**:
   - Token information and prices
   - Price history and volume data

3. **positions**:
   - Trading positions (long/short)
   - Entry price, leverage, and PnL
   - Relationship to users and tokens

4. **market_activities**:
   - Recent market activities
   - Used for the activity feed

## Deployment Strategy

The application is configured for deployment on Replit:

1. **Development**:
   - `npm run dev` starts the development server
   - Uses Vite for hot module replacement
   - Express server in development mode

2. **Production**:
   - `npm run build` bundles the frontend and backend
   - Frontend assets are served statically
   - Database connections use production configuration

3. **Environment Configuration**:
   - Database URL from environment variables
   - Separate development and production modes

## Implementation Notes

1. **Authentication**:
   - Currently supports simple username/password and wallet-based authentication
   - Sessions are stored in the PostgreSQL database

2. **Trading Engine**:
   - Mock trading engine for demonstration
   - Position PnL is calculated on the server

3. **Data Persistence**:
   - All data is stored in PostgreSQL using Drizzle ORM
   - Schema is defined in shared/schema.ts

## Recent Changes

### July 22, 2025 - WEEX-Style Professional Trading Platform Implementation
- **WEEX-Style Derivatives Trading**: Implemented professional-grade derivatives platform matching WEEX features
  - WeexStyleInterface with professional trading layout and up to 200x leverage support
  - Combined/Cross margin and Isolated margin modes with intelligent risk management
  - WeexOrderBook component with real-time order flow visualization and market depth
  - Advanced order types: Market, Limit, Stop, Take-Profit/Stop-Loss combinations
  - Funding rate tracking, APR calculations, and 8-hour funding cycles
  - Professional fee structure: 0.02% makers, 0.06% takers (matching WEEX)

- **Enhanced Database Schema**: Extended for professional derivatives trading
  - Updated positions table with margin types, funding rates, mark prices, and liquidation prices
  - Multi-currency user balances (SOL, XRP, USDT) with cross-margin account management
  - Advanced token data including funding rates, open interest, and maintenance margin rates
  - Professional risk management with initial margin and maintenance margin tracking

- **Professional Trading Layout**: Multi-panel WEEX-style interface
  - 3-column layout: Order Book, Main Trading Interface, Market Stats & Controls
  - Real-time order book with bid/ask depth visualization and spread tracking
  - Market statistics panel showing 24h volume, open interest, funding APR, long/short ratios
  - Top trading pairs sidebar with real-time price changes and volume data
  - Leverage slider (1x-200x), percentage-based position sizing, and quick order buttons
  - Professional position management with ROE tracking, margin ratio monitoring, and funding cost calculations

- **NFT Minting System**: Maintained separate XRP-exclusive system
  - Unchanged XRP-only NFT minting (10 XRP per mint) with clear separation from trading
  - Trading dashboard shows distinct "NFT Minting: XRP Only" vs "Trading Currencies: SOL & XRP"

### July 22, 2025 - Movie Feature Addition
- Added MovieTrailerTimer component with live countdown to trailer release (1 month from current date)
- Created dedicated Movie page (/movie) with full movie details, plot synopsis, cast info
- Integrated movie timer prominently on main trading page
- Updated header with "Movie Coming Soon!" notification  
- Added movie navigation to sidebar menu
- Enhanced branding with movie marketing elements

## Next Steps and Improvements

1. **Data Integration**:
   - Connect to real crypto price feeds
   - Implement historical data for charts

2. **User Experience**:
   - Complete mobile responsiveness
   - Add more interactive chart features

3. **Performance**:
   - Optimize WebSocket message delivery
   - Implement caching for frequently accessed data

4. **Security**:
   - Enhance authentication mechanisms
   - Add rate limiting and additional validation