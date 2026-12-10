"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import type { QuoteItem } from "@/types/catalog";
const storageKey = "lf-quote-v1";
interface Quote {
  items: QuoteItem[];
  ready: boolean;
  update: (slug: string, quantity: number) => void;
  add: (slug: string) => void;
}
const QuoteContext = createContext<Quote | null>(null);

function loadItems(): QuoteItem[] {
  try {
    const parsed: unknown = JSON.parse(
      localStorage.getItem(storageKey) ?? "[]",
    );
    if (!Array.isArray(parsed)) return [];
    const valid = parsed.filter(
      (item): item is QuoteItem =>
        item &&
        typeof item.slug === "string" &&
        Number.isInteger(item.quantity) &&
        item.quantity > 0 &&
        item.quantity <= 999,
    );
    return Array.from(new Map(valid.map((item) => [item.slug, item])).values());
  } catch {
    return [];
  }
}

export function QuoteProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<QuoteItem[]>([]);
  const [ready, setReady] = useState(false);
  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      setItems(loadItems());
      setReady(true);
    });
    return () => cancelAnimationFrame(frame);
  }, []);
  useEffect(() => {
    if (!ready) return;
    try {
      localStorage.setItem(storageKey, JSON.stringify(items));
    } catch {
      /* Storage may be unavailable. */
    }
  }, [items, ready]);
  const change = (slug: string, getQuantity: (value: number) => number) =>
    setItems((current) => {
      const item = current.find((entry) => entry.slug === slug);
      const quantity = Math.min(999, getQuantity(item?.quantity ?? 0));
      if (quantity < 1) return current.filter((entry) => entry.slug !== slug);
      return item
        ? current.map((entry) =>
            entry.slug === slug ? { slug, quantity } : entry,
          )
        : [...current, { slug, quantity }];
    });
  return (
    <QuoteContext.Provider
      value={{
        items,
        ready,
        update: (slug, quantity) => change(slug, () => quantity),
        add: (slug) => change(slug, (quantity) => quantity + 1),
      }}
    >
      {children}
    </QuoteContext.Provider>
  );
}

export function useQuote() {
  const value = useContext(QuoteContext);
  if (!value) throw new Error("QuoteProvider ausente");
  return value;
}
