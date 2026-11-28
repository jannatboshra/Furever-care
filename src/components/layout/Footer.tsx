import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { PawPrint, PhoneCall, Mail, MapPin, Instagram, Facebook, Youtube } from 'lucide-react';
import { BRAND_CONFIG } from '../../config/brand';
import { useToast } from '../../context/ToastContext';
import { Button } from '../ui/Button';

export function Footer() {
  const { showToast } = useToast();
  const [email, setEmail] = useState('');

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !email.includes('@')) {
      showToast('Please enter a valid email address.', 'error');
      return;
    }
    showToast('Welcome to Happy Tails! Monthly care tips are on the way.', 'success');
    setEmail('');
  };

  return (
    <footer className="bg-[#1E1512] text-[#EDE8DE] mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-white/10">
          {/* Brand + Emergency */}
          <div className="lg:col-span-4 space-y-4">
            <Link to="/" className="inline-flex items-center gap-2.5">
              <span className="w-9 h-9 rounded-full bg-[#C8501E] text-white flex items-center justify-center">
                <PawPrint className="w-4 h-4" />
              </span>
              <span className="text-xl font-extrabold text-white tracking-tight">
                {BRAND_CONFIG.name}
              </span>
            </Link>
            <p className="text-sm text-[#EDE8DE]/80 max-w-sm leading-relaxed">
              Compassionate veterinary care, curated accessories, licensed pharmacy, and proactive wellness tools built for modern pet parents.
            </p>
            <div className="rounded-[18px] bg-white/5 border border-white/10 p-4 space-y-1.5">
              <p className="text-xs font-semibold text-[#E3A867]">24/7 Emergency Vet Helpline</p>
              <a
                href={BRAND_CONFIG.emergencyPhoneHref}
                className="inline-flex items-center gap-2 text-base font-bold text-white hover:text-[#E3A867] transition-colors"
              >
                <PhoneCall className="w-4 h-4 text-[#E3A867]" />
                {BRAND_CONFIG.emergencyPhone}
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2 space-y-3">
            <h3 className="text-sm font-bold text-white">Explore</h3>
            <ul className="space-y-2 text-sm text-[#EDE8DE]/80">
              <li><Link to="/accessories" className="hover:text-white transition-colors">Accessories Store</Link></li>
              <li><Link to="/medicines" className="hover:text-white transition-colors">Vet Pharmacy</Link></li>
              <li><Link to="/combos" className="hover:text-white transition-colors">Starter Combos</Link></li>
              <li><Link to="/guides" className="hover:text-white transition-colors">Pet Care Guides</Link></li>
              <li><Link to="/guides/cat-care" className="hover:text-white transition-colors">Cat Care Guide</Link></li>
            </ul>
          </div>

          {/* Support & Legal */}
          <div className="lg:col-span-3 space-y-3">
            <h3 className="text-sm font-bold text-white">Support &amp; Clinic</h3>
            <ul className="space-y-2 text-sm text-[#EDE8DE]/80">
              <li><Link to="/tools" className="hover:text-white transition-colors">Pet Health Tools</Link></li>
              <li><Link to="/tools?tab=appointments" className="hover:text-white transition-colors">Book Vet Appointment</Link></li>
              <li><Link to="/cart" className="hover:text-white transition-colors">Shipping &amp; Returns</Link></li>
              <li className="flex items-center gap-2 pt-1 text-xs">
                <Mail className="w-3.5 h-3.5 text-[#E3A867] shrink-0" />
                <span>{BRAND_CONFIG.email}</span>
              </li>
              <li className="flex items-start gap-2 text-xs">
                <MapPin className="w-3.5 h-3.5 text-[#E3A867] shrink-0 mt-0.5" />
                <span>{BRAND_CONFIG.address}</span>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div className="lg:col-span-3 space-y-3">
            <h3 className="text-sm font-bold text-white">Seasonal Wellness Notes</h3>
            <p className="text-xs text-[#EDE8DE]/75">
              Receive vet-reviewed parasite alerts, nutrition tips, and 10% off your first combo.
            </p>
            <form onSubmit={handleSubscribe} className="space-y-2.5">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                aria-label="Email address for newsletter"
                className="w-full rounded-full bg-white/10 border border-white/15 px-4 py-2.5 text-sm text-white placeholder:text-white/50 focus:bg-white/15"
              />
              <Button type="submit" variant="secondary" size="sm" className="w-full">
                Subscribe
              </Button>
            </form>
            <div className="flex items-center gap-3 pt-2">
              <a
                href="#instagram"
                onClick={(e) => {
                  e.preventDefault();
                  showToast('Follow @happytailsclinic on Instagram', 'info');
                }}
                aria-label="Happy Tails Instagram"
                className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center hover:bg-[#C8501E] transition-colors"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href="#facebook"
                onClick={(e) => {
                  e.preventDefault();
                  showToast('Follow Happy Tails Community on Facebook', 'info');
                }}
                aria-label="Happy Tails Facebook"
                className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center hover:bg-[#C8501E] transition-colors"
              >
                <Facebook className="w-4 h-4" />
              </a>
              <a
                href="#youtube"
                onClick={(e) => {
                  e.preventDefault();
                  showToast('Watch vet care guides on Happy Tails YouTube', 'info');
                }}
                aria-label="Happy Tails YouTube"
                className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center hover:bg-[#C8501E] transition-colors"
              >
                <Youtube className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#EDE8DE]/65">
          <p>© {new Date().getFullYear()} {BRAND_CONFIG.name} Veterinary Clinic &amp; Store. All rights reserved.</p>
          <div className="flex items-center gap-5">
            <Link to="/guides" className="hover:text-white">Pharmacy Policy</Link>
            <Link to="/guides/cat-care" className="hover:text-white">Privacy Notice</Link>
            <Link to="/tools" className="hover:text-white">Terms of Care</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
