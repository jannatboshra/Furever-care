import React, { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  Check,
  Heart,
  Minus,
  Plus,
  ShieldAlert,
  ShoppingBag,
  Star,
  Stethoscope,
} from 'lucide-react';
import { ProductCard } from '../components/store/ProductCard';
import { Button } from '../components/ui/Button';
import { EmptyState, PageSkeleton } from '../components/ui/Feedback';
import { PetImage } from '../components/ui/PetImage';
import { useCart } from '../context/CartContext';
import { formatCurrency } from '../lib/format';
import { getProductByIdOrSlug, getRelatedProducts } from '../services/catalogService';
import { Product } from '../types';

export default function ProductDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const { addProduct, toggleWishlist, isWishlisted } = useCart();

  const [product, setProduct] = useState<Product | null>(null);
  const [related, setRelated] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState<'overview' | 'dosage' | 'ingredients'>('overview');

  useEffect(() => {
    let active = true;
    setLoading(true);
    setQuantity(1);
    setActiveTab('overview');
    if (!slug) return;
    getProductByIdOrSlug(slug).then(async (found) => {
      if (!active) return;
      setProduct(found || null);
      if (found) {
        const rel = await getRelatedProducts(found, 4);
        if (active) setRelated(rel);
      }
      setLoading(false);
    });
    return () => {
      active = false;
    };
  }, [slug]);

  if (loading) return <PageSkeleton />;

  if (!product) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-16">
        <EmptyState
          title="Product not found"
          description="We could not locate that item in our store. Browse our accessories or pharmacy instead."
          actionLabel="Back to Accessories"
          onAction={() => window.history.back()}
        />
      </div>
    );
  }

  const backHref = product.kind === 'medicine' ? '/medicines' : '/accessories';
  const wishlisted = isWishlisted(product.id);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-14">
      <div>
        <Link
          to={backHref}
          className="inline-flex items-center gap-2 text-sm font-semibold text-[#6B5F59] hover:text-[#6B1F10] transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to {product.kind === 'medicine' ? 'Pharmacy' : 'Accessories'}
        </Link>
      </div>

      {/* Main Split */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        {/* Gallery */}
        <div className="lg:col-span-6 space-y-4">
          <div className="rounded-[26px] overflow-hidden border border-[#E7DDD3] bg-[#FBF7F2]">
            <PetImage
              seed={product.imageSeed}
              src={product.imageSrc}
              alt={product.name}
              aspectRatio="4/3"
              priority
            />
          </div>
          <div className="grid grid-cols-3 gap-3">
            {[product.imageSeed, `${product.imageSeed}-2`, `${product.imageSeed}-3`].map((seed, idx) => (
              <div
                key={seed}
                className={`rounded-[16px] overflow-hidden border ${
                  idx === 0 ? 'border-[#6B1F10]' : 'border-[#E7DDD3] opacity-80'
                }`}
              >
                <PetImage
                  seed={seed}
                  src={idx === 0 ? product.imageSrc : undefined}
                  alt={`${product.name} view ${idx + 1}`}
                  aspectRatio="4/3"
                />
              </div>
            ))}
          </div>
        </div>

        {/* Purchase Module */}
        <div className="lg:col-span-6 space-y-6">
          <div className="space-y-2">
            <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-[#6B5F59]">
              <span>{product.brand}</span>
              <span aria-hidden="true">·</span>
              <span>{product.category}</span>
              {product.subcategory ? (
                <>
                  <span aria-hidden="true">·</span>
                  <span>{product.subcategory}</span>
                </>
              ) : null}
            </div>
            <h1 className="text-3xl sm:text-4xl font-extrabold text-[#1E1512]">
              {product.name}
            </h1>
            <div className="flex items-center gap-3 text-sm pt-1">
              <span className="inline-flex items-center gap-1 font-bold text-[#1E1512] tabular-nums">
                <Star className="w-4 h-4 fill-[#E3A867] text-[#E3A867]" />
                {product.rating.toFixed(1)}
              </span>
              <span className="text-[#6B5F59] tabular-nums">
                ({product.reviewCount} verified reviews)
              </span>
            </div>
          </div>

          <div className="flex items-baseline gap-3 tabular-nums">
            <span className="text-3xl font-extrabold text-[#1E1512]">
              {formatCurrency(product.price)}
            </span>
            {product.originalPrice ? (
              <span className="text-lg text-[#6B5F59] line-through">
                {formatCurrency(product.originalPrice)}
              </span>
            ) : null}
          </div>

          {product.rxRequired ? (
            <div className="rounded-[18px] bg-[#C23B2E]/10 border border-[#C23B2E]/25 p-4 flex items-start gap-3">
              <ShieldAlert className="w-5 h-5 text-[#C23B2E] shrink-0 mt-0.5" />
              <div className="text-xs sm:text-sm text-[#1E1512]">
                <strong className="text-[#C23B2E]">Prescription Required:</strong> You will upload your veterinarian’s signed prescription at checkout for rapid pharmacy verification.
              </div>
            </div>
          ) : null}

          <p className="text-base text-[#6B5F59] leading-relaxed">{product.description}</p>

          {/* Suitable for */}
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-bold text-[#1E1512]">Suitable for:</span>
            {product.petTypes.map((pt) => (
              <span
                key={pt}
                className="rounded-full bg-[#FBF7F2] border border-[#E7DDD3] px-3 py-1 text-xs font-semibold text-[#1E1512]"
              >
                {pt}
              </span>
            ))}
          </div>

          {/* Stepper + Add to Cart */}
          <div className="flex flex-wrap items-center gap-3 pt-2">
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

            <Button size="lg" onClick={() => addProduct(product, quantity)} className="flex-1 sm:flex-none">
              <ShoppingBag className="w-4 h-4" />
              Add to Cart · {formatCurrency(product.price * quantity)}
            </Button>

            <button
              type="button"
              onClick={() => toggleWishlist(product.id, product.name)}
              aria-label="Save to wishlist"
              className={`w-12 h-12 rounded-full border flex items-center justify-center transition-colors ${
                wishlisted
                  ? 'bg-[#6B1F10] text-white border-[#6B1F10]'
                  : 'bg-white border-[#E7DDD3] text-[#1E1512] hover:border-[#6B1F10]'
              }`}
            >
              <Heart className={`w-5 h-5 ${wishlisted ? 'fill-current' : ''}`} />
            </button>
          </div>

          {product.kind === 'medicine' ? (
            <div className="rounded-[18px] bg-[#EDE8DE] p-4 flex items-start gap-3 text-xs text-[#1E1512]">
              <Stethoscope className="w-4 h-4 text-[#6B1F10] shrink-0 mt-0.5" />
              <span>
                <strong>Consult your veterinarian:</strong> Information shown here supports pet parents and does not replace an individualized veterinary examination.
              </span>
            </div>
          ) : null}

          {/* Detail Tabs */}
          <div className="pt-4 border-t border-[#E7DDD3]">
            <div className="flex gap-2 mb-4">
              <button
                type="button"
                onClick={() => setActiveTab('overview')}
                className={`px-4 py-2 rounded-full text-xs font-bold transition-colors ${
                  activeTab === 'overview'
                    ? 'bg-[#6B1F10] text-white'
                    : 'bg-[#FBF7F2] text-[#1E1512] hover:bg-[#EDE8DE]'
                }`}
              >
                Highlights
              </button>
              {product.dosage ? (
                <button
                  type="button"
                  onClick={() => setActiveTab('dosage')}
                  className={`px-4 py-2 rounded-full text-xs font-bold transition-colors ${
                    activeTab === 'dosage'
                      ? 'bg-[#6B1F10] text-white'
                      : 'bg-[#FBF7F2] text-[#1E1512] hover:bg-[#EDE8DE]'
                  }`}
                >
                  Dosage &amp; Usage
                </button>
              ) : null}
              {product.ingredients ? (
                <button
                  type="button"
                  onClick={() => setActiveTab('ingredients')}
                  className={`px-4 py-2 rounded-full text-xs font-bold transition-colors ${
                    activeTab === 'ingredients'
                      ? 'bg-[#6B1F10] text-white'
                      : 'bg-[#FBF7F2] text-[#1E1512] hover:bg-[#EDE8DE]'
                  }`}
                >
                  Active Ingredients
                </button>
              ) : null}
            </div>

            {activeTab === 'overview' ? (
              <ul className="space-y-2.5 text-sm text-[#1E1512]">
                {product.highlights.map((h) => (
                  <li key={h} className="flex items-center gap-2.5">
                    <span className="w-5 h-5 rounded-full bg-[#2F7D4F]/15 text-[#2F7D4F] flex items-center justify-center shrink-0">
                      <Check className="w-3 h-3" />
                    </span>
                    {h}
                  </li>
                ))}
              </ul>
            ) : null}

            {activeTab === 'dosage' && product.dosage ? (
              <div className="rounded-[18px] bg-[#FBF7F2] border border-[#E7DDD3] p-4 space-y-2 text-sm text-[#1E1512]">
                <p className="font-semibold">{product.dosage}</p>
                {product.usageNotes ? <p className="text-xs text-[#6B5F59]">{product.usageNotes}</p> : null}
              </div>
            ) : null}

            {activeTab === 'ingredients' && product.ingredients ? (
              <div className="flex flex-wrap gap-2">
                {product.ingredients.map((ing) => (
                  <span
                    key={ing}
                    className="rounded-full bg-[#FBF7F2] border border-[#E7DDD3] px-3.5 py-1.5 text-xs font-semibold text-[#1E1512]"
                  >
                    {ing}
                  </span>
                ))}
              </div>
            ) : null}
          </div>
        </div>
      </div>

      {/* Related Products */}
      {related.length > 0 ? (
        <section className="space-y-6 pt-8 border-t border-[#E7DDD3]">
          <h2 className="text-2xl font-extrabold text-[#1E1512]">Pairs Well With</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {related.map((rel) => (
              <ProductCard key={rel.id} product={rel} />
            ))}
          </div>
        </section>
      ) : null}
    </div>
  );
}
