import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatPrice(price: number, currency: string): string {
  return `${price} ${currency}`;
}

export function rarityLabel(rarity: number): string {
  if (rarity >= 95) return "Legendary";
  if (rarity >= 85) return "Epic";
  if (rarity >= 70) return "Rare";
  if (rarity >= 50) return "Uncommon";
  return "Common";
}

export function rarityColor(rarity: number): string {
  if (rarity >= 95) return "text-yellow-400";
  if (rarity >= 85) return "text-purple-400";
  if (rarity >= 70) return "text-blue-400";
  if (rarity >= 50) return "text-green-400";
  return "text-gray-400";
}
