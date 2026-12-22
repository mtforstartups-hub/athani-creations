"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  useSyncExternalStore,
} from "react";
import { buildBagItemKey, type EnquiryBagItem } from "@/lib/types/enquiry";

const emptySubscribe = () => () => {};
const getClientSnapshot = () => true;
const getServerSnapshot = () => false;

const STORAGE_KEY = "athani_enquiry_bag_v1";

type AddItemInput = Omit<EnquiryBagItem, "key">;

interface EnquiryBagContextValue {
  items: EnquiryBagItem[];
  totalUnits: number;
  drawerOpen: boolean;
  openDrawer: () => void;
  closeDrawer: () => void;
  addItem: (item: AddItemInput, options?: { openDrawer?: boolean }) => void;
  updateQuantity: (key: string, quantity: number) => void;
  removeItem: (key: string) => void;
  clearBag: () => void;
  quickEnquiryItem: EnquiryBagItem | null;
  openQuickEnquiry: (item: AddItemInput) => void;
  closeQuickEnquiry: () => void;
}

const EnquiryBagContext = createContext<EnquiryBagContextValue | null>(null);

export function EnquiryBagProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [items, setItems] = useState<EnquiryBagItem[]>([]);
  const [hydrated, setHydrated] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [quickEnquiryItem, setQuickEnquiryItem] =
    useState<EnquiryBagItem | null>(null);

  // Hydrate safely after mount to avoid SSR mismatches
  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as unknown;
        if (Array.isArray(parsed)) {
          // eslint-disable-next-line react-hooks/set-state-in-effect
          setItems(parsed as EnquiryBagItem[]);
        }
      }
    } catch {
      // Ignore storage errors
    } finally {
      setHydrated(true);
    }
  }, []);

  // Persist changes to localStorage after hydration
  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      // Ignore quota errors
    }
  }, [items, hydrated]);

  const totalUnits = useMemo(
    () => items.reduce((sum, item) => sum + item.quantity, 0),
    [items]
  );

  const openDrawer = useCallback(() => setDrawerOpen(true), []);
  const closeDrawer = useCallback(() => setDrawerOpen(false), []);

  const addItem = useCallback(
    (input: AddItemInput, options?: { openDrawer?: boolean }) => {
      const key = buildBagItemKey(
        input.slug,
        input.variantLabel,
        input.optionLabel
      );

      setItems((prev) => {
        const existingIndex = prev.findIndex((item) => item.key === key);
        if (existingIndex >= 0) {
          const updated = [...prev];
          const existing = updated[existingIndex];
          updated[existingIndex] = {
            ...existing,
            quantity: existing.quantity + input.quantity,
          };
          return updated;
        }
        return [...prev, { ...input, key }];
      });

      if (options?.openDrawer !== false) {
        setDrawerOpen(true);
      }
    },
    []
  );

  const updateQuantity = useCallback((key: string, quantity: number) => {
    setItems((prev) => {
      if (quantity <= 0) {
        return prev.filter((item) => item.key !== key);
      }
      return prev.map((item) =>
        item.key === key ? { ...item, quantity } : item
      );
    });
  }, []);

  const removeItem = useCallback((key: string) => {
    setItems((prev) => prev.filter((item) => item.key !== key));
  }, []);

  const clearBag = useCallback(() => {
    setItems([]);
  }, []);

  const openQuickEnquiry = useCallback((input: AddItemInput) => {
    const key = buildBagItemKey(
      input.slug,
      input.variantLabel,
      input.optionLabel
    );
    setQuickEnquiryItem({ ...input, key });
  }, []);

  const closeQuickEnquiry = useCallback(() => {
    setQuickEnquiryItem(null);
  }, []);

  const value = useMemo<EnquiryBagContextValue>(
    () => ({
      items,
      totalUnits,
      drawerOpen,
      openDrawer,
      closeDrawer,
      addItem,
      updateQuantity,
      removeItem,
      clearBag,
      quickEnquiryItem,
      openQuickEnquiry,
      closeQuickEnquiry,
    }),
    [
      items,
      totalUnits,
      drawerOpen,
      openDrawer,
      closeDrawer,
      addItem,
      updateQuantity,
      removeItem,
      clearBag,
      quickEnquiryItem,
      openQuickEnquiry,
      closeQuickEnquiry,
    ]
  );

  return (
    <EnquiryBagContext.Provider value={value}>
      {children}
    </EnquiryBagContext.Provider>
  );
}

export function useEnquiryBag(): EnquiryBagContextValue {
  const ctx = useContext(EnquiryBagContext);
  if (!ctx) {
    throw new Error("useEnquiryBag must be used inside EnquiryBagProvider");
  }
  const isClientHydrated = useSyncExternalStore(
    emptySubscribe,
    getClientSnapshot,
    getServerSnapshot
  );

  if (!isClientHydrated) {
    return {
      ...ctx,
      items: [],
      totalUnits: 0,
    };
  }

  return ctx;
}
