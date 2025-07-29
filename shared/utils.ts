// Referral system utilities for Cowguana platform

export function generateReferralCode(wallet: string): string {
  return 'cowg-' + wallet.slice(-6);
}

export const validateReferralCode = (code: string): boolean => {
  return /^cowg-[a-f0-9]{6}$/i.test(code);
};

export const extractWalletSuffixFromReferral = (code: string): string | null => {
  const match = code.match(/^cowg-([a-f0-9]{6})$/i);
  return match ? match[1].toLowerCase() : null;
};

export const formatReferralDisplay = (code: string): string => {
  return code.toUpperCase();
};

// Price formatting utility for crypto prices
export const formatPrice = (price: number): string => {
  if (price >= 10000) {
    // For prices above $10,000 (like BTC), no decimals
    return `$${price.toFixed(0).replace(/\B(?=(\d{3})+(?!\d))/g, ",")}`;
  } else if (price >= 1000) {
    // For prices $1,000-$9,999 (like ETH), 2 decimals
    return `$${price.toFixed(2).replace(/\B(?=(\d{3})+(?!\d))/g, ",")}`;
  } else if (price >= 1) {
    // For prices $1-$999, 2 decimals
    return `$${price.toFixed(2)}`;
  } else if (price >= 0.01) {
    // For prices $0.01-$0.99, 3 decimals
    return `$${price.toFixed(3)}`;
  } else {
    // For very small prices, 4 decimals
    return `$${price.toFixed(4)}`;
  }
};