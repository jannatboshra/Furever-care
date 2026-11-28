import React, { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { PhoneCall } from 'lucide-react';
import { motion } from 'motion/react';
import { BRAND_CONFIG } from '../../config/brand';
import { CartDrawer } from './CartDrawer';
import { Footer } from './Footer';
import { Navbar } from './Navbar';

export function Layout({ children }: { children: React.ReactNode }) {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [pathname]);

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#6B5F59]">
      <Navbar />
      <CartDrawer />

      <motion.main
        key={pathname}
        initial={{ opacity: 0, y: 6 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
        className="flex-1"
      >
        {children}
      </motion.main>

      <Footer />

      {/* Sticky Emergency Helpline Floating Button */}
      <a
        href={BRAND_CONFIG.emergencyPhoneHref}
        aria-label={`Call 24/7 Emergency Helpline ${BRAND_CONFIG.emergencyPhone}`}
        className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-30 inline-flex items-center gap-2 rounded-full bg-[#6B1F10] text-white px-4 py-2.5 text-xs sm:text-sm font-bold shadow-[var(--shadow-float)] hover:bg-[#56180B] transition-transform hover:scale-[1.03] active:scale-[0.98]"
      >
        <PhoneCall className="w-4 h-4 text-[#E3A867]" />
        <span className="whitespace-nowrap">Emergency Helpline</span>
      </a>
    </div>
  );
}
