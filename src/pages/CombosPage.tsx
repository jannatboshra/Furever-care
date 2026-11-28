import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, PackageCheck, ShoppingBag } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { PageSkeleton } from '../components/ui/Feedback';
import { PetImage } from '../components/ui/PetImage';
import { useCart } from '../context/CartContext';
import { formatCurrency } from '../lib/format';
import { getCombos } from '../services/catalogService';
import { ComboBundle } from '../types';

export default function CombosPage() {
  const { addCombo } = useCart();
  const [combos, setCombos] = useState<ComboBundle[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    getCombos().then((data) => {
      if (active) {
        setCombos(data);
        setLoading(false);
      }
    });
    return () => {
      active = false;
    };
  }, []);

  if (loading) return <PageSkeleton />;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
      {/* Header */}
      <div className="rounded-[28px] bg-[#EDE8DE] px-6 sm:px-10 py-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        <div className="space-y-2 max-w-2xl">
          <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#6B1F10]">
            Curated Starter Bundles
          </p>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-[#1E1512]">
            Combos for New Pet Parents
          </h1>
          <p className="text-sm sm:text-base text-[#6B5F59]">
            Save up to 20% versus buying essentials separately—vet-checked kits tailored for puppies, kittens, rabbits, birds, fish, hamsters, and tortoises.
          </p>
        </div>
        <Link to="/combos/ultimate-puppy-starter-combo">
          <Button variant="primary" size="lg">
            See Puppy Starter Combo <ArrowRight className="w-4 h-4" />
          </Button>
        </Link>
      </div>

      {/* Combos Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {combos.map((combo) => {
          const separateTotal = combo.whatsIncluded.reduce((s, i) => s + i.separatePrice, 0);
          const savings = Math.max(0, separateTotal - combo.price);
          return (
            <div
              key={combo.id}
              className="rounded-[24px] bg-white border border-[#E7DDD3] p-5 flex flex-col hover:shadow-[var(--shadow-card)] transition-shadow"
            >
              <Link to={`/combos/${combo.slug}`} className="block mb-4">
                <PetImage
                  seed={combo.imageSeed}
                  src={combo.imageSrc}
                  alt={combo.name}
                  aspectRatio="4/3"
                  className="rounded-[18px]"
                />
              </Link>

              <div className="flex items-center justify-between gap-2 text-xs mb-1.5">
                <span className="font-semibold text-[#6B5F59]">{combo.petType}</span>
                <span className="rounded-full bg-[#2F7D4F]/12 text-[#2F7D4F] px-2.5 py-0.5 font-bold tabular-nums">
                  Save {formatCurrency(savings)}
                </span>
              </div>

              <Link
                to={`/combos/${combo.slug}`}
                className="text-xl font-bold text-[#1E1512] hover:text-[#6B1F10] transition-colors mb-2"
              >
                {combo.name}
              </Link>

              <p className="text-sm text-[#6B5F59] leading-relaxed mb-4 flex-1">
                {combo.tagline}
              </p>

              <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1E1512] mb-4">
                <PackageCheck className="w-4 h-4 text-[#6B1F10]" />
                Includes {combo.whatsIncluded.length} curated items
              </div>

              <div className="pt-4 border-t border-[#E7DDD3] flex items-center justify-between gap-3">
                <div className="tabular-nums">
                  <span className="text-xl font-extrabold text-[#1E1512]">
                    {formatCurrency(combo.price)}
                  </span>
                  <span className="text-xs text-[#6B5F59] line-through ml-2">
                    {formatCurrency(separateTotal)}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <Link
                    to={`/combos/${combo.slug}`}
                    className="px-3.5 py-2 rounded-full text-xs font-semibold bg-[#FBF7F2] border border-[#E7DDD3] text-[#1E1512] hover:bg-[#EDE8DE]"
                  >
                    Inspect
                  </Link>
                  <Button size="sm" onClick={() => addCombo(combo, 1)}>
                    <ShoppingBag className="w-3.5 h-3.5" />
                    Add
                  </Button>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
