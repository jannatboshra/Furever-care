import React, { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, Minus, PackageCheck, Plus, ShoppingBag, Sparkles } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { EmptyState, PageSkeleton } from '../components/ui/Feedback';
import { PetImage } from '../components/ui/PetImage';
import { useCart } from '../context/CartContext';
import { formatCurrency } from '../lib/format';
import { getComboBySlug } from '../services/catalogService';
import { ComboBundle } from '../types';

export default function ComboDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const { addCombo } = useCart();

  const [combo, setCombo] = useState<ComboBundle | null>(null);
  const [loading, setLoading] = useState(true);
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    let active = true;
    setLoading(true);
    setQuantity(1);
    if (!slug) return;
    getComboBySlug(slug).then((data) => {
      if (active) {
        setCombo(data || null);
        setLoading(false);
      }
    });
    return () => {
      active = false;
    };
  }, [slug]);

  if (loading) return <PageSkeleton />;

  if (!combo) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-16">
        <EmptyState
          title="Combo not found"
          description="Explore our curated starter bundles for dogs, cats, rabbits, birds, fish, hamsters, and tortoises."
          actionLabel="View All Combos"
          onAction={() => window.history.back()}
        />
      </div>
    );
  }

  const separateTotal = combo.whatsIncluded.reduce((s, item) => s + item.separatePrice, 0);
  const savings = Math.max(0, separateTotal - combo.price);
  const savingsPercent = Math.round((savings / separateTotal) * 100);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-14">
      <div>
        <Link
          to="/combos"
          className="inline-flex items-center gap-2 text-sm font-semibold text-[#6B5F59] hover:text-[#6B1F10] transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          All Starter Combos
        </Link>
      </div>

      {/* Hero Split */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        <div className="lg:col-span-6">
          <div className="rounded-[28px] overflow-hidden border border-[#E7DDD3] bg-[#FBF7F2] shadow-[var(--shadow-card)]">
            <PetImage
              seed={combo.imageSeed}
              src={combo.imageSrc}
              alt={combo.name}
              aspectRatio="4/3"
              priority
            />
          </div>
        </div>

        <div className="lg:col-span-6 space-y-6">
          <div className="inline-flex items-center gap-2 rounded-full bg-[#EDE8DE] px-4 py-1.5 text-xs font-bold text-[#6B1F10]">
            <Sparkles className="w-3.5 h-3.5" />
            {combo.petType} Starter Bundle · Save {savingsPercent}%
          </div>

          <h1 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-extrabold text-[#1E1512] leading-tight">
            {combo.name}
          </h1>

          <p className="text-base text-[#6B5F59] leading-relaxed">{combo.description}</p>

          {/* Bundle Pricing vs Separate */}
          <div className="rounded-[22px] bg-[#FBF7F2] border border-[#E7DDD3] p-5 flex flex-wrap items-center justify-between gap-4">
            <div className="tabular-nums">
              <p className="text-xs font-semibold text-[#6B5F59]">Bundle Price</p>
              <div className="flex items-baseline gap-3">
                <span className="text-3xl font-extrabold text-[#1E1512]">
                  {formatCurrency(combo.price)}
                </span>
                <span className="text-sm text-[#6B5F59] line-through">
                  {formatCurrency(separateTotal)} separately
                </span>
              </div>
            </div>
            <div className="rounded-full bg-[#2F7D4F]/12 text-[#2F7D4F] px-4 py-2 text-sm font-bold tabular-nums">
              You Save {formatCurrency(savings)}
            </div>
          </div>

          {/* Quantity Stepper + Add to Cart */}
          <div className="flex flex-wrap items-center gap-4">
            <div className="inline-flex items-center rounded-full bg-[#FBF7F2] border border-[#E7DDD3] p-1">
              <button
                type="button"
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                aria-label="Decrease quantity"
                className="w-10 h-10 rounded-full flex items-center justify-center hover:bg-white transition-colors"
              >
                <Minus className="w-4 h-4" />
              </button>
              <span className="w-10 text-center text-base font-bold tabular-nums text-[#1E1512]">
                {quantity}
              </span>
              <button
                type="button"
                onClick={() => setQuantity((q) => q + 1)}
                aria-label="Increase quantity"
                className="w-10 h-10 rounded-full flex items-center justify-center hover:bg-white transition-colors"
              >
                <Plus className="w-4 h-4" />
              </button>
            </div>

            <Button size="lg" onClick={() => addCombo(combo, quantity)}>
              <ShoppingBag className="w-4 h-4" />
              Add Combo to Cart · {formatCurrency(combo.price * quantity)}
            </Button>
          </div>
        </div>
      </div>

      {/* What's Included Grid */}
      <section className="space-y-6 pt-6 border-t border-[#E7DDD3]">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <PackageCheck className="w-6 h-6 text-[#6B1F10]" />
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#1E1512]">
              What’s Included ({combo.whatsIncluded.length} Items)
            </h2>
          </div>
          <p className="text-sm text-[#6B5F59] tabular-nums">
            Total value when purchased individually: <strong>{formatCurrency(separateTotal)}</strong>
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {combo.whatsIncluded.map((item) => (
            <div
              key={item.id}
              className="rounded-[22px] bg-[#FBF7F2] border border-[#E7DDD3] p-5 flex gap-4 items-start"
            >
              <PetImage
                seed={item.imageSeed}
                alt={item.name}
                aspectRatio="1/1"
                className="w-20 h-20 rounded-[16px] shrink-0"
              />
              <div className="space-y-1.5 min-w-0">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center rounded-full bg-white border border-[#E7DDD3] px-2.5 py-0.5 text-[11px] font-bold text-[#6B1F10]">
                    {item.quantityLabel}
                  </span>
                  <span className="text-xs text-[#6B5F59] tabular-nums">
                    Value {formatCurrency(item.separatePrice)}
                  </span>
                </div>
                <h3 className="text-base font-bold text-[#1E1512]">{item.name}</h3>
                <p className="text-xs text-[#6B5F59] leading-relaxed">{item.description}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
