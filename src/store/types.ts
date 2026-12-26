export type Product = {
  id: number;
  title: string;
  price: number;
  description: string;
  category: string;
  image: string;
  rating?: Rating;
};

type Rating = {
  count: number;
  rate: number;
};

export type CartItem = {
  id: number;
  qty: number;
};

export type ThemeMode = 'light' | 'dark';
