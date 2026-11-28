import React, { useCallback, useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import {
  CalendarDays,
  CalendarHeart,
  Lock,
  PawPrint,
  Plus,
  Scale,
  Stethoscope,
} from 'lucide-react';
import { Button } from '../components/ui/Button';
import { PageSkeleton } from '../components/ui/Feedback';
import { PetImage } from '../components/ui/PetImage';
import { useAuth } from '../context/AuthContext';
import { useNotifications } from '../context/NotificationContext';
import { useToast } from '../context/ToastContext';
import { AppointmentsPanel } from '../features/health-tools/AppointmentsPanel';
import { PetFormModal, PetProfilesPanel } from '../features/health-tools/PetProfilesPanel';
import { VaccinationCalendarPanel } from '../features/health-tools/VaccinationCalendarPanel';
import { WeightTrackerPanel } from '../features/health-tools/WeightTrackerPanel';
import { petHealthService } from '../services/petHealthService';
import {
  AppointmentRecord,
  PetProfile,
  ReminderPreferences,
  VaccinationRecord,
  WeightEntry,
} from '../types';

type ToolTab = 'vaccinations' | 'appointments' | 'weight' | 'pets';

export default function HealthToolsPage() {
  const { user, loading: authLoading, loginDemo } = useAuth();
  const { refreshNotifications } = useNotifications();
  const { showToast } = useToast();
  const [searchParams, setSearchParams] = useSearchParams();

  const activeTab = (searchParams.get('tab') as ToolTab) || 'vaccinations';

  const [pets, setPets] = useState<PetProfile[]>([]);
  const [activePetId, setActivePetId] = useState<string>('');
  const [vaccinations, setVaccinations] = useState<VaccinationRecord[]>([]);
  const [appointments, setAppointments] = useState<AppointmentRecord[]>([]);
  const [weights, setWeights] = useState<WeightEntry[]>([]);
  const [prefs, setPrefs] = useState<ReminderPreferences>({
    email: true,
    sms: true,
    inApp: true,
    daysBefore: 3,
  });
  const [loadingData, setLoadingData] = useState(true);
  const [petModalOpen, setPetModalOpen] = useState(false);
  const [editingPet, setEditingPet] = useState<PetProfile | null>(null);

  const loadAll = useCallback(async () => {
    setLoadingData(true);
    const [p, v, a, w, rp] = await Promise.all([
      petHealthService.getPets(),
      petHealthService.getVaccinations(),
      petHealthService.getAppointments(),
      petHealthService.getWeights(),
      petHealthService.getReminderPreferences(),
    ]);
    setPets(p);
    setActivePetId((prev) => (prev && p.some((x) => x.id === prev) ? prev : p[0]?.id || ''));
    setVaccinations(v);
    setAppointments(a);
    setWeights(w);
    setPrefs(rp);
    setLoadingData(false);
  }, []);

  useEffect(() => {
    if (user) {
      loadAll();
    }
  }, [user, loadAll]);

  if (authLoading) return <PageSkeleton />;

  if (!user) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-16">
        <div className="rounded-[28px] bg-[#FBF7F2] border border-[#E7DDD3] p-8 sm:p-12 text-center space-y-5">
          <div className="w-16 h-16 rounded-full bg-[#EDE8DE] text-[#6B1F10] flex items-center justify-center mx-auto">
            <Lock className="w-7 h-7" />
          </div>
          <div className="space-y-2">
            <h1 className="text-3xl font-extrabold text-[#1E1512]">
              Sign In to Access Pet Health Tools
            </h1>
            <p className="text-sm sm:text-base text-[#6B5F59]">
              Manage pet profiles, track vaccination calendars, book vet appointments, and chart weight trends securely.
            </p>
          </div>
          <div className="flex flex-wrap justify-center gap-3 pt-2">
            <Button
              size="lg"
              onClick={async () => {
                await loginDemo();
                showToast('Signed in with demo pet parent account.', 'success');
              }}
            >
              One-Click Demo Sign In
            </Button>
            <Link to="/login">
              <Button variant="secondary" size="lg">
                Sign In With Email
              </Button>
            </Link>
          </div>
        </div>
      </div>
    );
  }

  if (loadingData) return <PageSkeleton />;

  const activePet = pets.find((p) => p.id === activePetId) || pets[0];

  const setTab = (tab: ToolTab) => {
    const next = new URLSearchParams(searchParams);
    next.set('tab', tab);
    setSearchParams(next, { replace: true });
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      {/* Header + Pet Switcher */}
      <div className="rounded-[28px] bg-[#FBF7F2] border border-[#E7DDD3] p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        <div className="space-y-1.5">
          <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#6B1F10]">
            Personal Wellness Hub
          </p>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-[#1E1512]">
            Pet Health Tools
          </h1>
          <p className="text-sm text-[#6B5F59]">
            Welcome back, <strong>{user.name}</strong>. Switch pets anytime to view their care records.
          </p>
        </div>

        {/* Pet Switcher */}
        <div className="flex flex-wrap items-center gap-2.5">
          {pets.map((pet) => {
            const active = pet.id === activePet?.id;
            return (
              <button
                key={pet.id}
                type="button"
                onClick={() => setActivePetId(pet.id)}
                className={`inline-flex items-center gap-2.5 rounded-full pl-1.5 pr-4 py-1.5 border text-sm font-bold transition-colors cursor-pointer ${
                  active
                    ? 'bg-[#6B1F10] text-white border-[#6B1F10]'
                    : 'bg-white text-[#1E1512] border-[#E7DDD3] hover:bg-[#EDE8DE]'
                }`}
              >
                <PetImage
                  seed={pet.imageSeed}
                  alt={pet.name}
                  aspectRatio="1/1"
                  className="w-7 h-7 rounded-full"
                />
                <span>{pet.name}</span>
              </button>
            );
          })}
          <button
            type="button"
            onClick={() => {
              setEditingPet(null);
              setPetModalOpen(true);
            }}
            className="inline-flex items-center gap-1.5 rounded-full bg-[#EDE8DE] hover:bg-[#E2DBD0] px-4 py-2 text-xs font-bold text-[#1E1512] cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" /> Add Pet
          </button>
        </div>
      </div>

      {/* Tools Navigation Tabs */}
      <div className="flex flex-wrap gap-2">
        {[
          { key: 'vaccinations' as const, label: 'Vaccination Schedule', icon: CalendarHeart },
          { key: 'appointments' as const, label: 'Vet Appointments', icon: Stethoscope },
          { key: 'weight' as const, label: 'Weight Tracker', icon: Scale },
          { key: 'pets' as const, label: 'Pet Profiles', icon: PawPrint },
        ].map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.key;
          return (
            <button
              key={item.key}
              type="button"
              onClick={() => setTab(item.key)}
              className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-bold transition-colors cursor-pointer ${
                isActive
                  ? 'bg-[#6B1F10] text-white shadow-xs'
                  : 'bg-[#FBF7F2] border border-[#E7DDD3] text-[#1E1512] hover:bg-[#EDE8DE]'
              }`}
            >
              <Icon className="w-4 h-4" />
              {item.label}
            </button>
          );
        })}
      </div>

      {/* Active Panel */}
      {!activePet && activeTab !== 'pets' ? (
        <div className="rounded-[24px] bg-[#FBF7F2] border border-[#E7DDD3] p-10 text-center space-y-3">
          <CalendarDays className="w-8 h-8 text-[#6B1F10] mx-auto" />
          <p className="font-bold text-[#1E1512]">Create a pet profile first</p>
          <Button
            onClick={() => {
              setEditingPet(null);
              setPetModalOpen(true);
            }}
          >
            Add Pet Profile
          </Button>
        </div>
      ) : null}

      {activeTab === 'vaccinations' && activePet ? (
        <VaccinationCalendarPanel
          pet={activePet}
          vaccinations={vaccinations}
          onAddVaccination={async (rec) => {
            const next = await petHealthService.addVaccination(rec);
            setVaccinations(next);
            await refreshNotifications();
            showToast('Vaccine reminder saved!', 'success');
          }}
          onToggleComplete={async (id) => {
            const next = await petHealthService.toggleVaccinationComplete(id);
            setVaccinations(next);
            await refreshNotifications();
            showToast('Vaccination status updated.', 'success');
          }}
          onDeleteVaccination={async (id) => {
            const next = await petHealthService.deleteVaccination(id);
            setVaccinations(next);
            await refreshNotifications();
            showToast('Vaccine reminder removed.', 'info');
          }}
        />
      ) : null}

      {activeTab === 'appointments' && activePet ? (
        <AppointmentsPanel
          pets={pets}
          activePetId={activePet.id}
          appointments={appointments}
          preferences={prefs}
          onSaveAppointment={async (apt) => {
            const next = await petHealthService.saveAppointment(apt);
            setAppointments(next);
            await refreshNotifications();
            showToast(apt.id ? 'Appointment updated.' : 'Vet appointment scheduled!', 'success');
          }}
          onDeleteAppointment={async (id) => {
            const next = await petHealthService.deleteAppointment(id);
            setAppointments(next);
            await refreshNotifications();
            showToast('Appointment cancelled.', 'info');
          }}
          onSavePreferences={async (nextPrefs) => {
            const saved = await petHealthService.saveReminderPreferences(nextPrefs);
            setPrefs(saved);
            showToast('Reminder preferences saved.', 'success');
          }}
        />
      ) : null}

      {activeTab === 'weight' && activePet ? (
        <WeightTrackerPanel
          pet={activePet}
          weights={weights}
          onAddWeight={async (entry) => {
            const next = await petHealthService.addWeight(entry);
            setWeights(next);
            const updatedPets = await petHealthService.getPets();
            setPets(updatedPets);
            showToast('Weight entry logged.', 'success');
          }}
          onDeleteWeight={async (id) => {
            const next = await petHealthService.deleteWeight(id);
            setWeights(next);
            showToast('Weight entry removed.', 'info');
          }}
        />
      ) : null}

      {activeTab === 'pets' ? (
        <PetProfilesPanel
          pets={pets}
          activePetId={activePet?.id || ''}
          onSelectPet={(id) => {
            setActivePetId(id);
            showToast('Switched active pet.', 'info');
          }}
          onAddClick={() => {
            setEditingPet(null);
            setPetModalOpen(true);
          }}
          onEditClick={(pet) => {
            setEditingPet(pet);
            setPetModalOpen(true);
          }}
          onDeletePet={async (id) => {
            const next = await petHealthService.deletePet(id);
            setPets(next);
            if (activePetId === id) setActivePetId(next[0]?.id || '');
            await refreshNotifications();
            showToast('Pet profile deleted.', 'info');
          }}
        />
      ) : null}

      <PetFormModal
        open={petModalOpen}
        editingPet={editingPet}
        onClose={() => setPetModalOpen(false)}
        onSave={async (values) => {
          const next = await petHealthService.savePet(values);
          setPets(next);
          if (!values.id && next.length > 0) {
            setActivePetId(next[next.length - 1].id);
          }
          await refreshNotifications();
          showToast(values.id ? 'Pet profile updated!' : 'Pet profile created!', 'success');
        }}
      />
    </div>
  );
}
