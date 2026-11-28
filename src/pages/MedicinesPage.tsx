import React, { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  ChevronDown,
  Filter,
  Search,
  Stethoscope,
  X,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { ProductCard, QuickViewModal } from '../components/store/ProductCard';
import { Button } from '../components/ui/Button';
import { EmptyState, ProductCardSkeleton } from '../components/ui/Feedback';
import { usePetPreference } from '../context/PetPreferenceContext';
import { ALL_PET_TYPES } from '../data/accessories';
import { MEDICINE_BRANDS, MEDICINE_CATEGORY_TREE } from '../data/medicines';
import { getMedicines } from '../services/catalogService';
import { PetType, Product } from '../types';

type SortOption = 'popular' | 'newest' | 'price-asc' | 'price-desc';
const MIN_PRICE = 10;
const MAX_PRICE = 80;

export default function MedicinesPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const { preferredPet } = usePetPreference();

  const [medicines, setMedicines] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);
  const [expandedCat, setExpandedCat] = useState<string>('Prescription');

  // Read filters from URL query params
  const selectedCategory = searchParams.get('category') || '';
  const selectedSubcategory = searchParams.get('sub') || '';
  const selectedBrands = useMemo(
    () => (searchParams.get('brands') ? searchParams.get('brands')!.split(',') : []),
    [searchParams]
  );
  const selectedPets = useMemo(() => {
    const raw = searchParams.get('pets');
    if (raw) return raw.split(',') as PetType[];
    return preferredPet ? [preferredPet] : [];
  }, [searchParams, preferredPet]);

  const minPrice = Number(searchParams.get('min') || MIN_PRICE);
  const maxPrice = Number(searchParams.get('max') || MAX_PRICE);
  const searchQuery = searchParams.get('q') || '';
  const sortBy = (searchParams.get('sort') as SortOption) || 'popular';

  useEffect(() => {
    let active = true;
    getMedicines().then((data) => {
      if (active) {
        setMedicines(data);
        setLoading(false);
      }
    });
    return () => {
      active = false;
    };
  }, []);

  const updateParam = (key: string, value: string | null) => {
    const next = new URLSearchParams(searchParams);
    if (!value) next.delete(key);
    else next.set(key, value);
    setSearchParams(next, { replace: true });
  };

  const toggleArrayParam = (key: string, value: string, current: string[]) => {
    const exists = current.includes(value);
    const updated = exists ? current.filter((v) => v !== value) : [...current, value];
    updateParam(key, updated.length > 0 ? updated.join(',') : null);
  };

  const clearAllFilters = () => {
    setSearchParams({}, { replace: true });
  };

  const filtered = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = medicines.filter((m) => {
      if (selectedCategory && m.category !== selectedCategory) return false;
      if (selectedSubcategory && m.subcategory !== selectedSubcategory) return false;
      if (selectedBrands.length > 0 && !selectedBrands.includes(m.brand)) return false;
      if (selectedPets.length > 0 && !m.petTypes.some((p) => selectedPets.includes(p))) return false;
      if (m.price < minPrice || m.price > maxPrice) return false;
      if (
        q &&
        !m.name.toLowerCase().includes(q) &&
        !m.brand.toLowerCase().includes(q) &&
        !m.description.toLowerCase().includes(q)
      ) {
        return false;
      }
      return true;
    });

    return [...list].sort((a, b) => {
      if (sortBy === 'price-asc') return a.price - b.price;
      if (sortBy === 'price-desc') return b.price - a.price;
      if (sortBy === 'newest') return b.createdAt.localeCompare(a.createdAt);
      return b.reviewCount - a.reviewCount;
    });
  }, [
    medicines,
    selectedCategory,
    selectedSubcategory,
    selectedBrands,
    selectedPets,
    minPrice,
    maxPrice,
    searchQuery,
    sortBy,
  ]);

  const activeChips: { label: string; onRemove: () => void }[] = [];
  if (selectedCategory) {
    activeChips.push({
      label: `Category: ${selectedCategory}`,
      onRemove: () => {
        const next = new URLSearchParams(searchParams);
        next.delete('category');
        next.delete('sub');
        setSearchParams(next, { replace: true });
      },
    });
  }
  if (selectedSubcategory) {
    activeChips.push({
      label: selectedSubcategory,
      onRemove: () => updateParam('sub', null),
    });
  }
  selectedBrands.forEach((b) =>
    activeChips.push({
      label: b,
      onRemove: () => toggleArrayParam('brands', b, selectedBrands),
    })
  );
  selectedPets.forEach((p) =>
    activeChips.push({
      label: p,
      onRemove: () => toggleArrayParam('pets', p, selectedPets),
    })
  );
  if (minPrice > MIN_PRICE || maxPrice < MAX_PRICE) {
    activeChips.push({
      label: `$${minPrice} – $${maxPrice}`,
      onRemove: () => {
        const next = new URLSearchParams(searchParams);
        next.delete('min');
        next.delete('max');
        setSearchParams(next, { replace: true });
      },
    });
  }

  const FilterPanel = (
    <div className="space-y-6">
      {/* Categories & Subcategories */}
      <div className="space-y-2">
        <h3 className="text-sm font-bold text-[#1E1512]">Categories</h3>
        <div className="space-y-1">
          {MEDICINE_CATEGORY_TREE.map((node) => {
            const isExpanded = expandedCat === node.category;
            const isActiveCat = selectedCategory === node.category;
            return (
              <div key={node.category} className="rounded-xl overflow-hidden">
                <div className="flex items-center justify-between">
                  <button
                    type="button"
                    onClick={() => {
                      const next = new URLSearchParams(searchParams);
                      if (isActiveCat) {
                        next.delete('category');
                        next.delete('sub');
                      } else {
                        next.set('category', node.category);
                        next.delete('sub');
                      }
                      setSearchParams(next, { replace: true });
                      setExpandedCat(node.category);
                    }}
                    className={`flex-1 text-left py-2 px-2.5 text-sm font-semibold rounded-lg transition-colors ${
                      isActiveCat ? 'bg-[#6B1F10] text-white' : 'text-[#1E1512] hover:bg-[#EDE8DE]/60'
                    }`}
                  >
                    {node.category}
                  </button>
                  <button
                    type="button"
                    onClick={() => setExpandedCat(isExpanded ? '' : node.category)}
                    aria-label={`Toggle ${node.category} subcategories`}
                    className="p-2 text-[#6B5F59] hover:text-[#1E1512]"
                  >
                    <ChevronDown
                      className={`w-4 h-4 transition-transform ${isExpanded ? 'rotate-180' : ''}`}
                    />
                  </button>
                </div>
                {isExpanded ? (
                  <div className="pl-3 py-1 space-y-1">
                    {node.subcategories.map((sub) => {
                      const activeSub = selectedSubcategory === sub;
                      return (
                        <button
                          key={sub}
                          type="button"
                          onClick={() => {
                            const next = new URLSearchParams(searchParams);
                            next.set('category', node.category);
                            if (activeSub) next.delete('sub');
                            else next.set('sub', sub);
                            setSearchParams(next, { replace: true });
                          }}
                          className={`block w-full text-left px-2.5 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                            activeSub
                              ? 'bg-[#EDE8DE] text-[#6B1F10] font-bold'
                              : 'text-[#6B5F59] hover:text-[#1E1512]'
                          }`}
                        >
                          {sub}
                        </button>
                      );
                    })}
                  </div>
                ) : null}
              </div>
            );
          })}
        </div>
      </div>

      {/* Dual-handle Price Range */}
      <div className="space-y-3 pt-4 border-t border-[#E7DDD3]">
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-bold text-[#1E1512]">Price Range</h3>
          <span className="text-xs font-semibold tabular-nums text-[#6B1F10]">
            ${minPrice} – ${maxPrice}
          </span>
        </div>
        <div className="space-y-2">
          <div className="flex items-center gap-3">
            <span className="text-[11px] text-[#6B5F59] w-8">Min</span>
            <input
              type="range"
              min={MIN_PRICE}
              max={MAX_PRICE}
              value={minPrice}
              onChange={(e) => {
                const val = Math.min(Number(e.target.value), maxPrice - 5);
                updateParam('min', String(val));
              }}
              aria-label="Minimum price"
              className="w-full accent-[#6B1F10]"
            />
          </div>
          <div className="flex items-center gap-3">
            <span className="text-[11px] text-[#6B5F59] w-8">Max</span>
            <input
              type="range"
              min={MIN_PRICE}
              max={MAX_PRICE}
              value={maxPrice}
              onChange={(e) => {
                const val = Math.max(Number(e.target.value), minPrice + 5);
                updateParam('max', String(val));
              }}
              aria-label="Maximum price"
              className="w-full accent-[#6B1F10]"
            />
          </div>
        </div>
      </div>

      {/* Brands */}
      <div className="space-y-2.5 pt-4 border-t border-[#E7DDD3]">
        <h3 className="text-sm font-bold text-[#1E1512]">Brands</h3>
        <div className="space-y-1.5">
          {MEDICINE_BRANDS.map((brand) => (
            <label key={brand} className="flex items-center gap-2.5 text-sm text-[#1E1512] cursor-pointer">
              <input
                type="checkbox"
                checked={selectedBrands.includes(brand)}
                onChange={() => toggleArrayParam('brands', brand, selectedBrands)}
                className="rounded accent-[#6B1F10] w-4 h-4"
              />
              <span>{brand}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Pet Types */}
      <div className="space-y-2.5 pt-4 border-t border-[#E7DDD3]">
        <h3 className="text-sm font-bold text-[#1E1512]">Pet Species</h3>
        <div className="space-y-1.5">
          {ALL_PET_TYPES.map((pet) => (
            <label key={pet} className="flex items-center gap-2.5 text-sm text-[#1E1512] cursor-pointer">
              <input
                type="checkbox"
                checked={selectedPets.includes(pet)}
                onChange={() => toggleArrayParam('pets', pet, selectedPets)}
                className="rounded accent-[#6B1F10] w-4 h-4"
              />
              <span>{pet}</span>
            </label>
          ))}
        </div>
      </div>
    </div>
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-6">
      {/* Header + Vet Disclaimer */}
      <div className="rounded-[26px] bg-[#FBF7F2] border border-[#E7DDD3] px-6 sm:px-10 py-8 space-y-4">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#6B1F10] mb-1">
              Licensed Veterinary Pharmacy
            </p>
            <h1 className="text-3xl sm:text-4xl font-extrabold text-[#1E1512]">
              Pet Medicines &amp; Clinical Wellness
            </h1>
          </div>
          <div className="inline-flex items-center gap-2.5 rounded-2xl bg-[#EDE8DE] px-4 py-2.5 text-xs text-[#1E1512]">
            <Stethoscope className="w-4 h-4 text-[#6B1F10] shrink-0" />
            <span>
              <strong>Consult your veterinarian:</strong> Always confirm dosage for your pet’s current weight and health history.
            </span>
          </div>
        </div>
      </div>

      {/* Main Split: Sidebar + Catalog */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Desktop Sidebar */}
        <aside className="hidden lg:block lg:col-span-3 rounded-[24px] bg-[#FBF7F2] border border-[#E7DDD3] p-5 sticky top-28">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-base font-extrabold text-[#1E1512]">Filters</h2>
            {activeChips.length > 0 ? (
              <button
                type="button"
                onClick={clearAllFilters}
                className="text-xs font-semibold text-[#6B1F10] hover:underline"
              >
                Clear all
              </button>
            ) : null}
          </div>
          {FilterPanel}
        </aside>

        {/* Right Catalog */}
        <div className="lg:col-span-9 space-y-5">
          {/* Top Search, Mobile Filter Trigger, Sort */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="relative flex-1 min-w-[220px]">
              <Search className="w-4 h-4 text-[#6B5F59] absolute left-4 top-1/2 -translate-y-1/2" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => updateParam('q', e.target.value || null)}
                placeholder="Search vitamins, antibiotics, probiotics..."
                aria-label="Search pharmacy catalog"
                className="w-full rounded-full bg-white border border-[#E7DDD3] pl-11 pr-4 py-2.5 text-sm text-[#1E1512]"
              />
            </div>

            <div className="flex items-center gap-2.5">
              <Button
                type="button"
                variant="secondary"
                size="sm"
                onClick={() => setMobileFilterOpen(true)}
                className="lg:hidden"
              >
                <Filter className="w-4 h-4" />
                Filters
              </Button>
              <select
                value={sortBy}
                onChange={(e) => updateParam('sort', e.target.value)}
                aria-label="Sort medicines"
                className="rounded-full bg-white border border-[#E7DDD3] px-4 py-2 text-sm font-medium text-[#1E1512]"
              >
                <option value="popular">Popular</option>
                <option value="newest">Newest</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
              </select>
            </div>
          </div>

          {/* Active Filter Chips */}
          {activeChips.length > 0 ? (
            <div className="flex flex-wrap items-center gap-2">
              {activeChips.map((chip) => (
                <button
                  key={chip.label}
                  type="button"
                  onClick={chip.onRemove}
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#EDE8DE] text-[#1E1512] px-3 py-1 text-xs font-semibold hover:bg-[#E2DBD0]"
                >
                  {chip.label}
                  <X className="w-3 h-3" />
                </button>
              ))}
              <button
                type="button"
                onClick={clearAllFilters}
                className="text-xs font-bold text-[#6B1F10] hover:underline ml-1"
              >
                Clear all
              </button>
            </div>
          ) : null}

          {/* Product Grid */}
          {loading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
              {Array.from({ length: 6 }).map((_, idx) => (
                <ProductCardSkeleton key={idx} />
              ))}
            </div>
          ) : filtered.length === 0 ? (
            <EmptyState
              title="No pharmacy items match those filters"
              description="Adjust your price range, category, or species filters to see all available formulas."
              actionLabel="Clear All Filters"
              onAction={clearAllFilters}
            />
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
              {filtered.map((med) => (
                <ProductCard
                  key={med.id}
                  product={med}
                  onQuickView={setQuickViewProduct}
                />
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Mobile Bottom Sheet Filters */}
      <AnimatePresence>
        {mobileFilterOpen ? (
          <div className="fixed inset-0 z-50 lg:hidden flex items-end">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileFilterOpen(false)}
              className="fixed inset-0 bg-[#1E1512]/50"
            />
            <motion.div
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              transition={{ duration: 0.25 }}
              className="relative w-full max-h-[85vh] overflow-y-auto rounded-t-[28px] bg-white p-6 z-10 shadow-[var(--shadow-float)]"
            >
              <div className="flex items-center justify-between pb-4 mb-4 border-b border-[#E7DDD3]">
                <h2 className="text-lg font-bold text-[#1E1512]">Filter Pharmacy</h2>
                <button
                  type="button"
                  onClick={() => setMobileFilterOpen(false)}
                  aria-label="Close filters"
                  className="p-2 rounded-full bg-[#EDE8DE]"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              {FilterPanel}
              <div className="pt-6 sticky bottom-0 bg-white">
                <Button
                  className="w-full"
                  onClick={() => setMobileFilterOpen(false)}
                >
                  Show {filtered.length} Results
                </Button>
              </div>
            </motion.div>
          </div>
        ) : null}
      </AnimatePresence>

      <QuickViewModal product={quickViewProduct} onClose={() => setQuickViewProduct(null)} />
    </div>
  );
}
