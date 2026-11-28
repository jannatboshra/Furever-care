import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Minus, Plus, ShoppingBag, Trash2, Truck, X, ShieldAlert } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { BRAND_CONFIG } from '../../config/brand';
import { useCart } from '../../context/CartContext';
import { formatCurrency } from '../../lib/format';
import { Button } from '../ui/Button';
import { PetImage } from '../ui/PetImage';

export function CartDrawer() {
  const {
    items,
    isDrawerOpen,
    closeDrawer,
    subtotal,
    freeShippingRemaining,
    freeShippingProgress,
    updateQuantity,
    removeItem,
    hasRxItems,
  } = useCart();

  useEffect(() => {
    if (!isDrawerOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeDrawer();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isDrawerOpen, closeDrawer]);

  return (
    <AnimatePresence>
      {isDrawerOpen ? (
        <div className="fixed inset-0 z-50 flex justify-end" role="dialog" aria-modal="true" aria-label="Shopping cart">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeDrawer}
            className="fixed inset-0 bg-[#1E1512]/45 backdrop-blur-xs"
          />
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
            className="relative w-full max-w-md bg-white h-full shadow-[var(--shadow-float)] flex flex-col z-10"
          >
            {/* Header */}
            <div className="flex items-center justify-between px-6 py-4 border-b border-[#E7DDD3]">
              <div className="flex items-center gap-2.5">
                <ShoppingBag className="w-5 h-5 text-[#6B1F10]" />
                <h2 className="text-lg font-bold text-[#1E1512]">Your Cart</h2>
              </div>
              <button
                type="button"
                onClick={closeDrawer}
                aria-label="Close cart drawer"
                className="p-2 rounded-full bg-[#EDE8DE]/70 text-[#1E1512] hover:bg-[#EDE8DE] transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Free shipping progress */}
            <div className="px-6 py-3.5 bg-[#FBF7F2] border-b border-[#E7DDD3]">
              <div className="flex items-center gap-2 text-xs font-medium text-[#1E1512] mb-2">
                <Truck className="w-4 h-4 text-[#6B1F10] shrink-0" />
                {freeShippingRemaining === 0 ? (
                  <span>You unlocked complimentary standard shipping!</span>
                ) : (
                  <span>
                    Add <strong className="tabular-nums">{formatCurrency(freeShippingRemaining)}</strong> more for free shipping
                  </span>
                )}
              </div>
              <div className="h-2 rounded-full bg-[#EDE8DE] overflow-hidden">
                <div
                  className="h-full rounded-full bg-[#6B1F10] transition-all duration-300"
                  style={{ width: `${freeShippingProgress}%` }}
                />
              </div>
            </div>

            {/* Items */}
            <div className="flex-1 overflow-y-auto px-6 py-4 space-y-4">
              {items.length === 0 ? (
                <div className="text-center py-16 space-y-4">
                  <div className="w-16 h-16 rounded-full bg-[#EDE8DE] text-[#6B1F10] flex items-center justify-center mx-auto">
                    <ShoppingBag className="w-7 h-7" />
                  </div>
                  <div>
                    <p className="font-bold text-[#1E1512] mb-1">Your cart is empty</p>
                    <p className="text-sm text-[#6B5F59]">
                      Explore toys, pharmacy essentials, or new-parent starter combos.
                    </p>
                  </div>
                  <div className="flex justify-center gap-2.5 pt-2">
                    <Link to="/accessories" onClick={closeDrawer}>
                      <Button size="sm" variant="primary">Shop Accessories</Button>
                    </Link>
                    <Link to="/combos" onClick={closeDrawer}>
                      <Button size="sm" variant="secondary">View Combos</Button>
                    </Link>
                  </div>
                </div>
              ) : (
                items.map((item) => (
                  <div
                    key={item.id}
                    className="flex gap-3.5 p-3 rounded-[18px] bg-[#FBF7F2] border border-[#E7DDD3]"
                  >
                    <PetImage
                      seed={item.imageSeed}
                      src={item.imageSrc}
                      alt={item.name}
                      aspectRatio="1/1"
                      className="w-20 h-20 rounded-[14px] shrink-0"
                    />
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-2">
                        <p className="text-sm font-bold text-[#1E1512] line-clamp-2">{item.name}</p>
                        <button
                          type="button"
                          onClick={() => removeItem(item.id)}
                          aria-label={`Remove ${item.name}`}
                          className="p-1 text-[#6B5F59] hover:text-[#C23B2E] transition-colors shrink-0"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                      {item.rxRequired ? (
                        <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#C23B2E] mt-0.5">
                          <ShieldAlert className="w-3 h-3" /> Rx upload needed at checkout
                        </span>
                      ) : item.subtitle ? (
                        <p className="text-xs text-[#6B5F59] mt-0.5">{item.subtitle}</p>
                      ) : null}
                      <div className="flex items-center justify-between mt-3">
                        <div className="inline-flex items-center rounded-full bg-white border border-[#E7DDD3] px-1 py-0.5">
                          <button
                            type="button"
                            onClick={() => updateQuantity(item.id, item.quantity - 1)}
                            aria-label="Decrease quantity"
                            className="w-7 h-7 rounded-full flex items-center justify-center hover:bg-[#EDE8DE] transition-colors"
                          >
                            <Minus className="w-3.5 h-3.5" />
                          </button>
                          <span className="w-7 text-center text-xs font-bold tabular-nums text-[#1E1512]">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => updateQuantity(item.id, item.quantity + 1)}
                            aria-label="Increase quantity"
                            className="w-7 h-7 rounded-full flex items-center justify-center hover:bg-[#EDE8DE] transition-colors"
                          >
                            <Plus className="w-3.5 h-3.5" />
                          </button>
                        </div>
                        <span className="text-sm font-extrabold tabular-nums text-[#1E1512]">
                          {formatCurrency(item.price * item.quantity)}
                        </span>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* Footer */}
            {items.length > 0 ? (
              <div className="border-t border-[#E7DDD3] p-6 space-y-3 bg-white">
                {hasRxItems ? (
                  <p className="text-xs text-[#C23B2E] font-medium">
                    Prescription verification will be requested during checkout.
                  </p>
                ) : null}
                <div className="flex items-center justify-between text-sm">
                  <span className="text-[#6B5F59]">Subtotal</span>
                  <span className="text-lg font-extrabold tabular-nums text-[#1E1512]">
                    {formatCurrency(subtotal)}
                  </span>
                </div>
                <p className="text-xs text-[#6B5F59]">
                  Free shipping on orders over {formatCurrency(BRAND_CONFIG.freeShippingThreshold)}.
                </p>
                <div className="grid grid-cols-2 gap-3 pt-1">
                  <Link to="/cart" onClick={closeDrawer}>
                    <Button variant="secondary" className="w-full">
                      View Cart
                    </Button>
                  </Link>
                  <Link to="/checkout" onClick={closeDrawer}>
                    <Button variant="primary" className="w-full">
                      Checkout
                    </Button>
                  </Link>
                </div>
              </div>
            ) : null}
          </motion.aside>
        </div>
      ) : null}
    </AnimatePresence>
  );
}
