import { atom, useAtom } from "jotai";

export interface CartItem {
  id: string;
  name: string;
  price: number;
  quantity: number;
  image?: string;
  category: string;
}

export const cartAtom = atom<CartItem[]>([]);
