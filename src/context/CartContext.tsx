import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { BRAND_CONFIG } from '../config/brand';
import { readStorage, STORAGE_KEYS, writeStorage } from '../services/storage';
import { CartItem, ComboBundle, Product } from '../types';
import { useToast } from './ToastContext';

interface CartContextValue {
  items: CartItem[];
  wishlistIds: string[];
  isDrawerOpen: boolean;
  promoCode: string;
  discountRate: number;
  subtotal: number;
  discountAmount: number;
  shippingEstimate: number;
  total: number;
  itemCount: number;
  hasRxItems: boolean;
  freeShippingRemaining: number;
  freeShippingProgress: number;
  openDrawer: () => void;
  closeDrawer: () => void;
  addProduct: (product: Product, quantity?: number) => void;
  addCombo: (combo: ComboBundle, quantity?: number) => void;
  updateQuantity: (id: string, quantity: number) => void;
  removeItem: (id: string) => void;
  clearCart: () => void;
  applyPromoCode: (code: string) => boolean;
  clearPromoCode: () => void;
  toggleWishlist: (id: string, name?: string) => void;
  isWishlisted: (id: string) => boolean;
}

const CartContext = createContext<CartContextValue | undefined>(undefined);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const { showToast } = useToast();
  const [items, setItems] = useState<CartItem[]>(() => readStorage<CartItem[]>(STORAGE_KEYS.CART, []));
  const [wishlistIds, setWishlistIds] = useState<string[]>(() =>
    readStorage<string[]>(STORAGE_KEYS.WISHLIST, [])
  );
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [promoCode, setPromoCode] = useState('');

  useEffect(() => {
    writeStorage(STORAGE_KEYS.CART, items);
  }, [items]);

  useEffect(() => {
    writeStorage(STORAGE_KEYS.WISHLIST, wishlistIds);
  }, [wishlistIds]);

  const addProduct = useCallback(
    (product: Product, quantity = 1) => {
      setItems((prev) => {
        const existing = prev.find((i) => i.id === product.id);
        if (existing) {
          return prev.map((i) =>
            i.id === product.id ? { ...i, quantity: i.quantity + quantity } : i
          );
        }
        return [
          ...prev,
          {
            id: product.id,
            itemType: 'product',
            name: product.name,
            price: product.price,
            originalPrice: product.originalPrice,
            quantity,
            imageSeed: product.imageSeed,
            imageSrc: product.imageSrc,
            rxRequired: product.rxRequired,
            subtitle: product.brand,
          },
        ];
      });
      showToast(`Added ${product.name} to cart`, 'success');
    },
    [showToast]
  );

  const addCombo = useCallback(
    (combo: ComboBundle, quantity = 1) => {
      setItems((prev) => {
        const existing = prev.find((i) => i.id === combo.id);
        if (existing) {
          return prev.map((i) =>
            i.id === combo.id ? { ...i, quantity: i.quantity + quantity } : i
          );
        }
        return [
          ...prev,
          {
            id: combo.id,
            itemType: 'combo',
            name: combo.name,
            price: combo.price,
            quantity,
            imageSeed: combo.imageSeed,
            imageSrc: combo.imageSrc,
            subtitle: `${combo.petType} Starter Bundle`,
          },
        ];
      });
      showToast(`Added ${combo.name} to cart`, 'success');
    },
    [showToast]
  );

  const updateQuantity = useCallback((id: string, quantity: number) => {
    if (quantity <= 0) {
      setItems((prev) => prev.filter((i) => i.id !== id));
      return;
    }
    setItems((prev) => prev.map((i) => (i.id === id ? { ...i, quantity } : i)));
  }, []);

  const removeItem = useCallback((id: string) => {
    setItems((prev) => prev.filter((i) => i.id !== id));
  }, []);

  const clearCart = useCallback(() => {
    setItems([]);
    setPromoCode('');
  }, []);

  const applyPromoCode = useCallback(
    (rawCode: string) => {
      const normalized = rawCode.trim().toUpperCase();
      if (BRAND_CONFIG.promoCodes[normalized]) {
        setPromoCode(normalized);
        showToast(`Promo ${normalized} applied!`, 'success');
        return true;
      }
      showToast('Code not recognized. Try PAWS10 or HAPPY15.', 'error');
      return false;
    },
    [showToast]
  );

  const clearPromoCode = useCallback(() => {
    setPromoCode('');
  }, []);

  const toggleWishlist = useCallback(
    (id: string, name?: string) => {
      setWishlistIds((prev) => {
        const exists = prev.includes(id);
        if (exists) {
          showToast(name ? `Removed ${name} from wishlist` : 'Removed from wishlist', 'info');
          return prev.filter((w) => w !== id);
        }
        showToast(name ? `Saved ${name} to wishlist` : 'Saved to wishlist', 'success');
        return [...prev, id];
      });
    },
    [showToast]
  );

  const isWishlisted = useCallback((id: string) => wishlistIds.includes(id), [wishlistIds]);

  const metrics = useMemo(() => {
    const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
    const discountRate = promoCode ? BRAND_CONFIG.promoCodes[promoCode] || 0 : 0;
    const discountAmount = Number((subtotal * discountRate).toFixed(2));
    const afterDiscount = Math.max(0, subtotal - discountAmount);
    const shippingEstimate =
      items.length === 0 || afterDiscount >= BRAND_CONFIG.freeShippingThreshold
        ? 0
        : BRAND_CONFIG.flatShippingFee;
    const total = Number((afterDiscount + shippingEstimate).toFixed(2));
    const itemCount = items.reduce((sum, item) => sum + item.quantity, 0);
    const hasRxItems = items.some((item) => item.rxRequired);
    const freeShippingRemaining = Math.max(0, BRAND_CONFIG.freeShippingThreshold - afterDiscount);
    const freeShippingProgress = Math.min(
      100,
      Math.round((afterDiscount / BRAND_CONFIG.freeShippingThreshold) * 100)
    );
    return {
      discountRate,
      subtotal,
      discountAmount,
      shippingEstimate,
      total,
      itemCount,
      hasRxItems,
      freeShippingRemaining,
      freeShippingProgress,
    };
  }, [items, promoCode]);

  return (
    <CartContext.Provider
      value={{
        items,
        wishlistIds,
        isDrawerOpen,
        promoCode,
        ...metrics,
        openDrawer: () => setIsDrawerOpen(true),
        closeDrawer: () => setIsDrawerOpen(false),
        addProduct,
        addCombo,
        updateQuantity,
        removeItem,
        clearCart,
        applyPromoCode,
        clearPromoCode,
        toggleWishlist,
        isWishlisted,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used within CartProvider');
  return ctx;
}
