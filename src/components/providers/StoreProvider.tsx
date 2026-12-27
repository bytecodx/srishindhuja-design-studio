"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import type { StoreProduct } from "@/data/storefront";

export interface CartItem {
  key: string; // productId__size__color
  productId: string;
  name: string;
  image: string;
  category: string;
  size: string;
  color: string;
  unitPrice: number;
  quantity: number;
}

export interface SavedAddress {
  id: string;
  label: string;
  fullName: string;
  phone: string;
  line1: string;
  city: string;
  state: string;
  postalCode: string;
  country: string;
}

export interface UserProfile {
  id?: string;
  name: string;
  email: string;
  phone: string;
  role?: string;
}

export interface StoreReview {
  id: string;
  initial: string;
  author: string;
  quote: string;
  rating: number;
  createdAt: string;
}

interface PersistedState {
  cart: CartItem[];
  wishlistIds: string[];
}

interface StoreContextValue {
  hydrated: boolean;
  authLoading: boolean;
  cart: CartItem[];
  cartCount: number;
  cartSubtotal: number;
  wishlistIds: string[];
  profile: UserProfile | null;
  addresses: SavedAddress[];
  reviews: StoreReview[];
  addToCart: (
    product: StoreProduct,
    options: { size: string; color: string; unitPrice: number; quantity?: number }
  ) => void;
  updateCartQuantity: (key: string, quantity: number) => void;
  removeFromCart: (key: string) => void;
  clearCart: () => void;
  toggleWishlist: (productId: string) => void;
  isWishlisted: (productId: string) => boolean;
  refreshAuth: () => Promise<void>;
  logout: () => Promise<void>;
  addAddress: (address: Omit<SavedAddress, "id">) => Promise<boolean>;
  removeAddress: (id: string) => Promise<void>;
  addReview: (input: { quote: string; rating: number }) => Promise<{ ok: boolean; error?: string }>;
}

const STORAGE_KEY = "sds_store_v1";

export const INITIAL_REVIEWS: StoreReview[] = [
  {
    id: "rev-ananya",
    initial: "A",
    author: "Ananya R.",
    quote:
      "The outfits are so soft to get and the designs are absolutely beautiful.",
    rating: 5,
    createdAt: "Verified Family",
  },
  {
    id: "rev-priya",
    initial: "P",
    author: "Priya S.",
    quote:
      "Love the outfits for my kids! Comfortable, elegant and truly value for money.",
    rating: 5,
    createdAt: "Verified Family",
  },
  {
    id: "rev-swati",
    initial: "S",
    author: "Swati M.",
    quote: "So gentle on my baby's skin. Highly recommended.",
    rating: 5,
    createdAt: "Verified Family",
  },
];

const EMPTY_STATE: PersistedState = {
  cart: [],
  wishlistIds: [],
};

let cachedRaw: string | null = null;
let cachedState: PersistedState = EMPTY_STATE;
const listeners = new Set<() => void>();

function getSnapshot(): PersistedState {
  if (typeof window === "undefined") return EMPTY_STATE;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (raw === cachedRaw) return cachedState;
    cachedRaw = raw;
    if (!raw) {
      cachedState = EMPTY_STATE;
      return cachedState;
    }
    const parsed = JSON.parse(raw);
    cachedState = {
      cart: Array.isArray(parsed.cart) ? parsed.cart : [],
      wishlistIds: Array.isArray(parsed.wishlistIds) ? parsed.wishlistIds : [],
    };
    return cachedState;
  } catch {
    return EMPTY_STATE;
  }
}

function getServerSnapshot(): PersistedState {
  return EMPTY_STATE;
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  const onStorage = (e: StorageEvent) => {
    if (e.key === STORAGE_KEY) listener();
  };
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", onStorage);
  };
}

function writeState(updater: (prev: PersistedState) => PersistedState) {
  const next = updater(getSnapshot());
  const raw = JSON.stringify(next);
  cachedRaw = raw;
  cachedState = next;
  try {
    window.localStorage.setItem(STORAGE_KEY, raw);
  } catch {
    // ignore storage quota errors
  }
  listeners.forEach((l) => l());
}

const subscribeHydrated = () => () => {};

const StoreContext = createContext<StoreContextValue | null>(null);

export function StoreProvider({ children }: { children: ReactNode }) {
  const state = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  const hydrated = useSyncExternalStore(
    subscribeHydrated,
    () => true,
    () => false
  );

  const [authLoading, setAuthLoading] = useState(true);
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [addresses, setAddresses] = useState<SavedAddress[]>([]);
  const [dbWishlistIds, setDbWishlistIds] = useState<string[] | null>(null);
  const [reviews, setReviews] = useState<StoreReview[]>(INITIAL_REVIEWS);

  const refreshAuth = useCallback(async () => {
    try {
      const res = await fetch("/api/auth/me", { cache: "no-store" });
      if (!res.ok) return;
      const data = await res.json();
      setProfile(data.user ?? null);
      setAddresses(Array.isArray(data.addresses) ? data.addresses : []);
      setDbWishlistIds(
        data.user && Array.isArray(data.wishlistIds) ? data.wishlistIds : null
      );
    } catch {
      // ignore network error
    } finally {
      setAuthLoading(false);
    }
  }, []);

  useEffect(() => {
    let active = true;
    fetch("/api/auth/me", { cache: "no-store" })
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (!active || !data) return;
        setProfile(data.user ?? null);
        setAddresses(Array.isArray(data.addresses) ? data.addresses : []);
        setDbWishlistIds(
          data.user && Array.isArray(data.wishlistIds) ? data.wishlistIds : null
        );
      })
      .catch(() => {})
      .finally(() => {
        if (active) setAuthLoading(false);
      });

    fetch("/api/reviews", { cache: "no-store" })
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (
          active &&
          data &&
          Array.isArray(data.reviews) &&
          data.reviews.length > 0
        ) {
          setReviews(data.reviews);
        }
      })
      .catch(() => {});

    // Prune stale cart items whose productId is no longer active in the catalog
    if (getSnapshot().cart.length > 0) {
      fetch("/api/products")
        .then((res) => (res.ok ? res.json() : null))
        .then((data) => {
          if (
            !active ||
            !data ||
            !Array.isArray(data.products) ||
            data.products.length === 0
          ) {
            return;
          }
          const activeIds = new Set(
            (data.products as StoreProduct[]).map((p) => p.id)
          );
          writeState((prev) => {
            const filtered = prev.cart.filter((item) =>
              activeIds.has(item.productId)
            );
            if (filtered.length === prev.cart.length) return prev;
            return { ...prev, cart: filtered };
          });
        })
        .catch(() => {});
    }

    return () => {
      active = false;
    };
  }, []);

  const logout = useCallback(async () => {
    await fetch("/api/auth/logout", { method: "POST" });
    setProfile(null);
    setAddresses([]);
    setDbWishlistIds(null);
  }, []);

  const addToCart = useCallback(
    (
      product: StoreProduct,
      {
        size,
        color,
        unitPrice,
        quantity = 1,
      }: { size: string; color: string; unitPrice: number; quantity?: number }
    ) => {
      const key = `${product.id}__${size}__${color}`;
      const matchedColorImg = product.colors.find((c) => c.name === color)?.image;
      const image = matchedColorImg || product.images[0] || "";

      writeState((prev) => {
        const existing = prev.cart.find((item) => item.key === key);
        const nextCart = existing
          ? prev.cart.map((item) =>
              item.key === key
                ? { ...item, quantity: item.quantity + quantity }
                : item
            )
          : [
              ...prev.cart,
              {
                key,
                productId: product.id,
                name: product.name,
                image,
                category: product.category,
                size,
                color,
                unitPrice,
                quantity,
              },
            ];
        return { ...prev, cart: nextCart };
      });
    },
    []
  );

  const updateCartQuantity = useCallback((key: string, quantity: number) => {
    writeState((prev) => ({
      ...prev,
      cart:
        quantity <= 0
          ? prev.cart.filter((item) => item.key !== key)
          : prev.cart.map((item) =>
              item.key === key ? { ...item, quantity } : item
            ),
    }));
  }, []);

  const removeFromCart = useCallback((key: string) => {
    writeState((prev) => ({
      ...prev,
      cart: prev.cart.filter((item) => item.key !== key),
    }));
  }, []);

  const clearCart = useCallback(() => {
    writeState((prev) => ({ ...prev, cart: [] }));
  }, []);

  const activeWishlistIds = dbWishlistIds ?? state.wishlistIds;

  const toggleWishlist = useCallback(
    (productId: string) => {
      if (profile) {
        setDbWishlistIds((prev) => {
          const base = prev ?? [];
          return base.includes(productId)
            ? base.filter((id) => id !== productId)
            : [...base, productId];
        });
        void fetch("/api/account/wishlist", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ productId }),
        });
        return;
      }

      writeState((prev) => ({
        ...prev,
        wishlistIds: prev.wishlistIds.includes(productId)
          ? prev.wishlistIds.filter((id) => id !== productId)
          : [...prev.wishlistIds, productId],
      }));
    },
    [profile]
  );

  const isWishlisted = useCallback(
    (productId: string) => activeWishlistIds.includes(productId),
    [activeWishlistIds]
  );

  const addAddress = useCallback(
    async (addr: Omit<SavedAddress, "id">) => {
      if (!profile) return false;
      const res = await fetch("/api/account/addresses", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(addr),
      });
      if (!res.ok) return false;
      const data = await res.json();
      if (data.address) {
        setAddresses((prev) => [data.address, ...prev]);
      }
      return true;
    },
    [profile]
  );

  const removeAddress = useCallback(async (id: string) => {
    const res = await fetch(`/api/account/addresses?id=${encodeURIComponent(id)}`, {
      method: "DELETE",
    });
    if (res.ok) {
      setAddresses((prev) => prev.filter((a) => a.id !== id));
    }
  }, []);

  const addReview = useCallback(
    async ({ quote, rating }: { quote: string; rating: number }) => {
      const res = await fetch("/api/reviews", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ quote, rating }),
      });
      const data = await res.json();
      if (!res.ok) {
        return { ok: false, error: data.error || "Unable to post review" };
      }
      if (data.review) {
        setReviews((prev) => [data.review, ...prev]);
      }
      return { ok: true };
    },
    []
  );

  const cartCount = useMemo(
    () => state.cart.reduce((sum, item) => sum + item.quantity, 0),
    [state.cart]
  );

  const cartSubtotal = useMemo(
    () =>
      state.cart.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0),
    [state.cart]
  );

  const value = useMemo(
    () => ({
      hydrated,
      authLoading,
      cart: state.cart,
      cartCount,
      cartSubtotal,
      wishlistIds: activeWishlistIds,
      profile,
      addresses,
      reviews,
      addToCart,
      updateCartQuantity,
      removeFromCart,
      clearCart,
      toggleWishlist,
      isWishlisted,
      refreshAuth,
      logout,
      addAddress,
      removeAddress,
      addReview,
    }),
    [
      hydrated,
      authLoading,
      state.cart,
      cartCount,
      cartSubtotal,
      activeWishlistIds,
      profile,
      addresses,
      reviews,
      addToCart,
      updateCartQuantity,
      removeFromCart,
      clearCart,
      toggleWishlist,
      isWishlisted,
      refreshAuth,
      logout,
      addAddress,
      removeAddress,
      addReview,
    ]
  );

  return (
    <StoreContext.Provider value={value}>{children}</StoreContext.Provider>
  );
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) {
    throw new Error("useStore must be used inside StoreProvider");
  }
  return ctx;
}
