import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Minus, Plus, ShieldAlert, ShoppingBag, Tag, Trash2, Truck } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { EmptyState } from '../components/ui/Feedback';
import { PetImage } from '../components/ui/PetImage';
import { BRAND_CONFIG } from '../config/brand';
import { useCart } from '../context/CartContext';
import { formatCurrency } from '../lib/format';

export default function CartPage() {
  const {
    items,
    subtotal,
    promoCode,
    discountAmount,
    shippingEstimate,
    total,
    hasRxItems,
    freeShippingRemaining,
    freeShippingProgress,
    updateQuantity,
    removeItem,
    applyPromoCode,
    clearPromoCode,
  } = useCart();

  const [codeInput, setCodeInput] = useState(promoCode);

  if (items.length === 0) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-16">
        <EmptyState
          title="Your Happy Tails cart is empty"
          description="Browse pet accessories, pharmacy formulas, or starter bundles to get started."
          actionLabel="Explore Accessories"
          onAction={() => {
            window.location.href = '/accessories';
          }}
        />
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#6B1F10] mb-1">
            Order Summary
          </p>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-[#1E1512]">Shopping Cart</h1>
        </div>
        <Link to="/accessories" className="text-sm font-semibold text-[#6B1F10] hover:underline">
          Continue Shopping
        </Link>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Cart Items */}
        <div className="lg:col-span-8 space-y-4">
          {/* Free Shipping Bar */}
          <div className="rounded-[22px] bg-[#FBF7F2] border border-[#E7DDD3] p-5">
            <div className="flex items-center gap-2.5 text-sm font-semibold text-[#1E1512] mb-2.5">
              <Truck className="w-4.5 h-4.5 text-[#6B1F10]" />
              {freeShippingRemaining === 0 ? (
                <span>Complimentary standard shipping unlocked!</span>
              ) : (
                <span>
                  Add <strong className="tabular-nums">{formatCurrency(freeShippingRemaining)}</strong> more to unlock free shipping over{' '}
                  {formatCurrency(BRAND_CONFIG.freeShippingThreshold)}
                </span>
              )}
            </div>
            <div className="h-2.5 rounded-full bg-[#EDE8DE] overflow-hidden">
              <div
                className="h-full rounded-full bg-[#6B1F10] transition-all duration-300"
                style={{ width: `${freeShippingProgress}%` }}
              />
            </div>
          </div>

          {hasRxItems ? (
            <div className="rounded-[20px] bg-[#C23B2E]/10 border border-[#C23B2E]/25 px-5 py-3.5 flex items-center gap-3 text-sm text-[#1E1512]">
              <ShieldAlert className="w-5 h-5 text-[#C23B2E] shrink-0" />
              <span>
                Your cart includes prescription items. You will attach a prescription photo or PDF during checkout.
              </span>
            </div>
          ) : null}

          <div className="space-y-3.5">
            {items.map((item) => (
              <div
                key={item.id}
                className="rounded-[22px] bg-white border border-[#E7DDD3] p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center gap-4"
              >
                <PetImage
                  seed={item.imageSeed}
                  src={item.imageSrc}
                  alt={item.name}
                  aspectRatio="1/1"
                  className="w-24 h-24 rounded-[16px] shrink-0"
                />
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <h2 className="text-base font-bold text-[#1E1512]">{item.name}</h2>
                      <p className="text-xs text-[#6B5F59] mt-0.5">{item.subtitle}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => removeItem(item.id)}
                      aria-label={`Remove ${item.name}`}
                      className="p-2 rounded-full text-[#6B5F59] hover:text-[#C23B2E] hover:bg-[#FBF7F2] transition-colors"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                  {item.rxRequired ? (
                    <span className="inline-flex items-center gap-1 mt-1.5 text-xs font-semibold text-[#C23B2E]">
                      <ShieldAlert className="w-3.5 h-3.5" /> Rx required
                    </span>
                  ) : null}

                  <div className="flex items-center justify-between gap-4 mt-4">
                    <div className="inline-flex items-center rounded-full bg-[#FBF7F2] border border-[#E7DDD3] p-0.5">
                      <button
                        type="button"
                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                        aria-label="Decrease quantity"
                        className="w-8 h-8 rounded-full flex items-center justify-center hover:bg-white"
                      >
                        <Minus className="w-3.5 h-3.5" />
                      </button>
                      <span className="w-8 text-center text-sm font-bold tabular-nums text-[#1E1512]">
                        {item.quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        aria-label="Increase quantity"
                        className="w-8 h-8 rounded-full flex items-center justify-center hover:bg-white"
                      >
                        <Plus className="w-3.5 h-3.5" />
                      </button>
                    </div>
                    <span className="text-base font-extrabold tabular-nums text-[#1E1512]">
                      {formatCurrency(item.price * item.quantity)}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Summary Panel */}
        <aside className="lg:col-span-4 rounded-[26px] bg-[#FBF7F2] border border-[#E7DDD3] p-6 space-y-5 sticky top-28">
          <h2 className="text-xl font-extrabold text-[#1E1512]">Summary</h2>

          {/* Promo Code */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              applyPromoCode(codeInput);
            }}
            className="space-y-2"
          >
            <label htmlFor="promo-code" className="text-xs font-bold text-[#1E1512] flex items-center gap-1.5">
              <Tag className="w-3.5 h-3.5 text-[#6B1F10]" />
              Promo Code (try PAWS10 or HAPPY15)
            </label>
            <div className="flex gap-2">
              <input
                id="promo-code"
                type="text"
                value={codeInput}
                onChange={(e) => setCodeInput(e.target.value)}
                placeholder="Enter code"
                className="flex-1 rounded-full bg-white border border-[#E7DDD3] px-4 py-2 text-sm text-[#1E1512]"
              />
              <Button type="submit" variant="secondary" size="sm">
                Apply
              </Button>
            </div>
            {promoCode ? (
              <div className="flex items-center justify-between text-xs text-[#2F7D4F] font-semibold">
                <span>Applied: {promoCode}</span>
                <button type="button" onClick={clearPromoCode} className="underline">
                  Remove
                </button>
              </div>
            ) : null}
          </form>

          <div className="space-y-2.5 pt-4 border-t border-[#E7DDD3] text-sm tabular-nums">
            <div className="flex justify-between">
              <span className="text-[#6B5F59]">Subtotal</span>
              <span className="font-semibold text-[#1E1512]">{formatCurrency(subtotal)}</span>
            </div>
            {discountAmount > 0 ? (
              <div className="flex justify-between text-[#2F7D4F]">
                <span>Promo Discount</span>
                <span className="font-semibold">-{formatCurrency(discountAmount)}</span>
              </div>
            ) : null}
            <div className="flex justify-between">
              <span className="text-[#6B5F59]">Estimated Shipping</span>
              <span className="font-semibold text-[#1E1512]">
                {shippingEstimate === 0 ? 'Free' : formatCurrency(shippingEstimate)}
              </span>
            </div>
            <div className="flex justify-between pt-3 border-t border-[#E7DDD3] text-base font-extrabold text-[#1E1512]">
              <span>Estimated Total</span>
              <span>{formatCurrency(total)}</span>
            </div>
          </div>

          <Link to="/checkout" className="block">
            <Button size="lg" className="w-full">
              <ShoppingBag className="w-4 h-4" />
              Proceed to Checkout
              <ArrowRight className="w-4 h-4" />
            </Button>
          </Link>
        </aside>
      </div>
    </div>
  );
}
