"use client";

import { createContext, useContext, useEffect, useMemo, useState } from "react";
import type { Product } from "@/lib/products";

export type WishlistItem = {
  slug: string;
  title: string;
  price: number;
  image: string;
  category: string;
  brand: string;
  availability: "in-stock" | "low-stock" | "out-of-stock";
};

type WishlistContextValue = {
  items: WishlistItem[];
  add: (product: Product) => void;
  remove: (slug: string) => void;
  toggle: (product: Product) => void;
  isSaved: (slug: string) => boolean;
  count: number;
  clear: () => void;
};

const STORAGE_KEY = "samcart:wishlist:v1";

const WishlistContext = createContext<WishlistContextValue | undefined>(undefined);

function toItem(product: Product): WishlistItem {
  return {
    slug: product.slug,
    title: product.title,
    price: product.price,
    image: product.image,
    category: product.category,
    brand: product.brand,
    availability: product.availability,
  };
}

export function WishlistProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<WishlistItem[]>([]);
  const [hydrated, setHydrated] = useState(false);

  // Load once on mount
  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as WishlistItem[];
        if (Array.isArray(parsed)) setItems(parsed);
      }
    } catch {
      // ignore
    } finally {
      setHydrated(true);
    }
  }, []);

  // Persist after hydration
  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      // ignore
    }
  }, [items, hydrated]);

  const add = (product: Product) => {
    setItems((current) => {
      if (current.some((item) => item.slug === product.slug)) return current;
      return [toItem(product), ...current];
    });
  };

  const remove = (slug: string) => {
    setItems((current) => current.filter((item) => item.slug !== slug));
  };

  const toggle = (product: Product) => {
    setItems((current) => {
      const exists = current.some((item) => item.slug === product.slug);
      if (exists) return current.filter((item) => item.slug !== product.slug);
      return [toItem(product), ...current];
    });
  };

  const isSaved = (slug: string) => items.some((item) => item.slug === slug);

  const clear = () => setItems([]);

  const count = useMemo(() => items.length, [items]);

  const value: WishlistContextValue = {
    items,
    add,
    remove,
    toggle,
    isSaved,
    count,
    clear,
  };

  return <WishlistContext.Provider value={value}>{children}</WishlistContext.Provider>;
}

export function useWishlist() {
  const ctx = useContext(WishlistContext);
  if (!ctx) throw new Error("useWishlist must be used within WishlistProvider");
  return ctx;
}
