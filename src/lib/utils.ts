import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatCurrency(amount: number, currency: string = "USD"): string {
  const formatter = new Intl.NumberFormat("en-US", {
    style: "currency",
    currency,
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  });
  return formatter.format(amount);
}

export function formatNumber(num: number): string {
  if (num >= 1_000_000) {
    return (num / 1_000_000).toFixed(1).replace(/\.0$/, "") + "M";
  }
  if (num >= 1_000) {
    return (num / 1_000).toFixed(1).replace(/\.0$/, "") + "K";
  }
  return num.toString();
}

export function formatCompactCurrency(amount: number): string {
  if (amount >= 1_000_000) {
    return "$" + (amount / 1_000_000).toFixed(1).replace(/\.0$/, "") + "M";
  }
  if (amount >= 1_000) {
    return "$" + (amount / 1_000).toFixed(1).replace(/\.0$/, "") + "K";
  }
  return "$" + amount.toFixed(0);
}

export function getCurrencySymbol(currency: string): string {
  const symbols: Record<string, string> = {
    USD: "$",
    PHP: "₱",
    IDR: "Rp",
    VND: "₫",
    THB: "฿",
    SGD: "S$",
  };
  return symbols[currency] || "$";
}

export function formatLocalCurrency(amount: number, currency: string): string {
  const rates: Record<string, number> = {
    USD: 1,
    PHP: 56.5,
    IDR: 15750,
    VND: 24500,
    THB: 35.5,
    SGD: 1.35,
  };
  const rate = rates[currency] || 1;
  const converted = amount * rate;
  const symbol = getCurrencySymbol(currency);
  return `${symbol}${formatNumber(Math.round(converted))}`;
}
