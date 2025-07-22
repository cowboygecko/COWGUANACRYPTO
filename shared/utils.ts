// Referral system utilities for Cowguana platform

export const generateReferralCode = (wallet: string): string => {
  return 'cowg-' + wallet.slice(-6).toLowerCase(); // Example: cowg-a1b2c3
};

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