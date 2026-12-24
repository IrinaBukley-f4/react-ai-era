import type { CartItem, Product } from './types';

const PREFIX = 'shop:';

// localStorage
export const saveToStorage = <T>(key: string, value: T): void => {
  try {
    localStorage.setItem(PREFIX + key, JSON.stringify(value));
  } catch {}
};

export const loadFromStorage = <T>(key: string): T | null => {
  try {
    const raw = localStorage.getItem(PREFIX + key);
    return raw ? (JSON.parse(raw) as T) : null;
  } catch {
    return null;
  }
};

// catalog
export const catalogToJSON = (map: Map<number, Product>): Product[] => {
  return Array.from(map.values());
};

export const catalogFromJSON = (list: Product[] | null): Map<number, Product> => {
  const map = new Map<number, Product>();
  list?.forEach((prod) => map.set(prod.id, prod));
  return map;
};

// cart

export const cartToJSON = (map: Map<number, CartItem>): CartItem[] => {
  return Array.from(map.values());
};

export const cartFromJSON = (list: CartItem[] | null): Map<number, CartItem> => {
  const map = new Map<number, CartItem>();
  list?.forEach((item) => map.set(item.id, item));
  return map;
};

// favourites

export const favouritesToJSON = (set: Set<number>): number[] => {
  return Array.from(set);
};

export const favoritesFromJSON = (list: number[] | null): Set<number> => {
  return new Set(list ?? []);
};
