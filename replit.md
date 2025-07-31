# Cowguana Trading Platform

## Overview
Cowguana is a fee-free crypto trading platform with a western theme, enabling users to trade cryptocurrencies with features like shorting, leverage trading, and real-time chat. The platform also includes a countdown to an upcoming movie trailer release. It's built as a full-stack JavaScript/TypeScript application with a React frontend and an Express backend, utilizing Drizzle ORM for database operations.

## User Preferences
Preferred communication style: Simple, everyday language.

## System Architecture
The application features a modern web architecture with clear separation of concerns:

**Frontend**:
- React application using Vite for building.
- Shadcn UI and Tailwind CSS for styling.
- React Query for data fetching and state management.
- Context API for global state (wallet, trading, chat).
- WebSocket for real-time updates and chat.
- UI/UX decisions include a rugged, masculine western theme with bold typography, an aggressive color palette (deep reds, burnt amber, charcoal blacks), and warrior terminology. Professional TradingView charts are integrated with a dark theme.

**Backend**:
- Node.js with Express providing RESTful APIs for user authentication and trading.
- WebSocket server for real-time price updates, chat broadcasting, and trading notifications.
- Drizzle ORM for PostgreSQL database interactions.
- Schema validation with Zod.

**Database**:
- PostgreSQL, managed via Drizzle ORM.
- Tables for users, tokens, positions, and market activities, including referral tracking.
- Session management is handled with connect-pg-simple.

**Communication**:
- REST API for standard operations.
- WebSockets for real-time data and chat.

**Key Features & Implementations**:
- **Authentication**: Wallet-based authentication using Phantom, MetaMask, and XUMM addresses. Sessions are stored in PostgreSQL.
- **Trading Engine**: Supports both spot and derivatives trading with leverage up to 200x, cross/isolated margin modes, and real-time PnL tracking. Includes professional trading terminals with order books and advanced order types.
- **Real-Time Data**: Integrates real-time cryptocurrency prices from CoinGecko API, updated every 10 seconds via WebSocket.
- **Chat System**: Western-themed "Saloon Chat" with real-time features like typing indicators, online user count, message persistence, and admin moderation.
- **Referral System**: A complete referral system integrated with wallet authentication, database tracking, and URL-based detection.
- **Gaming Integration**: A fully functional chess game is integrated, along with a demo trading platform for practice.
- **AI Integration**: Features AI-powered trading insights, market intelligence, and news analysis with sentiment tracking.
- **DEX Integration**: Professional DEX swap functionality powered by Jupiter Protocol for Solana tokens.
- **Security**: Focuses on non-custodial, open-source, and privacy-focused practices, with detailed security information provided.

## External Dependencies
- **React** and **React DOM**
- **React Query**
- **Shadcn UI** and **Radix UI**
- **Tailwind CSS**
- **Recharts**
- **Express**
- **Drizzle ORM**
- **Zod**
- **Websocket** (for both frontend and backend)
- **Neon Database** (serverless driver for PostgreSQL)
- **CoinGecko API** (for real-time crypto prices)
- **Jupiter Protocol** (for DEX swaps)
- **Phantom Wallet**, **MetaMask**, **XUMM** (for wallet authentication and integration)
- **TradingView** (for charting integration)
```