import { marketUpdates } from "@/content/marketUpdates";

export function getAllMarketUpdates() {
  return marketUpdates;
}

export function getMarketUpdate(year: string, month: string) {
  return marketUpdates.find((update) => update.year === year && update.month === month);
}
