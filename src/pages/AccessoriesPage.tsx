import React, { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Search, SlidersHorizontal, X } from 'lucide-react';
import { ProductCard, QuickViewModal } from '../components/store/ProductCard';
import { EmptyState, Pagination, ProductCardSkeleton } from '../components/ui/Feedback';
import { usePetPreference } from '../context/PetPreferenceContext';
import { ACCESSORY_CATEGORIES, ALL_PET_TYPES } from '../data/accessories';
import { getAccessories } from '../services/catalogService';
import { AccessoryCategory, PetType, Product } from '../types';

type SortOption = 'popular' | 'newest' | 'price-asc' | 'price-desc';
const ITEMS_PER_PAGE = 8;

export default function AccessoriesPage() {
  const { preferredPet, setPreferredPet } = usePetPreference();

  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState<'All' | AccessoryCategory>('All');
  const [sortBy, setSortBy] = useState<SortOption>('popular');
  const [searchQuery, setSearchQuery] = useState('');
  const [page, setPage] = useState(1);
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);
  const [showSuggestions, setShowSuggestions] = useState(false);

  useEffect(() => {
    let active = true;
    getAccessories().then((data) => {
      if (active) {
        setProducts(data);
        setLoading(false);
      }
    });
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    setPage(1);
  }, [selectedCategory, sortBy, searchQuery, preferredPet]);

  const filtered = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = products.filter((p) => {
      if (selectedCategory !== 'All' && p.category !== selectedCategory) return false;
      if (preferredPet && !p.petTypes.includes(preferredPet)) return false;
      if (
        q &&
        !p.name.toLowerCase().includes(q) &&
        !p.brand.toLowerCase().includes(q) &&
        !p.category.toLowerCase().includes(q)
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
  }, [products, selectedCategory, preferredPet, searchQuery, sortBy]);

  const suggestions = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return [];
    return products
      .filter((p) => p.name.toLowerCase().includes(q) || p.category.toLowerCase().includes(q))
      .slice(0, 5);
  }, [products, searchQuery]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / ITEMS_PER_PAGE));
  const paginated = filtered.slice((page - 1) * ITEMS_PER_PAGE, page * ITEMS_PER_PAGE);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      {/* Header */}
      <div className="rounded-[26px] bg-[#FBF7F2] border border-[#E7DDD3] px-6 sm:px-10 py-8 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
        <div className="space-y-2 max-w-2xl">
          <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#6B1F10]">
            Curated Pet Store
          </p>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-[#1E1512]">
            Daily Essentials &amp; Accessories
          </h1>
          <p className="text-sm sm:text-base text-[#6B5F59]">
            Thoughtfully crafted toys, orthopedic beds, ceramic bowls, grooming tools, and habitat gear built to last.
          </p>
        </div>

        {/* Search + Pet Filter Selector */}
        <div className="flex flex-col sm:flex-row gap-3 w-full lg:w-auto">
          <div className="relative flex-1 sm:w-72">
            <Search className="w-4 h-4 text-[#6B5F59] absolute left-4 top-1/2 -translate-y-1/2" />
            <input
              type="search"
              value={searchQuery}
              onFocus={() => setShowSuggestions(true)}
              onBlur={() => setTimeout(() => setShowSuggestions(false), 180)}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search accessories..."
              aria-label="Search accessories"
              className="w-full rounded-full bg-white border border-[#E7DDD3] pl-11 pr-4 py-2.5 text-sm text-[#1E1512]"
            />
            {showSuggestions && suggestions.length > 0 ? (
              <div className="absolute left-0 right-0 mt-1.5 rounded-[18px] bg-white border border-[#E7DDD3] shadow-[var(--shadow-float)] p-2 z-20">
                {suggestions.map((s) => (
                  <Link
                    key={s.id}
                    to={`/accessories/${s.slug}`}
                    className="block px-3 py-2 rounded-xl text-xs font-semibold text-[#1E1512] hover:bg-[#FBF7F2]"
                  >
                    {s.name} <span className="text-[#6B5F59] font-normal">· {s.category}</span>
                  </Link>
                ))}
              </div>
            ) : null}
          </div>

          <select
            value={preferredPet || ''}
            onChange={(e) => setPreferredPet((e.target.value || null) as PetType | null)}
            aria-label="Filter by pet species"
            className="rounded-full bg-white border border-[#E7DDD3] px-4 py-2.5 text-sm font-medium text-[#1E1512]"
          >
            <option value="">All Pet Types</option>
            {ALL_PET_TYPES.map((pet) => (
              <option key={pet} value={pet}>
                {pet}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Category Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2">
        <button
          type="button"
          onClick={() => setSelectedCategory('All')}
          className={`px-4 py-2 rounded-full text-sm font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
            selectedCategory === 'All'
              ? 'bg-[#6B1F10] text-white'
              : 'bg-[#FBF7F2] text-[#1E1512] border border-[#E7DDD3] hover:bg-[#EDE8DE]'
          }`}
        >
          All Categories
        </button>
        {ACCESSORY_CATEGORIES.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setSelectedCategory(cat)}
            className={`px-4 py-2 rounded-full text-sm font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
              selectedCategory === cat
                ? 'bg-[#6B1F10] text-white'
                : 'bg-[#FBF7F2] text-[#1E1512] border border-[#E7DDD3] hover:bg-[#EDE8DE]'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Results Bar + Sort */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-2 text-sm text-[#6B5F59]">
          <span className="tabular-nums font-semibold text-[#1E1512]">{filtered.length}</span> products
          {preferredPet ? (
            <button
              type="button"
              onClick={() => setPreferredPet(null)}
              className="inline-flex items-center gap-1 rounded-full bg-[#EDE8DE] text-[#1E1512] px-3 py-1 text-xs font-semibold hover:bg-[#E2DBD0]"
            >
              Pet: {preferredPet}
              <X className="w-3 h-3" />
            </button>
          ) : null}
        </div>

        <div className="flex items-center gap-2">
          <SlidersHorizontal className="w-4 h-4 text-[#6B5F59]" />
          <label htmlFor="acc-sort" className="text-xs font-semibold text-[#6B5F59]">
            Sort:
          </label>
          <select
            id="acc-sort"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as SortOption)}
            className="rounded-full bg-white border border-[#E7DDD3] px-3.5 py-1.5 text-sm font-medium text-[#1E1512]"
          >
            <option value="popular">Popular</option>
            <option value="newest">Newest</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
          </select>
        </div>
      </div>

      {/* Product Grid */}
      {loading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {Array.from({ length: 8 }).map((_, idx) => (
            <ProductCardSkeleton key={idx} />
          ))}
        </div>
      ) : paginated.length === 0 ? (
        <EmptyState
          title="No matching accessories"
          description="Try clearing your pet filter or searching for another category."
          actionLabel="Reset All Filters"
          onAction={() => {
            setSelectedCategory('All');
            setPreferredPet(null);
            setSearchQuery('');
          }}
        />
      ) : (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {paginated.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onQuickView={setQuickViewProduct}
              />
            ))}
          </div>
          <Pagination currentPage={page} totalPages={totalPages} onPageChange={setPage} />
        </>
      )}

      <QuickViewModal product={quickViewProduct} onClose={() => setQuickViewProduct(null)} />
    </div>
  );
}
