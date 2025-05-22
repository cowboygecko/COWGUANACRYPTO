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
  return price.toFixed(4);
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
