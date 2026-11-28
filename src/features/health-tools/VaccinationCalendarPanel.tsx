import React, { useMemo, useState } from 'react';
import { DayPicker } from 'react-day-picker';
import 'react-day-picker/style.css';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { AlertCircle, BellRing, CalendarCheck2, CheckCircle2, Trash2 } from 'lucide-react';
import { z } from 'zod';
import { Button } from '../../components/ui/Button';
import { formatDateShort, getTodayIso } from '../../lib/format';
import { PetProfile, ReminderChannel, VaccinationRecord } from '../../types';

const vaccineSchema = z.object({
  vaccineName: z.string().min(2, 'Enter a vaccine name'),
  dueDate: z.string().min(4, 'Select a due date'),
  note: z.string().optional(),
});

type VaccineFormValues = z.infer<typeof vaccineSchema>;

interface VaccinationCalendarPanelProps {
  pet: PetProfile;
  vaccinations: VaccinationRecord[];
  onAddVaccination: (record: Omit<VaccinationRecord, 'id'>) => Promise<void>;
  onToggleComplete: (id: string) => Promise<void>;
  onDeleteVaccination: (id: string) => Promise<void>;
}

export function VaccinationCalendarPanel({
  pet,
  vaccinations,
  onAddVaccination,
  onToggleComplete,
  onDeleteVaccination,
}: VaccinationCalendarPanelProps) {
  const [selectedDay, setSelectedDay] = useState<Date | undefined>(new Date());
  const [channels, setChannels] = useState<ReminderChannel[]>(['Email', 'In-App']);

  const todayIso = getTodayIso();

  const petVaccines = useMemo(
    () =>
      vaccinations
        .filter((v) => v.petId === pet.id)
        .sort((a, b) => a.dueDate.localeCompare(b.dueDate)),
    [vaccinations, pet.id]
  );

  const missedVaccines = petVaccines.filter((v) => !v.completed && v.dueDate < todayIso);
  const upcomingVaccines = petVaccines.filter((v) => !v.completed && v.dueDate >= todayIso);
  const completedVaccines = petVaccines.filter((v) => v.completed);

  const missedDates = missedVaccines.map((v) => new Date(v.dueDate + 'T00:00:00'));
  const upcomingDates = upcomingVaccines.map((v) => new Date(v.dueDate + 'T00:00:00'));
  const completedDates = completedVaccines.map((v) => new Date(v.dueDate + 'T00:00:00'));

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<VaccineFormValues>({
    resolver: zodResolver(vaccineSchema),
    defaultValues: {
      vaccineName: '',
      dueDate: todayIso,
      note: '',
    },
  });

  const toggleChannel = (ch: ReminderChannel) => {
    setChannels((prev) => (prev.includes(ch) ? prev.filter((c) => c !== ch) : [...prev, ch]));
  };

  const onSubmit = async (data: VaccineFormValues) => {
    await onAddVaccination({
      petId: pet.id,
      vaccineName: data.vaccineName,
      dueDate: data.dueDate,
      note: data.note,
      completed: false,
      channels: channels.length > 0 ? channels : ['In-App'],
    });
    reset({ vaccineName: '', dueDate: todayIso, note: '' });
  };

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Monthly Calendar */}
        <div className="lg:col-span-5 rounded-[24px] bg-white border border-[#E7DDD3] p-5 sm:p-6">
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-lg font-extrabold text-[#1E1512]">
              {pet.name}’s Vaccine Calendar
            </h2>
          </div>

          <div className="flex justify-center">
            <DayPicker
              mode="single"
              selected={selectedDay}
              onSelect={setSelectedDay}
              className="rdp-happy"
              modifiers={{
                missed: missedDates,
                upcoming: upcomingDates,
                done: completedDates,
              }}
              modifiersStyles={{
                missed: { backgroundColor: '#C23B2E', color: '#FFFFFF', fontWeight: 700 },
                upcoming: { backgroundColor: '#E3A867', color: '#1E1512', fontWeight: 700 },
                done: { backgroundColor: '#2F7D4F', color: '#FFFFFF', fontWeight: 700 },
              }}
            />
          </div>

          <div className="flex flex-wrap items-center justify-center gap-4 pt-3 mt-3 border-t border-[#E7DDD3] text-xs font-medium text-[#6B5F59]">
            <span className="inline-flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-[#C23B2E]" /> Missed
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-[#E3A867]" /> Upcoming
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-[#2F7D4F]" /> Completed
            </span>
          </div>
        </div>

        {/* Reminders & Alerts Side Panel */}
        <div className="lg:col-span-7 space-y-5">
          <div className="rounded-[24px] bg-[#FBF7F2] border border-[#E7DDD3] p-6 space-y-4">
            <div className="flex items-center justify-between gap-2">
              <h2 className="text-lg font-extrabold text-[#1E1512] flex items-center gap-2">
                <BellRing className="w-5 h-5 text-[#6B1F10]" />
                Reminders &amp; Alerts
              </h2>
              <span className="text-xs font-semibold text-[#6B5F59] tabular-nums">
                {missedVaccines.length} missed · {upcomingVaccines.length} upcoming
              </span>
            </div>

            {petVaccines.length === 0 ? (
              <p className="text-sm text-[#6B5F59] py-4">
                No vaccinations scheduled for {pet.name} yet. Add one below!
              </p>
            ) : (
              <div className="space-y-3">
                {petVaccines.map((vac) => {
                  const isMissed = !vac.completed && vac.dueDate < todayIso;
                  return (
                    <div
                      key={vac.id}
                      className="rounded-[18px] bg-white border border-[#E7DDD3] p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                    >
                      <div className="space-y-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <span
                            className={`text-sm font-bold ${
                              vac.completed ? 'line-through text-[#6B5F59]' : 'text-[#1E1512]'
                            }`}
                          >
                            {vac.vaccineName}
                          </span>
                          {isMissed ? (
                            <span className="inline-flex items-center gap-1 rounded-full bg-[#C23B2E] text-white px-2.5 py-0.5 text-[11px] font-bold">
                              <AlertCircle className="w-3 h-3" /> Missed
                            </span>
                          ) : vac.completed ? (
                            <span className="inline-flex items-center gap-1 rounded-full bg-[#2F7D4F]/15 text-[#2F7D4F] px-2.5 py-0.5 text-[11px] font-bold">
                              <CheckCircle2 className="w-3 h-3" /> Completed
                            </span>
                          ) : (
                            <span className="inline-flex items-center gap-1 rounded-full bg-[#E3A867]/25 text-[#8A2A14] px-2.5 py-0.5 text-[11px] font-bold">
                              Upcoming
                            </span>
                          )}
                        </div>
                        <p className="text-xs text-[#6B5F59] tabular-nums">
                          Due: {formatDateShort(vac.dueDate)} · Channels: {vac.channels.join(', ')}
                        </p>
                        {vac.note ? <p className="text-xs text-[#6B5F59]">{vac.note}</p> : null}
                      </div>

                      <div className="flex items-center gap-2 shrink-0">
                        <button
                          type="button"
                          onClick={() => onToggleComplete(vac.id)}
                          className={`rounded-full px-3 py-1.5 text-xs font-semibold transition-colors ${
                            vac.completed
                              ? 'bg-[#EDE8DE] text-[#1E1512]'
                              : 'bg-[#2F7D4F] text-white hover:bg-[#25663F]'
                          }`}
                        >
                          {vac.completed ? 'Undo' : 'Mark Done'}
                        </button>
                        <button
                          type="button"
                          onClick={() => onDeleteVaccination(vac.id)}
                          aria-label={`Delete ${vac.vaccineName}`}
                          className="p-2 rounded-full text-[#6B5F59] hover:text-[#C23B2E] hover:bg-[#FBF7F2]"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          {/* Set Vaccine Reminder Form */}
          <form
            onSubmit={handleSubmit(onSubmit)}
            className="rounded-[24px] bg-white border border-[#E7DDD3] p-6 space-y-4"
          >
            <h3 className="text-lg font-extrabold text-[#1E1512] flex items-center gap-2">
              <CalendarCheck2 className="w-5 h-5 text-[#6B1F10]" />
              Set Vaccine Reminder for {pet.name}
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-[#1E1512] mb-1">Vaccine Name</label>
                <input
                  {...register('vaccineName')}
                  placeholder="e.g., Leptospirosis Booster"
                  className="w-full rounded-2xl border border-[#E7DDD3] bg-[#FBF7F2] px-4 py-2.5 text-sm text-[#1E1512]"
                />
                {errors.vaccineName ? (
                  <p className="text-xs text-[#C23B2E] mt-1">{errors.vaccineName.message}</p>
                ) : null}
              </div>
              <div>
                <label className="block text-xs font-bold text-[#1E1512] mb-1">Due Date</label>
                <input
                  type="date"
                  {...register('dueDate')}
                  className="w-full rounded-2xl border border-[#E7DDD3] bg-[#FBF7F2] px-4 py-2.5 text-sm text-[#1E1512]"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-[#1E1512] mb-1">Clinic Note (optional)</label>
              <input
                {...register('note')}
                placeholder="e.g., Bring previous vaccine certificate"
                className="w-full rounded-2xl border border-[#E7DDD3] bg-[#FBF7F2] px-4 py-2.5 text-sm text-[#1E1512]"
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-xs font-bold text-[#1E1512] mr-1">Reminder Channels:</span>
                {(['Email', 'SMS', 'In-App'] as ReminderChannel[]).map((ch) => {
                  const active = channels.includes(ch);
                  return (
                    <button
                      key={ch}
                      type="button"
                      onClick={() => toggleChannel(ch)}
                      className={`px-3 py-1 rounded-full text-xs font-semibold transition-colors ${
                        active
                          ? 'bg-[#6B1F10] text-white'
                          : 'bg-[#EDE8DE] text-[#1E1512]'
                      }`}
                    >
                      {ch}
                    </button>
                  );
                })}
              </div>
              <Button type="submit" loading={isSubmitting}>
                Save Vaccine Reminder
              </Button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
