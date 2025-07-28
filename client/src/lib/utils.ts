import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";
import { formatDistanceToNow } from "date-fns";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatTokenAddress(address: string): string {
  if (!address) return "";
  if (address.length <= 12) return address;
  return `${address.slice(0, 6)}...${address.slice(-4)}`;
}

export function formatPrice(price: number): string {
  // Format prices based on their value range for better accuracy
  if (price >= 10000) {
    return price.toFixed(0); // BTC: $117,799
  } else if (price >= 100) {
    return price.toFixed(2); // ETH: $3,808.68, SOL: $186.80
  } else if (price >= 10) {
    return price.toFixed(2); // Mid-range coins
  } else if (price >= 1) {
    return price.toFixed(3); // XRP: $3.170, ADA: $0.800
  } else {
    return price.toFixed(4); // Small coins like DOGE: $0.2300
  }
}

export function formatPriceChange(change: number): string {
  return `${change >= 0 ? "+" : ""}${change.toFixed(2)}%`;
}

export function formatVolume(volume: number): string {
  if (volume >= 1000000) {
    return `$${(volume / 1000000).toFixed(1)}M`;
  } else if (volume >= 1000) {
    return `$${(volume / 1000).toFixed(1)}K`;
  } else {
    return `$${volume.toFixed(0)}`;
  }
}

export function formatTimestamp(timestamp: Date | string): string {
  if (!timestamp) return "";
  
  const date = typeof timestamp === 'string' ? new Date(timestamp) : timestamp;
  
  // If less than a minute ago, show "Just now"
  const secondsAgo = Math.floor((Date.now() - date.getTime()) / 1000);
  if (secondsAgo < 60) {
    return "Just now";
  }
  
  // Otherwise use format-distance-to-now
  return formatDistanceToNow(date, { addSuffix: true });
}

export function formatTime(timestamp: Date | string): string {
  if (!timestamp) return "";
  
  const date = typeof timestamp === 'string' ? new Date(timestamp) : timestamp;
  return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
}

export function calculatePnl(type: string, entryPrice: number, currentPrice: number, size: number): number {
  if (type === "LONG") {
    return size * (currentPrice - entryPrice);
  } else {
    return size * (entryPrice - currentPrice);
  }
}

export function calculatePnlPercentage(type: string, entryPrice: number, currentPrice: number): number {
  if (type === "LONG") {
    return ((currentPrice - entryPrice) / entryPrice) * 100;
  } else {
    return ((entryPrice - currentPrice) / entryPrice) * 100;
  }
}

export function getWebSocketUrl(): string {
  const protocol = window.location.protocol === "https:" ? "wss:" : "ws:";
  return `${protocol}//${window.location.host}/ws`;
}
