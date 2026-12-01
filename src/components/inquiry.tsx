"use client";

import { createContext, useContext, useEffect, useMemo, useState } from "react";

export type InquiryLine = {
  slug: string;
  sizeId: string;
  qty: number;
};

type InquiryContextValue = {
  lines: InquiryLine[];
  ready: boolean;
  count: number;
  add: (line: InquiryLine) => void;
  setQty: (slug: string, sizeId: string, qty: number) => void;
  remove: (slug: string, sizeId: string) => void;
  clear: () => void;
};

const InquiryContext = createContext<InquiryContextValue | null>(null);
const STORAGE_KEY = "baradaran-inquiry";

export function InquiryProvider({ children }: { children: React.ReactNode }) {
  const [lines, setLines] = useState<InquiryLine[]>([]);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as InquiryLine[];
        if (Array.isArray(parsed)) setLines(parsed);
      }
    } catch {
      setLines([]);
    }
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return;
    localStorage.setItem(STORAGE_KEY, JSON.stringify(lines));
  }, [lines, ready]);

  const value = useMemo<InquiryContextValue>(() => {
    return {
      lines,
      ready,
      count: lines.reduce((sum, line) => sum + line.qty, 0),
      add: (line) => {
        setLines((current) => {
          const index = current.findIndex(
            (item) => item.slug === line.slug && item.sizeId === line.sizeId,
          );
          if (index === -1) return [...current, { ...line, qty: Math.min(8, line.qty) }];
          const next = [...current];
          next[index] = {
            ...next[index],
            qty: Math.min(8, next[index].qty + line.qty),
          };
          return next;
        });
      },
      setQty: (slug, sizeId, qty) => {
        setLines((current) =>
          current.map((item) =>
            item.slug === slug && item.sizeId === sizeId
              ? { ...item, qty: Math.min(8, Math.max(1, qty)) }
              : item,
          ),
        );
      },
      remove: (slug, sizeId) => {
        setLines((current) =>
          current.filter((item) => !(item.slug === slug && item.sizeId === sizeId)),
        );
      },
      clear: () => setLines([]),
    };
  }, [lines, ready]);

  return <InquiryContext.Provider value={value}>{children}</InquiryContext.Provider>;
}

export function useInquiry() {
  const value = useContext(InquiryContext);
  if (!value) throw new Error("InquiryProvider is missing");
  return value;
}
