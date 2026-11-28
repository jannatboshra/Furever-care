import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Eye, Heart, ShoppingBag, Star, ShieldAlert } from 'lucide-react';
import { motion } from 'motion/react';
import { useCart } from '../../context/CartContext';
import { formatCurrency } from '../../lib/format';
import { Product } from '../../types';
import { Button } from '../ui/Button';
import { Modal } from '../ui/Modal';
import { PetImage } from '../ui/PetImage';

interface ProductCardProps {
  product: Product;
  onQuickView?: (product: Product) => void;
}

export function ProductCard({ product, onQuickView }: ProductCardProps) {
  const { addProduct, toggleWishlist, isWishlisted } = useCart();
  const [bouncing, setBouncing] = useState(false);
  const wishlisted = isWishlisted(product.id);
  const detailPath = product.kind === 'medicine' ? `/medicines/${product.slug}` : `/accessories/${product.slug}`;

  const handleAdd = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setBouncing(true);
    addProduct(product, 1);
    setTimeout(() => setBouncing(false), 380);
  };

  return (
    <div className="group rounded-[22px] bg-white border border-[#E7DDD3] p-4 flex flex-col transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[var(--shadow-card)]">
      <div className="relative rounded-[16px] overflow-hidden mb-3.5 bg-[#FBF7F2]">
        <Link to={detailPath} className="block">
          <PetImage
            seed={product.imageSeed}
            src={product.imageSrc}
            alt={product.name}
            aspectRatio="4/3"
            imgClassName="transition-transform duration-300 group-hover:scale-[1.03]"
          />
        </Link>

        {/* Top badge or Rx indicator */}
        <div className="absolute top-3 left-3 flex flex-wrap gap-1.5 pointer-events-none">
          {product.rxRequired ? (
            <span className="inline-flex items-center gap-1 rounded-full bg-[#C23B2E] text-white px-2.5 py-1 text-[11px] font-semibold">
              <ShieldAlert className="w-3 h-3" />
              Rx required
            </span>
          ) : product.badge ? (
            <span className="inline-flex items-center rounded-full bg-white/95 text-[#1E1512] border border-[#E7DDD3] px-2.5 py-1 text-[11px] font-semibold shadow-xs">
              {product.badge}
            </span>
          ) : null}
        </div>

        {/* Wishlist & quick view */}
        <div className="absolute top-3 right-3 flex flex-col gap-1.5">
          <button
            type="button"
            onClick={(e) => {
              e.preventDefault();
              toggleWishlist(product.id, product.name);
            }}
            aria-label={wishlisted ? `Remove ${product.name} from wishlist` : `Save ${product.name} to wishlist`}
            className={`w-9 h-9 rounded-full flex items-center justify-center transition-colors shadow-xs border ${
              wishlisted
                ? 'bg-[#6B1F10] text-white border-[#6B1F10]'
                : 'bg-white/95 text-[#1E1512] border-[#E7DDD3] hover:text-[#6B1F10]'
            }`}
          >
            <Heart className={`w-4 h-4 ${wishlisted ? 'fill-current' : ''}`} />
          </button>
          {onQuickView ? (
            <button
              type="button"
              onClick={(e) => {
                e.preventDefault();
                onQuickView(product);
              }}
              aria-label={`Quick view ${product.name}`}
              className="w-9 h-9 rounded-full bg-white/95 text-[#1E1512] border border-[#E7DDD3] hover:text-[#6B1F10] flex items-center justify-center transition-colors shadow-xs"
            >
              <Eye className="w-4 h-4" />
            </button>
          ) : null}
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 flex flex-col">
        <div className="flex items-center justify-between gap-2 text-xs text-[#6B5F59] mb-1">
          <span className="truncate">{product.brand}</span>
          <span className="inline-flex items-center gap-1 shrink-0 tabular-nums font-medium text-[#1E1512]">
            <Star className="w-3.5 h-3.5 fill-[#E3A867] text-[#E3A867]" />
            {product.rating.toFixed(1)}
          </span>
        </div>

        <Link
          to={detailPath}
          className="text-[15px] font-bold text-[#1E1512] hover:text-[#6B1F10] transition-colors line-clamp-2 mb-1.5"
        >
          {product.name}
        </Link>

        <p className="text-xs text-[#6B5F59] mb-4 line-clamp-1">
          {product.category}
          {product.petTypes.length > 0 ? ` · ${product.petTypes[0]}` : ''}
        </p>

        <div className="mt-auto pt-3 border-t border-[#E7DDD3]/70 flex items-center justify-between gap-2">
          <div className="flex items-baseline gap-2 tabular-nums">
            <span className="text-base font-extrabold text-[#1E1512]">
              {formatCurrency(product.price)}
            </span>
            {product.originalPrice ? (
              <span className="text-xs text-[#6B5F59] line-through">
                {formatCurrency(product.originalPrice)}
              </span>
            ) : null}
          </div>

          <motion.div
            animate={bouncing ? { scale: [1, 1.12, 0.96, 1] } : { scale: 1 }}
            transition={{ duration: 0.35 }}
          >
            <Button size="sm" onClick={handleAdd} aria-label={`Add ${product.name} to cart`}>
              <ShoppingBag className="w-3.5 h-3.5" />
              Add
            </Button>
          </motion.div>
        </div>
      </div>
    </div>
  );
}

interface QuickViewModalProps {
  product: Product | null;
  onClose: () => void;
}

export function QuickViewModal({ product, onClose }: QuickViewModalProps) {
  const { addProduct } = useCart();
  if (!product) return null;
  const detailPath = product.kind === 'medicine' ? `/medicines/${product.slug}` : `/accessories/${product.slug}`;

  return (
    <Modal open={!!product} onClose={onClose} title={product.name} maxWidthClass="max-w-2xl">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 items-start">
        <PetImage
          seed={product.imageSeed}
          src={product.imageSrc}
          alt={product.name}
          aspectRatio="4/3"
          className="rounded-[18px]"
        />
        <div className="space-y-4">
          <div className="text-xs font-medium text-[#6B5F59]">
            {product.brand} · {product.category}
          </div>
          <div className="flex items-baseline gap-2.5 tabular-nums">
            <span className="text-2xl font-extrabold text-[#1E1512]">
              {formatCurrency(product.price)}
            </span>
            {product.originalPrice ? (
              <span className="text-sm text-[#6B5F59] line-through">
                {formatCurrency(product.originalPrice)}
              </span>
            ) : null}
          </div>
          {product.rxRequired ? (
            <div className="rounded-xl bg-[#C23B2E]/10 border border-[#C23B2E]/25 px-3 py-2 text-xs font-medium text-[#C23B2E]">
              Veterinary prescription required at checkout.
            </div>
          ) : null}
          <p className="text-sm text-[#6B5F59] leading-relaxed">{product.description}</p>
          <ul className="space-y-1.5 text-xs text-[#1E1512]">
            {product.highlights.map((h) => (
              <li key={h} className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[#6B1F10]" />
                {h}
              </li>
            ))}
          </ul>
          <div className="flex flex-wrap gap-3 pt-2">
            <Button
              onClick={() => {
                addProduct(product, 1);
                onClose();
              }}
              size="md"
            >
              <ShoppingBag className="w-4 h-4" />
              Add to Cart
            </Button>
            <Link
              to={detailPath}
              onClick={onClose}
              className="inline-flex items-center justify-center rounded-full px-5 py-2.5 text-sm font-semibold bg-[#EDE8DE] text-[#1E1512] hover:bg-[#E2DBD0] transition-colors"
            >
              Full Details
            </Link>
          </div>
        </div>
      </div>
    </Modal>
  );
}
