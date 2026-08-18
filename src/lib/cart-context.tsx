"use client";

import {
  createContext,
  useContext,
  useMemo,
  useState,
  useSyncExternalStore,
  ReactNode,
} from "react";
import type { StoreProduct } from "./product-helpers";

export type CartLine = {
  product: StoreProduct;
  size: string;
  qty: number;
};

type CartContextValue = {
  lines: CartLine[];
  isOpen: boolean;
  openCart: () => void;
  closeCart: () => void;
  addToCart: (product: StoreProduct, size: string) => void;
  removeLine: (productId: string, size: string) => void;
  updateQty: (productId: string, size: string, qty: number) => void;
  clearCart: () => void;
  count: number;
  subtotal: number;
};

const CartContext = createContext<CartContextValue | null>(null);
const STORAGE_KEY = "omaaka-cart";
const EMPTY: CartLine[] = [];

let listeners: Array<() => void> = [];
let cachedRaw = "";
let cachedSnapshot: CartLine[] = EMPTY;

function subscribe(listener: () => void) {
  listeners.push(listener);
  return () => {
    listeners = listeners.filter((l) => l !== listener);
  };
}

function getSnapshot(): CartLine[] {
  if (typeof window === "undefined") return EMPTY;
  const raw = localStorage.getItem(STORAGE_KEY) ?? "";
  if (raw !== cachedRaw) {
    cachedRaw = raw;
    try {
      cachedSnapshot = raw ? JSON.parse(raw) : EMPTY;
    } catch {
      cachedSnapshot = EMPTY;
    }
  }
  return cachedSnapshot;
}

function getServerSnapshot(): CartLine[] {
  return EMPTY;
}

function writeStorage(lines: CartLine[]) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(lines));
  for (const listener of listeners) listener();
}

export function CartProvider({ children }: { children: ReactNode }) {
  const lines = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  const [isOpen, setIsOpen] = useState(false);

  const addToCart = (product: StoreProduct, size: string) => {
    const current = getSnapshot();
    const existing = current.find((l) => l.product.id === product.id && l.size === size);
    const next = existing
      ? current.map((l) =>
          l.product.id === product.id && l.size === size ? { ...l, qty: l.qty + 1 } : l
        )
      : [...current, { product, size, qty: 1 }];
    writeStorage(next);
    setIsOpen(true);
  };

  const removeLine = (productId: string, size: string) => {
    writeStorage(getSnapshot().filter((l) => !(l.product.id === productId && l.size === size)));
  };

  const updateQty = (productId: string, size: string, qty: number) => {
    if (qty < 1) return removeLine(productId, size);
    writeStorage(
      getSnapshot().map((l) =>
        l.product.id === productId && l.size === size ? { ...l, qty } : l
      )
    );
  };

  const clearCart = () => writeStorage(EMPTY);

  const count = useMemo(() => lines.reduce((sum, l) => sum + l.qty, 0), [lines]);
  const subtotal = useMemo(
    () => lines.reduce((sum, l) => sum + l.qty * l.product.price, 0),
    [lines]
  );

  return (
    <CartContext.Provider
      value={{
        lines,
        isOpen,
        openCart: () => setIsOpen(true),
        closeCart: () => setIsOpen(false),
        addToCart,
        removeLine,
        updateQty,
        clearCart,
        count,
        subtotal,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used within CartProvider");
  return ctx;
}
