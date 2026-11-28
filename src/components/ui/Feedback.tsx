import React from 'react';
import { PawPrint } from 'lucide-react';
import { Button } from './Button';

export function ProductCardSkeleton() {
  return (
    <div className="rounded-[20px] bg-white border border-[#E7DDD3] p-4 animate-pulse">
      <div className="aspect-[4/3] rounded-[16px] bg-[#EDE8DE]/60 mb-4" />
      <div className="h-3 w-20 bg-[#EDE8DE] rounded mb-2" />
      <div className="h-5 w-3/4 bg-[#EDE8DE] rounded mb-3" />
      <div className="flex items-center justify-between pt-2">
        <div className="h-5 w-16 bg-[#EDE8DE] rounded" />
        <div className="h-9 w-24 bg-[#EDE8DE] rounded-full" />
      </div>
    </div>
  );
}

export function PageSkeleton() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8 animate-pulse">
      <div className="h-10 w-64 bg-[#EDE8DE] rounded-2xl" />
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {Array.from({ length: 8 }).map((_, idx) => (
          <ProductCardSkeleton key={idx} />
        ))}
      </div>
    </div>
  );
}

interface EmptyStateProps {
  title: string;
  description: string;
  actionLabel?: string;
  onAction?: () => void;
}

export function EmptyState({ title, description, actionLabel, onAction }: EmptyStateProps) {
  return (
    <div className="rounded-[24px] bg-[#FBF7F2] border border-[#E7DDD3] px-6 py-14 text-center max-w-lg mx-auto">
      <div className="w-14 h-14 rounded-full bg-[#EDE8DE] text-[#6B1F10] flex items-center justify-center mx-auto mb-4">
        <PawPrint className="w-7 h-7" />
      </div>
      <h3 className="text-xl font-bold text-[#1E1512] mb-2">{title}</h3>
      <p className="text-sm text-[#6B5F59] mb-6">{description}</p>
      {actionLabel && onAction ? (
        <Button onClick={onAction} variant="primary" size="md">
          {actionLabel}
        </Button>
      ) : null}
    </div>
  );
}

interface PaginationProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
}

export function Pagination({ currentPage, totalPages, onPageChange }: PaginationProps) {
  if (totalPages <= 1) return null;
  const pages = Array.from({ length: totalPages }, (_, i) => i + 1);

  return (
    <nav aria-label="Pagination" className="flex items-center justify-center gap-2 mt-10">
      <button
        type="button"
        onClick={() => onPageChange(currentPage - 1)}
        disabled={currentPage === 1}
        className="px-4 py-2 rounded-full text-sm font-medium border border-[#E7DDD3] bg-white text-[#1E1512] hover:border-[#6B1F10] disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
      >
        Previous
      </button>
      {pages.map((p) => (
        <button
          key={p}
          type="button"
          onClick={() => onPageChange(p)}
          aria-current={p === currentPage ? 'page' : undefined}
          className={`w-10 h-10 rounded-full text-sm font-semibold tabular-nums transition-colors ${
            p === currentPage
              ? 'bg-[#6B1F10] text-white'
              : 'bg-white border border-[#E7DDD3] text-[#1E1512] hover:border-[#6B1F10]'
          }`}
        >
          {p}
        </button>
      ))}
      <button
        type="button"
        onClick={() => onPageChange(currentPage + 1)}
        disabled={currentPage === totalPages}
        className="px-4 py-2 rounded-full text-sm font-medium border border-[#E7DDD3] bg-white text-[#1E1512] hover:border-[#6B1F10] disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
      >
        Next
      </button>
    </nav>
  );
}
