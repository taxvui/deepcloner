import React, { createContext, useContext, useEffect, useState } from 'react';

export interface BagItem {
  id: string;
  name: string;
  priceText: string;
  priceNum: number;
  qty: number;
}

interface BagContextValue {
  items: BagItem[];
  totalQty: number;
  addItem: (item: Omit<BagItem, 'qty'>) => void;
  removeItem: (id: string) => void;
  lastAddedToast: string | null;
}

const BagContext = createContext<BagContextValue>({
  items: [],
  totalQty: 0,
  addItem: () => {},
  removeItem: () => {},
  lastAddedToast: null,
});

export const BagProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [items, setItems] = useState<BagItem[]>(() => {
    try {
      const raw = window.localStorage.getItem('apple-clone-bag-v1');
      if (raw) return JSON.parse(raw) as BagItem[];
    } catch {
      // Ignore
    }
    return [];
  });
  const [lastAddedToast, setLastAddedToast] = useState<string | null>(null);

  useEffect(() => {
    try {
      window.localStorage.setItem('apple-clone-bag-v1', JSON.stringify(items));
    } catch {
      // Ignore
    }
  }, [items]);

  const addItem = (incoming: Omit<BagItem, 'qty'>) => {
    setItems((prev) => {
      const found = prev.find((p) => p.id === incoming.id);
      if (found) {
        return prev.map((p) => (p.id === incoming.id ? { ...p, qty: p.qty + 1 } : p));
      }
      return [...prev, { ...incoming, qty: 1 }];
    });
    setLastAddedToast(incoming.name);
    window.setTimeout(() => {
      setLastAddedToast((curr) => (curr === incoming.name ? null : curr));
    }, 2400);
  };

  const removeItem = (id: string) => {
    setItems((prev) => prev.filter((p) => p.id !== id));
  };

  const totalQty = items.reduce((acc, it) => acc + it.qty, 0);

  return (
    <BagContext.Provider value={{ items, totalQty, addItem, removeItem, lastAddedToast }}>
      {children}
    </BagContext.Provider>
  );
};

export const useBag = () => useContext(BagContext);
