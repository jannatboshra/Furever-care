import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import {
  Bell,
  Clock,
  LogOut,
  Menu,
  PawPrint,
  Phone,
  Search,
  ShoppingBag,
  User,
  X,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { BRAND_CONFIG } from '../../config/brand';
import { ACCESSORIES_DATA } from '../../data/accessories';
import { COMBOS_DATA } from '../../data/combos';
import { DISEASE_GUIDES_DATA } from '../../data/guides';
import { MEDICINES_DATA } from '../../data/medicines';
import { useAuth } from '../../context/AuthContext';
import { useCart } from '../../context/CartContext';
import { useNotifications } from '../../context/NotificationContext';
import { formatCurrency } from '../../lib/format';
import { Button } from '../ui/Button';
import { Modal } from '../ui/Modal';

const NAV_LINKS = [
  { to: '/', label: 'Home' },
  { to: '/accessories', label: 'Accessories' },
  { to: '/medicines', label: 'Medicines' },
  { to: '/combos', label: 'Combos' },
  { to: '/guides', label: 'Pet Care Guides' },
  { to: '/tools', label: 'Health Tools' },
];

export function Navbar() {
  const { user, logout } = useAuth();
  const { itemCount, openDrawer } = useCart();
  const { notifications, unreadCount, markAsRead, markAllRead } = useNotifications();
  const navigate = useNavigate();

  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [notifOpen, setNotifOpen] = useState(false);
  const [avatarMenuOpen, setAvatarMenuOpen] = useState(false);

  const notifRef = useRef<HTMLDivElement>(null);
  const avatarRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (notifRef.current && !notifRef.current.contains(e.target as Node)) {
        setNotifOpen(false);
      }
      if (avatarRef.current && !avatarRef.current.contains(e.target as Node)) {
        setAvatarMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const searchResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return [];
    const results: { title: string; subtitle: string; href: string; price?: number }[] = [];

    ACCESSORIES_DATA.forEach((p) => {
      if (p.name.toLowerCase().includes(q) || p.category.toLowerCase().includes(q)) {
        results.push({
          title: p.name,
          subtitle: `Accessory · ${p.category}`,
          href: `/accessories/${p.slug}`,
          price: p.price,
        });
      }
    });
    MEDICINES_DATA.forEach((m) => {
      if (m.name.toLowerCase().includes(q) || m.category.toLowerCase().includes(q)) {
        results.push({
          title: m.name,
          subtitle: `Pharmacy · ${m.category}`,
          href: `/medicines/${m.slug}`,
          price: m.price,
        });
      }
    });
    COMBOS_DATA.forEach((c) => {
      if (c.name.toLowerCase().includes(q) || c.petType.toLowerCase().includes(q)) {
        results.push({
          title: c.name,
          subtitle: `Starter Combo · ${c.petType}`,
          href: `/combos/${c.slug}`,
          price: c.price,
        });
      }
    });
    DISEASE_GUIDES_DATA.forEach((d) => {
      if (d.name.toLowerCase().includes(q) || d.summary.toLowerCase().includes(q)) {
        results.push({
          title: d.name,
          subtitle: `Health Guide · ${d.species.join(', ')}`,
          href: `/guides/diseases/${d.slug}`,
        });
      }
    });

    return results.slice(0, 8);
  }, [searchQuery]);

  return (
    <header className="sticky top-0 z-40">
      {/* Top Info Bar */}
      <div className="bg-[#1E1512] text-[#EDE8DE] text-xs py-1.5 px-4">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2">
          <a
            href={BRAND_CONFIG.phoneHref}
            className="inline-flex items-center gap-1.5 hover:text-white transition-colors whitespace-nowrap"
          >
            <Phone className="w-3.5 h-3.5 text-[#E3A867]" />
            <span>Clinic &amp; Pharmacy: {BRAND_CONFIG.phone}</span>
          </a>
          <div className="hidden sm:inline-flex items-center gap-1.5 text-[#EDE8DE]/90 whitespace-nowrap">
            <Clock className="w-3.5 h-3.5 text-[#E3A867]" />
            <span>{BRAND_CONFIG.hours}</span>
          </div>
        </div>
      </div>

      {/* Floating Pill Navbar */}
      <div className="max-w-7xl mx-auto px-3 sm:px-6 pt-3">
        <div className="rounded-full bg-white/95 backdrop-blur-md border border-[#E7DDD3] shadow-[var(--shadow-soft)] px-4 sm:px-6 py-2.5 flex items-center justify-between gap-4">
          {/* Logo */}
          <Link
            to="/"
            className="group inline-flex items-center gap-2.5 whitespace-nowrap shrink-0"
          >
            <span className="w-9 h-9 rounded-full bg-[#6B1F10] text-white flex items-center justify-center transition-transform duration-200 group-hover:rotate-12">
              <PawPrint className="w-4 h-4" />
            </span>
            <span className="text-lg font-extrabold tracking-tight text-[#1E1512]">
              {BRAND_CONFIG.name}
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-5 xl:gap-6">
            {NAV_LINKS.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.to === '/'}
                className={({ isActive }) =>
                  `text-sm font-semibold whitespace-nowrap shrink-0 transition-colors ${
                    isActive
                      ? 'text-[#6B1F10] underline underline-offset-8 decoration-2'
                      : 'text-[#6B5F59] hover:text-[#1E1512]'
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}
          </nav>

          {/* Right Action Controls */}
          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            {/* Search trigger */}
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label="Open global search"
              className="w-10 h-10 rounded-full flex items-center justify-center text-[#1E1512] hover:bg-[#EDE8DE]/70 transition-colors"
            >
              <Search className="w-4.5 h-4.5" />
            </button>

            {/* Notifications bell */}
            <div className="relative" ref={notifRef}>
              <button
                type="button"
                onClick={() => setNotifOpen((prev) => !prev)}
                aria-label={`Notifications (${unreadCount} unread)`}
                className="relative w-10 h-10 rounded-full flex items-center justify-center text-[#1E1512] hover:bg-[#EDE8DE]/70 transition-colors"
              >
                <Bell className="w-4.5 h-4.5" />
                {unreadCount > 0 ? (
                  <span className="absolute top-1.5 right-1.5 min-w-[17px] h-[17px] px-1 rounded-full bg-[#C23B2E] text-white text-[10px] font-bold flex items-center justify-center tabular-nums">
                    {unreadCount}
                  </span>
                ) : null}
              </button>

              <AnimatePresence>
                {notifOpen ? (
                  <motion.div
                    initial={{ opacity: 0, y: 8, scale: 0.97 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 6, scale: 0.97 }}
                    className="absolute right-0 mt-2 w-80 sm:w-96 rounded-[22px] bg-white border border-[#E7DDD3] shadow-[var(--shadow-float)] p-4 z-50"
                  >
                    <div className="flex items-center justify-between pb-3 border-b border-[#E7DDD3]">
                      <span className="text-sm font-bold text-[#1E1512]">Pet Care Reminders</span>
                      {unreadCount > 0 ? (
                        <button
                          type="button"
                          onClick={markAllRead}
                          className="text-xs font-semibold text-[#6B1F10] hover:underline"
                        >
                          Mark all read
                        </button>
                      ) : null}
                    </div>
                    <div className="max-h-72 overflow-y-auto divide-y divide-[#E7DDD3]/70">
                      {notifications.length === 0 ? (
                        <p className="py-6 text-center text-xs text-[#6B5F59]">
                          All caught up! No due or missed reminders.
                        </p>
                      ) : (
                        notifications.map((n) => (
                          <button
                            key={n.id}
                            type="button"
                            onClick={() => {
                              markAsRead(n.id);
                              setNotifOpen(false);
                              navigate(n.link);
                            }}
                            className={`w-full text-left py-3 px-2 rounded-xl hover:bg-[#FBF7F2] transition-colors flex items-start gap-2.5 ${
                              n.read ? 'opacity-65' : ''
                            }`}
                          >
                            <span
                              className={`mt-1.5 w-2 h-2 rounded-full shrink-0 ${
                                n.type === 'overdue'
                                  ? 'bg-[#C23B2E]'
                                  : n.type === 'upcoming'
                                    ? 'bg-[#C98A1B]'
                                    : 'bg-[#2F7D4F]'
                              }`}
                            />
                            <div className="min-w-0 flex-1">
                              <p className="text-xs font-bold text-[#1E1512] truncate">{n.title}</p>
                              <p className="text-xs text-[#6B5F59] mt-0.5 line-clamp-2">{n.message}</p>
                            </div>
                          </button>
                        ))
                      )}
                    </div>
                  </motion.div>
                ) : null}
              </AnimatePresence>
            </div>

            {/* Cart icon */}
            <button
              type="button"
              onClick={openDrawer}
              aria-label={`Open shopping cart (${itemCount} items)`}
              className="relative w-10 h-10 rounded-full flex items-center justify-center text-[#1E1512] hover:bg-[#EDE8DE]/70 transition-colors"
            >
              <ShoppingBag className="w-4.5 h-4.5" />
              {itemCount > 0 ? (
                <span className="absolute top-1.5 right-1.5 min-w-[17px] h-[17px] px-1 rounded-full bg-[#6B1F10] text-white text-[10px] font-bold flex items-center justify-center tabular-nums">
                  {itemCount}
                </span>
              ) : null}
            </button>

            {/* Auth CTA or Avatar Menu */}
            {user ? (
              <div className="relative" ref={avatarRef}>
                <button
                  type="button"
                  onClick={() => setAvatarMenuOpen((prev) => !prev)}
                  className="inline-flex items-center gap-2 rounded-full bg-[#EDE8DE] hover:bg-[#E2DBD0] pl-1.5 pr-3 py-1 transition-colors"
                >
                  <span className="w-7 h-7 rounded-full bg-[#6B1F10] text-white text-xs font-bold flex items-center justify-center">
                    {user.name.charAt(0).toUpperCase()}
                  </span>
                  <span className="hidden sm:inline text-xs font-semibold text-[#1E1512] max-w-[90px] truncate">
                    {user.name.split(' ')[0]}
                  </span>
                </button>
                <AnimatePresence>
                  {avatarMenuOpen ? (
                    <motion.div
                      initial={{ opacity: 0, y: 8, scale: 0.97 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 6, scale: 0.97 }}
                      className="absolute right-0 mt-2 w-56 rounded-[20px] bg-white border border-[#E7DDD3] shadow-[var(--shadow-float)] p-2 z-50"
                    >
                      <div className="px-3 py-2 border-b border-[#E7DDD3] mb-1">
                        <p className="text-xs font-bold text-[#1E1512] truncate">{user.name}</p>
                        <p className="text-[11px] text-[#6B5F59] truncate">{user.email}</p>
                      </div>
                      <Link
                        to="/profile"
                        onClick={() => setAvatarMenuOpen(false)}
                        className="flex items-center gap-2.5 px-3 py-2 rounded-xl text-sm text-[#1E1512] hover:bg-[#FBF7F2]"
                      >
                        <User className="w-4 h-4 text-[#6B1F10]" /> My Profile &amp; Orders
                      </Link>
                      <Link
                        to="/tools"
                        onClick={() => setAvatarMenuOpen(false)}
                        className="flex items-center gap-2.5 px-3 py-2 rounded-xl text-sm text-[#1E1512] hover:bg-[#FBF7F2]"
                      >
                        <PawPrint className="w-4 h-4 text-[#6B1F10]" /> Pet Health Tools
                      </Link>
                      <button
                        type="button"
                        onClick={async () => {
                          await logout();
                          setAvatarMenuOpen(false);
                          navigate('/');
                        }}
                        className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-sm text-[#C23B2E] hover:bg-[#FBF7F2]"
                      >
                        <LogOut className="w-4 h-4" /> Log out
                      </button>
                    </motion.div>
                  ) : null}
                </AnimatePresence>
              </div>
            ) : (
              <Link to="/login" className="hidden sm:inline-flex">
                <Button size="sm" variant="primary">
                  Login / Sign up
                </Button>
              </Link>
            )}

            {/* Mobile Hamburger */}
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open menu"
              className="lg:hidden w-10 h-10 rounded-full flex items-center justify-center text-[#1E1512] hover:bg-[#EDE8DE]/70 transition-colors"
            >
              <Menu className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen ? (
          <div className="fixed inset-0 z-50 lg:hidden flex justify-end">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileOpen(false)}
              className="fixed inset-0 bg-[#1E1512]/45 backdrop-blur-xs"
            />
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ duration: 0.22 }}
              className="relative w-80 max-w-[85vw] bg-white h-full p-6 flex flex-col z-10 shadow-[var(--shadow-float)]"
            >
              <div className="flex items-center justify-between pb-4 border-b border-[#E7DDD3]">
                <span className="text-lg font-extrabold text-[#1E1512]">{BRAND_CONFIG.name}</span>
                <button
                  type="button"
                  onClick={() => setMobileOpen(false)}
                  aria-label="Close navigation drawer"
                  className="p-2 rounded-full bg-[#EDE8DE]/70 text-[#1E1512]"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              <nav className="flex flex-col gap-1.5 py-5 flex-1">
                {NAV_LINKS.map((link) => (
                  <NavLink
                    key={link.to}
                    to={link.to}
                    end={link.to === '/'}
                    onClick={() => setMobileOpen(false)}
                    className={({ isActive }) =>
                      `px-4 py-3 rounded-2xl text-base font-semibold transition-colors ${
                        isActive ? 'bg-[#6B1F10] text-white' : 'text-[#1E1512] hover:bg-[#FBF7F2]'
                      }`
                    }
                  >
                    {link.label}
                  </NavLink>
                ))}
              </nav>
              <div className="pt-4 border-t border-[#E7DDD3] space-y-2.5">
                {user ? (
                  <Link to="/profile" onClick={() => setMobileOpen(false)} className="block">
                    <Button variant="secondary" className="w-full">
                      My Profile ({user.name.split(' ')[0]})
                    </Button>
                  </Link>
                ) : (
                  <Link to="/login" onClick={() => setMobileOpen(false)} className="block">
                    <Button variant="primary" className="w-full">
                      Login / Sign up
                    </Button>
                  </Link>
                )}
              </div>
            </motion.div>
          </div>
        ) : null}
      </AnimatePresence>

      {/* Global Search Modal */}
      <Modal
        open={searchOpen}
        onClose={() => setSearchOpen(false)}
        title="Search Happy Tails"
        maxWidthClass="max-w-xl"
      >
        <div className="space-y-4">
          <div className="relative">
            <Search className="w-4 h-4 text-[#6B5F59] absolute left-4 top-1/2 -translate-y-1/2" />
            <input
              type="search"
              autoFocus
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search toys, prescriptions, puppy combos, or health guides..."
              className="w-full rounded-full border border-[#E7DDD3] bg-[#FBF7F2] pl-11 pr-4 py-3 text-sm text-[#1E1512] placeholder:text-[#6B5F59]"
            />
          </div>
          {searchQuery.trim() === '' ? (
            <div className="text-xs text-[#6B5F59] flex flex-wrap gap-2 pt-1">
              <span>Popular:</span>
              {['Probiotic', 'Puppy Starter', 'Distemper', 'Ceramic Bowl', 'Salmon Oil'].map((term) => (
                <button
                  key={term}
                  type="button"
                  onClick={() => setSearchQuery(term)}
                  className="rounded-full bg-[#EDE8DE] px-3 py-1 text-[#1E1512] font-medium hover:bg-[#E2DBD0]"
                >
                  {term}
                </button>
              ))}
            </div>
          ) : searchResults.length === 0 ? (
            <p className="text-sm text-[#6B5F59] py-6 text-center">
              No matches found for “{searchQuery}”. Try searching by pet type or category.
            </p>
          ) : (
            <div className="divide-y divide-[#E7DDD3]/70 max-h-80 overflow-y-auto">
              {searchResults.map((res) => (
                <Link
                  key={res.href + res.title}
                  to={res.href}
                  onClick={() => {
                    setSearchOpen(false);
                    setSearchQuery('');
                  }}
                  className="flex items-center justify-between gap-3 py-3 px-2 rounded-xl hover:bg-[#FBF7F2] transition-colors"
                >
                  <div>
                    <p className="text-sm font-bold text-[#1E1512]">{res.title}</p>
                    <p className="text-xs text-[#6B5F59]">{res.subtitle}</p>
                  </div>
                  {res.price !== undefined ? (
                    <span className="text-sm font-bold tabular-nums text-[#6B1F10]">
                      {formatCurrency(res.price)}
                    </span>
                  ) : null}
                </Link>
              ))}
            </div>
          )}
        </div>
      </Modal>
    </header>
  );
}
