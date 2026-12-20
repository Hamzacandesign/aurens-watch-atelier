import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import type { ReactNode } from "react";
import { z } from "zod";

import { products } from "@/data/products";
import {
  addLine,
  cartCount,
  cartSubtotal,
  removeLine,
  resolveLines,
  setLineQuantity,
  toggleWishlist as toggleWishlistPure,
  type CartLine,
  type ResolvedLine,
} from "@/lib/shop";

const STORAGE_KEY = "auren:shop:v1";

const storedSchema = z.object({
  cart: z.array(
    z.object({ productId: z.string(), variantId: z.string(), quantity: z.number().int().min(1) }),
  ),
  wishlist: z.array(z.string()),
});

interface ShopContextValue {
  /** False until the saved bag and wishlist have been read from this browser. */
  ready: boolean;
  lines: ResolvedLine[];
  count: number;
  subtotal: number;
  wishlist: string[];
  bagOpen: boolean;
  setBagOpen: (open: boolean) => void;
  addToBag: (productId: string, variantId: string, quantity: number) => void;
  setQuantity: (key: string, quantity: number) => void;
  removeFromBag: (key: string) => void;
  clearBag: () => void;
  toggleWishlist: (productId: string) => void;
  isWishlisted: (productId: string) => boolean;
}

const ShopContext = createContext<ShopContextValue | null>(null);

export function ShopProvider({ children }: { children: ReactNode }) {
  const [cart, setCart] = useState<CartLine[]>([]);
  const [wishlist, setWishlist] = useState<string[]>([]);
  const [ready, setReady] = useState(false);
  const [bagOpen, setBagOpen] = useState(false);

  // Read saved state after hydration so server and client markup match.
  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = storedSchema.safeParse(JSON.parse(raw));
        if (parsed.success) {
          setCart(parsed.data.cart);
          setWishlist(parsed.data.wishlist);
        }
      }
    } catch {
      // Storage unavailable or corrupt: start with an empty bag.
    }
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify({ cart, wishlist }));
    } catch {
      // Ignore write failures (private mode, quota).
    }
  }, [cart, wishlist, ready]);

  const addToBag = useCallback((productId: string, variantId: string, quantity: number) => {
    setCart((c) => addLine(c, { productId, variantId, quantity }));
    setBagOpen(true);
  }, []);
  const setQuantity = useCallback((key: string, quantity: number) => {
    setCart((c) => setLineQuantity(c, key, quantity));
  }, []);
  const removeFromBag = useCallback((key: string) => {
    setCart((c) => removeLine(c, key));
  }, []);
  const clearBag = useCallback(() => setCart([]), []);
  const toggleWishlist = useCallback((productId: string) => {
    setWishlist((w) => toggleWishlistPure(w, productId));
  }, []);

  const value = useMemo<ShopContextValue>(() => {
    const lines = resolveLines(cart, products);
    return {
      ready,
      lines,
      count: cartCount(cart),
      subtotal: cartSubtotal(lines),
      wishlist,
      bagOpen,
      setBagOpen,
      addToBag,
      setQuantity,
      removeFromBag,
      clearBag,
      toggleWishlist,
      isWishlisted: (id: string) => wishlist.includes(id),
    };
  }, [
    cart,
    wishlist,
    ready,
    bagOpen,
    addToBag,
    setQuantity,
    removeFromBag,
    clearBag,
    toggleWishlist,
  ]);

  return <ShopContext.Provider value={value}>{children}</ShopContext.Provider>;
}

export function useShop(): ShopContextValue {
  const ctx = useContext(ShopContext);
  if (!ctx) throw new Error("useShop must be used inside <ShopProvider>");
  return ctx;
}
