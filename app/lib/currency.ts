export type Currency = "USD" | "UYU";

export const DEFAULT_CURRENCY: Currency = "USD";

// Demo FX rate. Update when you have a real source.
export const USD_TO_UYU = 40;

export function convertFromUSD(amountUSD: number, currency: Currency): number {
  if (!Number.isFinite(amountUSD)) return 0;
  return currency === "USD" ? amountUSD : amountUSD * USD_TO_UYU;
}

export function convertToUSD(amount: number, currency: Currency): number {
  if (!Number.isFinite(amount)) return 0;
  return currency === "USD" ? amount : amount / USD_TO_UYU;
}

export function formatMoney(amountUSD: number, currency: Currency): string {
  const amount = convertFromUSD(amountUSD, currency);
  return new Intl.NumberFormat("es-UY", {
    style: "currency",
    currency,
    maximumFractionDigits: 0,
  }).format(amount);
}

function formatCompactNumber(amount: number): string {
  const abs = Math.abs(amount);

  if (abs >= 1_000_000) {
    const millions = amount / 1_000_000;
    const decimals = abs >= 10_000_000 ? 0 : 1;
    return `${millions.toFixed(decimals)}M`;
  }

  // Keep smaller values fully formatted; compact only when they start to overflow typical UI chips/cards.
  if (abs >= 100_000) {
    const thousands = amount / 1_000;
    return `${thousands.toFixed(0)}k`;
  }

  return new Intl.NumberFormat("es-UY", {
    maximumFractionDigits: 0,
  }).format(amount);
}

export function formatMoneyCompact(amountUSD: number, currency: Currency): string {
  const amount = convertFromUSD(amountUSD, currency);
  const symbol = currency === "USD" ? "US$" : "$";
  return `${symbol}${formatCompactNumber(amount)}`;
}
