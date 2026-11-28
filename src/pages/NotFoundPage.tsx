import React from 'react';
import { Link } from 'react-router-dom';
import { PawPrint } from 'lucide-react';
import { Button } from '../components/ui/Button';

export default function NotFoundPage() {
  return (
    <div className="max-w-2xl mx-auto px-4 py-20 text-center space-y-6">
      <div className="inline-flex items-center justify-center w-24 h-24 rounded-full bg-[#EDE8DE] text-[#6B1F10] mx-auto">
        <PawPrint className="w-11 h-11" />
      </div>
      <div className="space-y-2">
        <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#6B1F10]">404 · Trail Lost</p>
        <h1 className="text-4xl sm:text-5xl font-extrabold text-[#1E1512]">
          Looks Like This Pup Wandered Off
        </h1>
        <p className="text-base text-[#6B5F59] max-w-md mx-auto">
          We couldn’t sniff out the page you were looking for. Let’s head back to the clinic lobby or explore our store.
        </p>
      </div>
      <div className="flex flex-wrap justify-center gap-3">
        <Link to="/">
          <Button size="lg" variant="primary">
            Back to Home
          </Button>
        </Link>
        <Link to="/accessories">
          <Button size="lg" variant="secondary">
            Browse Accessories
          </Button>
        </Link>
      </div>
    </div>
  );
}
