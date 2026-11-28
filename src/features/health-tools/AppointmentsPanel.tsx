import React, { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { CalendarPlus, Edit3, Mail, MessageSquare, Bell, Trash2, Stethoscope } from 'lucide-react';
import { z } from 'zod';
import { Button } from '../../components/ui/Button';
import { Modal } from '../../components/ui/Modal';
import { formatDateShort, getTodayIso } from '../../lib/format';
import {
  AppointmentRecord,
  PetProfile,
  ReminderChannel,
  ReminderPreferences,
} from '../../types';

const appointmentSchema = z.object({
  petId: z.string().min(1, 'Select a pet'),
  date: z.string().min(4, 'Choose an appointment date'),
  time: z.string().min(2, 'Choose an appointment time'),
  type: z.enum(['Wellness Checkup', 'Vaccination', 'Dental Cleaning', 'Diagnostics', 'Follow-up']),
  vetName: z.string().min(2, 'Enter veterinarian name'),
  notes: z.string().optional(),
});

type AppointmentFormValues = z.infer<typeof appointmentSchema>;

interface AppointmentsPanelProps {
  pets: PetProfile[];
  activePetId: string;
  appointments: AppointmentRecord[];
  preferences: ReminderPreferences;
  onSaveAppointment: (apt: Omit<AppointmentRecord, 'id'> & { id?: string }) => Promise<void>;
  onDeleteAppointment: (id: string) => Promise<void>;
  onSavePreferences: (prefs: ReminderPreferences) => Promise<void>;
}

export function AppointmentsPanel({
  pets,
  activePetId,
  appointments,
  preferences,
  onSaveAppointment,
  onDeleteAppointment,
  onSavePreferences,
}: AppointmentsPanelProps) {
  const [modalOpen, setModalOpen] = useState(false);
  const [editingApt, setEditingApt] = useState<AppointmentRecord | null>(null);
  const [channels, setChannels] = useState<ReminderChannel[]>(['Email', 'In-App']);
  const [prefsState, setPrefsState] = useState<ReminderPreferences>(preferences);
  const [savingPrefs, setSavingPrefs] = useState(false);

  useEffect(() => {
    setPrefsState(preferences);
  }, [preferences]);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<AppointmentFormValues>({
    resolver: zodResolver(appointmentSchema),
    defaultValues: {
      petId: activePetId,
      date: getTodayIso(),
      time: '10:00 AM',
      type: 'Wellness Checkup',
      vetName: 'Dr. Elena Vance',
      notes: '',
    },
  });

  const openCreateModal = () => {
    setEditingApt(null);
    setChannels(['Email', 'In-App']);
    reset({
      petId: activePetId,
      date: getTodayIso(),
      time: '10:00 AM',
      type: 'Wellness Checkup',
      vetName: 'Dr. Elena Vance',
      notes: '',
    });
    setModalOpen(true);
  };

  const openEditModal = (apt: AppointmentRecord) => {
    setEditingApt(apt);
    setChannels(apt.channels);
    reset({
      petId: apt.petId,
      date: apt.date,
      time: apt.time,
      type: apt.type,
      vetName: apt.vetName,
      notes: apt.notes || '',
    });
    setModalOpen(true);
  };

  const onSubmit = async (data: AppointmentFormValues) => {
    await onSaveAppointment({
      id: editingApt?.id,
      petId: data.petId,
      date: data.date,
      time: data.time,
      type: data.type,
      vetName: data.vetName,
      notes: data.notes,
      channels: channels.length > 0 ? channels : ['In-App'],
    });
    setModalOpen(false);
  };

  const petNameMap = new Map(pets.map((p) => [p.id, p.name]));

  return (
    <div className="space-y-8">
      {/* Hero Banner */}
      <div className="rounded-[24px] bg-[#EDE8DE] p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1.5">
          <div className="inline-flex items-center gap-2 text-xs font-bold text-[#6B1F10]">
            <Stethoscope className="w-4 h-4" />
            Clinic Scheduling
          </div>
          <h2 className="text-2xl font-extrabold text-[#1E1512]">Vet Appointments &amp; Reminders</h2>
          <p className="text-sm text-[#6B5F59]">
            Schedule wellness checkups, dental cleanings, or follow-ups and manage how Happy Tails notifies you.
          </p>
        </div>
        <Button onClick={openCreateModal} size="md">
          <CalendarPlus className="w-4 h-4" />
          Add New Appointment
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Upcoming Vet Appointments Table */}
        <div className="lg:col-span-8 rounded-[24px] bg-white border border-[#E7DDD3] overflow-hidden">
          <div className="px-6 py-4 border-b border-[#E7DDD3] flex items-center justify-between">
            <h3 className="text-lg font-extrabold text-[#1E1512]">Upcoming Vet Appointments</h3>
            <span className="text-xs font-semibold text-[#6B5F59] tabular-nums">
              {appointments.length} scheduled
            </span>
          </div>

          {appointments.length === 0 ? (
            <div className="p-10 text-center space-y-3">
              <p className="text-sm text-[#6B5F59]">No appointments booked yet.</p>
              <Button size="sm" onClick={openCreateModal}>
                Book First Appointment
              </Button>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-[#FBF7F2] text-xs font-bold text-[#6B5F59] border-b border-[#E7DDD3]">
                    <th className="py-3 px-5">Pet</th>
                    <th className="py-3 px-4">Date &amp; Time</th>
                    <th className="py-3 px-4">Visit Type</th>
                    <th className="py-3 px-4">Reminders</th>
                    <th className="py-3 px-5 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E7DDD3]/70 text-sm">
                  {appointments.map((apt) => (
                    <tr key={apt.id} className="hover:bg-[#FBF7F2]/60">
                      <td className="py-3.5 px-5 font-bold text-[#1E1512]">
                        {petNameMap.get(apt.petId) || 'Pet'}
                        <span className="block text-xs font-normal text-[#6B5F59]">
                          {apt.vetName}
                        </span>
                      </td>
                      <td className="py-3.5 px-4 tabular-nums text-[#1E1512]">
                        <span className="font-semibold">{formatDateShort(apt.date)}</span>
                        <span className="block text-xs text-[#6B5F59]">{apt.time}</span>
                      </td>
                      <td className="py-3.5 px-4 text-[#1E1512]">
                        <span className="font-medium">{apt.type}</span>
                        {apt.notes ? (
                          <span className="block text-xs text-[#6B5F59] truncate max-w-[160px]">
                            {apt.notes}
                          </span>
                        ) : null}
                      </td>
                      <td className="py-3.5 px-4">
                        <div className="flex flex-wrap gap-1">
                          {apt.channels.map((ch) => (
                            <span
                              key={ch}
                              className="rounded-full bg-[#EDE8DE] px-2.5 py-0.5 text-[11px] font-semibold text-[#1E1512]"
                            >
                              {ch}
                            </span>
                          ))}
                        </div>
                      </td>
                      <td className="py-3.5 px-5 text-right whitespace-nowrap">
                        <button
                          type="button"
                          onClick={() => openEditModal(apt)}
                          aria-label="Edit appointment"
                          className="p-2 rounded-full text-[#1E1512] hover:bg-[#EDE8DE] mr-1"
                        >
                          <Edit3 className="w-4 h-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() => onDeleteAppointment(apt.id)}
                          aria-label="Delete appointment"
                          className="p-2 rounded-full text-[#C23B2E] hover:bg-[#C23B2E]/10"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

        {/* Reminder Preferences Card */}
        <div className="lg:col-span-4 rounded-[24px] bg-[#FBF7F2] border border-[#E7DDD3] p-6 space-y-4">
          <h3 className="text-lg font-extrabold text-[#1E1512]">Reminder Preferences</h3>
          <p className="text-xs text-[#6B5F59]">
            Choose default alert channels for upcoming vaccines and clinic visits.
          </p>

          <div className="space-y-3">
            <label className="flex items-center justify-between rounded-2xl bg-white border border-[#E7DDD3] px-4 py-3 cursor-pointer">
              <span className="inline-flex items-center gap-2.5 text-sm font-semibold text-[#1E1512]">
                <Mail className="w-4 h-4 text-[#6B1F10]" /> Email Alerts
              </span>
              <input
                type="checkbox"
                checked={prefsState.email}
                onChange={(e) => setPrefsState((s) => ({ ...s, email: e.target.checked }))}
                className="w-4 h-4 accent-[#6B1F10]"
              />
            </label>
            <label className="flex items-center justify-between rounded-2xl bg-white border border-[#E7DDD3] px-4 py-3 cursor-pointer">
              <span className="inline-flex items-center gap-2.5 text-sm font-semibold text-[#1E1512]">
                <MessageSquare className="w-4 h-4 text-[#6B1F10]" /> SMS Text Messages
              </span>
              <input
                type="checkbox"
                checked={prefsState.sms}
                onChange={(e) => setPrefsState((s) => ({ ...s, sms: e.target.checked }))}
                className="w-4 h-4 accent-[#6B1F10]"
              />
            </label>
            <label className="flex items-center justify-between rounded-2xl bg-white border border-[#E7DDD3] px-4 py-3 cursor-pointer">
              <span className="inline-flex items-center gap-2.5 text-sm font-semibold text-[#1E1512]">
                <Bell className="w-4 h-4 text-[#6B1F10]" /> In-App Notifications
              </span>
              <input
                type="checkbox"
                checked={prefsState.inApp}
                onChange={(e) => setPrefsState((s) => ({ ...s, inApp: e.target.checked }))}
                className="w-4 h-4 accent-[#6B1F10]"
              />
            </label>
          </div>

          <Button
            variant="primary"
            className="w-full"
            loading={savingPrefs}
            onClick={async () => {
              setSavingPrefs(true);
              await onSavePreferences(prefsState);
              setSavingPrefs(false);
            }}
          >
            Save Preferences
          </Button>
        </div>
      </div>

      {/* Add / Edit Appointment Modal */}
      <Modal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        title={editingApt ? 'Edit Vet Appointment' : 'Add New Appointment'}
      >
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-[#1E1512] mb-1">Pet</label>
              <select
                {...register('petId')}
                className="w-full rounded-2xl border border-[#E7DDD3] bg-[#FBF7F2] px-4 py-2.5 text-sm text-[#1E1512]"
              >
                {pets.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.name} ({p.species})
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs font-bold text-[#1E1512] mb-1">Visit Type</label>
              <select
                {...register('type')}
                className="w-full rounded-2xl border border-[#E7DDD3] bg-[#FBF7F2] px-4 py-2.5 text-sm text-[#1E1512]"
              >
                <option value="Wellness Checkup">Wellness Checkup</option>
                <option value="Vaccination">Vaccination</option>
                <option value="Dental Cleaning">Dental Cleaning</option>
                <option value="Diagnostics">Diagnostics</option>
                <option value="Follow-up">Follow-up</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-bold text-[#1E1512] mb-1">Date</label>
              <input
                type="date"
                {...register('date')}
                className="w-full rounded-2xl border border-[#E7DDD3] bg-[#FBF7F2] px-4 py-2.5 text-sm text-[#1E1512]"
              />
              {errors.date ? <p className="text-xs text-[#C23B2E] mt-1">{errors.date.message}</p> : null}
            </div>
            <div>
              <label className="block text-xs font-bold text-[#1E1512] mb-1">Time</label>
              <select
                {...register('time')}
                className="w-full rounded-2xl border border-[#E7DDD3] bg-[#FBF7F2] px-4 py-2.5 text-sm text-[#1E1512]"
              >
                {['09:00 AM', '10:30 AM', '12:00 PM', '02:15 PM', '04:00 PM', '05:30 PM'].map((t) => (
                  <option key={t} value={t}>
                    {t}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-[#1E1512] mb-1">Veterinarian</label>
            <select
              {...register('vetName')}
              className="w-full rounded-2xl border border-[#E7DDD3] bg-[#FBF7F2] px-4 py-2.5 text-sm text-[#1E1512]"
            >
              <option value="Dr. Elena Vance">Dr. Elena Vance (Canine &amp; General)</option>
              <option value="Dr. Julian Park">Dr. Julian Park (Feline Specialist)</option>
              <option value="Dr. Maya Lin">Dr. Maya Lin (Exotics &amp; Small Mammals)</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-bold text-[#1E1512] mb-1">Notes</label>
            <input
              {...register('notes')}
              placeholder="Symptoms, questions, or fasting reminder"
              className="w-full rounded-2xl border border-[#E7DDD3] bg-[#FBF7F2] px-4 py-2.5 text-sm text-[#1E1512]"
            />
          </div>

          <div>
            <span className="block text-xs font-bold text-[#1E1512] mb-1.5">Reminder Channels</span>
            <div className="flex flex-wrap gap-2">
              {(['Email', 'SMS', 'In-App'] as ReminderChannel[]).map((ch) => {
                const active = channels.includes(ch);
                return (
                  <button
                    key={ch}
                    type="button"
                    onClick={() =>
                      setChannels((prev) =>
                        prev.includes(ch) ? prev.filter((c) => c !== ch) : [...prev, ch]
                      )
                    }
                    className={`px-3.5 py-1.5 rounded-full text-xs font-semibold ${
                      active ? 'bg-[#6B1F10] text-white' : 'bg-[#EDE8DE] text-[#1E1512]'
                    }`}
                  >
                    {ch}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="flex justify-end gap-2.5 pt-2">
            <Button type="button" variant="secondary" onClick={() => setModalOpen(false)}>
              Cancel
            </Button>
            <Button type="submit" loading={isSubmitting}>
              {editingApt ? 'Save Appointment' : 'Schedule Appointment'}
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
