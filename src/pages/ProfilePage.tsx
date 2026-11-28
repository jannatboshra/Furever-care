import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Bell, LogOut, Package, PawPrint, User } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { PageSkeleton } from '../components/ui/Feedback';
import { PetImage } from '../components/ui/PetImage';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { formatCurrency, formatDateShort } from '../lib/format';
import { orderService } from '../services/orderService';
import { petHealthService } from '../services/petHealthService';
import { OrderRecord, PetProfile, ReminderPreferences } from '../types';

export default function ProfilePage() {
  const { user, loading: authLoading, updateProfile, logout, loginDemo } = useAuth();
  const { showToast } = useToast();

  const [orders, setOrders] = useState<OrderRecord[]>([]);
  const [pets, setPets] = useState<PetProfile[]>([]);
  const [prefs, setPrefs] = useState<ReminderPreferences>({
    email: true,
    sms: true,
    inApp: true,
    daysBefore: 3,
  });
  const [nameInput, setNameInput] = useState('');
  const [phoneInput, setPhoneInput] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) return;
    setNameInput(user.name);
    setPhoneInput(user.phone || '');
    Promise.all([
      orderService.getOrders(),
      petHealthService.getPets(),
      petHealthService.getReminderPreferences(),
    ]).then(([o, p, pr]) => {
      setOrders(o);
      setPets(p);
      setPrefs(pr);
      setLoading(false);
    });
  }, [user]);

  if (authLoading) return <PageSkeleton />;

  if (!user) {
    return (
      <div className="max-w-lg mx-auto px-4 py-16 text-center space-y-4">
        <h1 className="text-3xl font-extrabold text-[#1E1512]">Sign In to View Your Profile</h1>
        <p className="text-sm text-[#6B5F59]">
          Access your saved pet profiles, order history, and reminder settings.
        </p>
        <div className="flex justify-center gap-3">
          <Button onClick={loginDemo}>Demo Sign In</Button>
          <Link to="/login">
            <Button variant="secondary">Login</Button>
          </Link>
        </div>
      </div>
    );
  }

  if (loading) return <PageSkeleton />;

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#6B1F10] mb-1">
            Pet Parent Account
          </p>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-[#1E1512]">
            {user.name}
          </h1>
        </div>
        <Button variant="outline" size="sm" onClick={logout}>
          <LogOut className="w-4 h-4" /> Log out
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Account & Notification Preferences */}
        <div className="lg:col-span-4 space-y-6">
          <form
            onSubmit={async (e) => {
              e.preventDefault();
              await updateProfile({ name: nameInput, phone: phoneInput });
              showToast('Profile details updated.', 'success');
            }}
            className="rounded-[24px] bg-[#FBF7F2] border border-[#E7DDD3] p-6 space-y-4"
          >
            <h2 className="text-lg font-extrabold text-[#1E1512] flex items-center gap-2">
              <User className="w-5 h-5 text-[#6B1F10]" /> Account Details
            </h2>
            <div>
              <label className="block text-xs font-bold text-[#1E1512] mb-1">Name</label>
              <input
                value={nameInput}
                onChange={(e) => setNameInput(e.target.value)}
                className="w-full rounded-2xl border border-[#E7DDD3] bg-white px-4 py-2.5 text-sm text-[#1E1512]"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-[#1E1512] mb-1">Email</label>
              <input
                value={user.email}
                disabled
                className="w-full rounded-2xl border border-[#E7DDD3] bg-[#EDE8DE]/50 px-4 py-2.5 text-sm text-[#6B5F59]"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-[#1E1512] mb-1">Phone</label>
              <input
                value={phoneInput}
                onChange={(e) => setPhoneInput(e.target.value)}
                className="w-full rounded-2xl border border-[#E7DDD3] bg-white px-4 py-2.5 text-sm text-[#1E1512]"
              />
            </div>
            <Button type="submit" size="sm" className="w-full">
              Save Account Details
            </Button>
          </form>

          <div className="rounded-[24px] bg-white border border-[#E7DDD3] p-6 space-y-4">
            <h2 className="text-lg font-extrabold text-[#1E1512] flex items-center gap-2">
              <Bell className="w-5 h-5 text-[#6B1F10]" /> Notification Channels
            </h2>
            <div className="space-y-2.5 text-sm">
              {[
                { key: 'email' as const, label: 'Email reminders' },
                { key: 'sms' as const, label: 'SMS reminders' },
                { key: 'inApp' as const, label: 'In-app bell alerts' },
              ].map((ch) => (
                <label key={ch.key} className="flex items-center justify-between cursor-pointer">
                  <span className="text-[#1E1512] font-medium">{ch.label}</span>
                  <input
                    type="checkbox"
                    checked={prefs[ch.key]}
                    onChange={(e) => setPrefs((p) => ({ ...p, [ch.key]: e.target.checked }))}
                    className="w-4 h-4 accent-[#6B1F10]"
                  />
                </label>
              ))}
            </div>
            <Button
              variant="secondary"
              size="sm"
              className="w-full"
              onClick={async () => {
                await petHealthService.saveReminderPreferences(prefs);
                showToast('Notification preferences saved.', 'success');
              }}
            >
              Save Preferences
            </Button>
          </div>
        </div>

        {/* Pets & Order History */}
        <div className="lg:col-span-8 space-y-8">
          {/* Pets */}
          <section className="rounded-[24px] bg-white border border-[#E7DDD3] p-6 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-extrabold text-[#1E1512] flex items-center gap-2">
                <PawPrint className="w-5 h-5 text-[#6B1F10]" /> Registered Pets ({pets.length})
              </h2>
              <Link to="/tools?tab=pets" className="text-xs font-bold text-[#6B1F10] hover:underline">
                Manage Pets →
              </Link>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {pets.map((p) => (
                <Link
                  key={p.id}
                  to="/tools"
                  className="rounded-[18px] bg-[#FBF7F2] border border-[#E7DDD3] p-4 flex items-center gap-3.5 hover:bg-[#EDE8DE]/60 transition-colors"
                >
                  <PetImage
                    seed={p.imageSeed}
                    alt={p.name}
                    aspectRatio="1/1"
                    className="w-14 h-14 rounded-[14px] shrink-0"
                  />
                  <div>
                    <p className="text-base font-bold text-[#1E1512]">{p.name}</p>
                    <p className="text-xs text-[#6B5F59]">
                      {p.species} · {p.breed} · {p.weightKg} kg
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </section>

          {/* Orders */}
          <section className="rounded-[24px] bg-white border border-[#E7DDD3] p-6 space-y-4">
            <h2 className="text-xl font-extrabold text-[#1E1512] flex items-center gap-2">
              <Package className="w-5 h-5 text-[#6B1F10]" /> Order History
            </h2>
            {orders.length === 0 ? (
              <div className="rounded-[18px] bg-[#FBF7F2] p-8 text-center space-y-3">
                <p className="text-sm text-[#6B5F59]">No orders placed yet.</p>
                <Link to="/accessories">
                  <Button size="sm">Browse Accessories</Button>
                </Link>
              </div>
            ) : (
              <div className="space-y-4">
                {orders.map((ord) => (
                  <div
                    key={ord.id}
                    className="rounded-[18px] bg-[#FBF7F2] border border-[#E7DDD3] p-4 space-y-2"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div>
                        <Link
                          to={`/order-confirmation/${ord.orderNumber}`}
                          className="text-sm font-extrabold text-[#6B1F10] hover:underline"
                        >
                          Order #{ord.orderNumber}
                        </Link>
                        <p className="text-xs text-[#6B5F59]">
                          {formatDateShort(ord.createdAt)} · {ord.deliveryMethod}
                        </p>
                      </div>
                      <div className="text-right">
                        <span
                          className={`inline-block rounded-full px-2.5 py-0.5 text-[11px] font-bold ${
                            ord.status === 'Pending Rx Verification'
                              ? 'bg-[#C98A1B]/20 text-[#9A670E]'
                              : 'bg-[#2F7D4F]/15 text-[#2F7D4F]'
                          }`}
                        >
                          {ord.status}
                        </span>
                        <p className="text-sm font-extrabold text-[#1E1512] tabular-nums mt-0.5">
                          {formatCurrency(ord.total)}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </section>
        </div>
      </div>
    </div>
  );
}
