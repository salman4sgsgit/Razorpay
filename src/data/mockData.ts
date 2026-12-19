import type { UserProfile } from '../types';

/**
 * Pure client-side formatting and profile derivation helpers only.
 * All balances, amounts, transactions, and preset amounts live exclusively
 * on the backend in `/server/ledgerConfig.ts` and are served via `/api/ledger`.
 */

export function deriveProfileFromEmail(
  rawInput: string,
  loginMethod: 'password' | 'google' | 'otp' = 'password'
): UserProfile {
  const cleaned = rawInput.trim() || 'lalithaaa1974@gmail.com';
  const isDefaultLalitha = cleaned.toLowerCase().startsWith('lalithaa');

  if (isDefaultLalitha) {
    return {
      email: cleaned,
      name: 'Lalithaa',
      initials: 'LD',
      businessName: 'Lalithaa Digital Store',
      websiteUrl: 'https://lalithaastore.example.com',
      category: 'Website & Ready to use products',
      loginMethod,
    };
  }

  const localPart = cleaned.includes('@') ? cleaned.split('@')[0] : cleaned;
  const words = localPart
    .replace(/[0-9._-]+/g, ' ')
    .trim()
    .split(/\s+/)
    .filter(Boolean);

  const firstWord = words[0] || 'Merchant';
  const displayName = firstWord.charAt(0).toUpperCase() + firstWord.slice(1).toLowerCase();
  const initials =
    words.length >= 2
      ? (words[0][0] + words[1][0]).toUpperCase()
      : displayName.slice(0, 2).toUpperCase();

  return {
    email: cleaned,
    name: displayName,
    initials,
    businessName: `${displayName} Ventures`,
    websiteUrl: `https://${firstWord.toLowerCase()}.example.com`,
    category: 'Website & Ready to use products',
    loginMethod,
  };
}

export function formatINR(amount: number): string {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(amount);
}

export function formatDateTime(iso: string): string {
  const date = new Date(iso);
  return date.toLocaleString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    hour12: true,
  });
}

export function exportRowsToCsv(
  filename: string,
  headers: string[],
  rows: (string | number)[][]
): void {
  const escapeCell = (value: string | number) => {
    const str = String(value);
    if (str.includes(',') || str.includes('"') || str.includes('\n')) {
      return `"${str.replace(/"/g, '""')}"`;
    }
    return str;
  };
  const csv = [
    headers.map(escapeCell).join(','),
    ...rows.map((r) => r.map(escapeCell).join(',')),
  ].join('\n');
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
