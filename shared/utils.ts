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