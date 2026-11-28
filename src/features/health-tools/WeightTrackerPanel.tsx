import React, { useMemo } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Scale, Trash2, TrendingUp } from 'lucide-react';
import {
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { z } from 'zod';
import { Button } from '../../components/ui/Button';
import { formatDateShort, getTodayIso } from '../../lib/format';
import { PetProfile, WeightEntry } from '../../types';

const weightSchema = z.object({
  date: z.string().min(4, 'Select a date'),
  weightKg: z.coerce.number().positive('Weight must be positive'),
  note: z.string().optional(),
});

type WeightFormValues = z.infer<typeof weightSchema>;

interface WeightTrackerPanelProps {
  pet: PetProfile;
  weights: WeightEntry[];
  onAddWeight: (entry: Omit<WeightEntry, 'id'>) => Promise<void>;
  onDeleteWeight: (id: string) => Promise<void>;
}

function getHealthyRangeHint(pet: PetProfile): string {
  if (pet.species === 'Cats') return 'Typical adult indoor cat range: 3.6 – 5.5 kg (breed dependent).';
  if (pet.species === 'Dogs') return 'Healthy lean dogs show an easy-to-feel ribcage and gentle waist tuck.';
  if (pet.species === 'Small Mammals') return 'Sudden 5% weekly drops in rabbits or guinea pigs warrant a vet check.';
  return 'Consistent gradual curves are healthier than sharp spikes or sudden drops.';
}

export function WeightTrackerPanel({
  pet,
  weights,
  onAddWeight,
  onDeleteWeight,
}: WeightTrackerPanelProps) {
  const petWeights = useMemo(
    () =>
      weights
        .filter((w) => w.petId === pet.id)
        .sort((a, b) => a.date.localeCompare(b.date)),
    [weights, pet.id]
  );

  const chartData = petWeights.map((w) => ({
    label: formatDateShort(w.date),
    weight: w.weightKg,
  }));

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<WeightFormValues>({
    resolver: zodResolver(weightSchema) as never,
    defaultValues: {
      date: getTodayIso(),
      weightKg: pet.weightKg,
      note: '',
    },
  });

  const onSubmit = async (data: WeightFormValues) => {
    await onAddWeight({
      petId: pet.id,
      date: data.date,
      weightKg: Number(data.weightKg),
      note: data.note,
    });
    reset({ date: getTodayIso(), weightKg: Number(data.weightKg), note: '' });
  };

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Weight Line Chart */}
        <div className="lg:col-span-8 rounded-[24px] bg-white border border-[#E7DDD3] p-6 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-xl font-extrabold text-[#1E1512] flex items-center gap-2">
                <TrendingUp className="w-5 h-5 text-[#6B1F10]" />
                {pet.name}’s Weight Over Time
              </h2>
              <p className="text-xs text-[#6B5F59] mt-0.5">{getHealthyRangeHint(pet)}</p>
            </div>
            <span className="rounded-full bg-[#EDE8DE] px-4 py-1.5 text-sm font-extrabold text-[#6B1F10] tabular-nums">
              Latest: {pet.weightKg} kg
            </span>
          </div>

          {chartData.length === 0 ? (
            <div className="h-64 flex items-center justify-center rounded-2xl bg-[#FBF7F2] text-sm text-[#6B5F59]">
              Log your first weight entry to view {pet.name}’s growth trend.
            </div>
          ) : (
            <div className="h-72 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={chartData} margin={{ top: 10, right: 16, left: -12, bottom: 5 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#E7DDD3" />
                  <XAxis dataKey="label" tick={{ fill: '#6B5F59', fontSize: 12 }} />
                  <YAxis
                    tick={{ fill: '#6B5F59', fontSize: 12 }}
                    domain={['auto', 'auto']}
                    unit=" kg"
                  />
                  <Tooltip
                    contentStyle={{
                      borderRadius: '16px',
                      border: '1px solid #E7DDD3',
                      backgroundColor: '#FFFFFF',
                      fontSize: '12px',
                    }}
                  />
                  <Line
                    type="monotone"
                    dataKey="weight"
                    name="Weight (kg)"
                    stroke="#6B1F10"
                    strokeWidth={3}
                    dot={{ r: 5, fill: '#C8501E', strokeWidth: 2, stroke: '#FFFFFF' }}
                    activeDot={{ r: 7 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          )}
        </div>

        {/* Add Weight Entry Form */}
        <form
          onSubmit={handleSubmit(onSubmit)}
          className="lg:col-span-4 rounded-[24px] bg-[#FBF7F2] border border-[#E7DDD3] p-6 space-y-4"
        >
          <h3 className="text-lg font-extrabold text-[#1E1512] flex items-center gap-2">
            <Scale className="w-5 h-5 text-[#6B1F10]" />
            Log Weight Entry
          </h3>
          <div>
            <label className="block text-xs font-bold text-[#1E1512] mb-1">Date</label>
            <input
              type="date"
              {...register('date')}
              className="w-full rounded-2xl border border-[#E7DDD3] bg-white px-4 py-2.5 text-sm text-[#1E1512]"
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-[#1E1512] mb-1">Weight (kg)</label>
            <input
              type="number"
              step="0.1"
              {...register('weightKg')}
              className="w-full rounded-2xl border border-[#E7DDD3] bg-white px-4 py-2.5 text-sm text-[#1E1512]"
            />
            {errors.weightKg ? (
              <p className="text-xs text-[#C23B2E] mt-1">{errors.weightKg.message}</p>
            ) : null}
          </div>
          <div>
            <label className="block text-xs font-bold text-[#1E1512] mb-1">Note (optional)</label>
            <input
              {...register('note')}
              placeholder="e.g., After morning walk"
              className="w-full rounded-2xl border border-[#E7DDD3] bg-white px-4 py-2.5 text-sm text-[#1E1512]"
            />
          </div>
          <Button type="submit" loading={isSubmitting} className="w-full">
            Save Weight Entry
          </Button>
        </form>
      </div>

      {/* Entry History List */}
      <div className="rounded-[24px] bg-white border border-[#E7DDD3] p-6 space-y-3">
        <h3 className="text-base font-extrabold text-[#1E1512]">Weight History</h3>
        {petWeights.length === 0 ? (
          <p className="text-sm text-[#6B5F59]">No weight entries logged for {pet.name} yet.</p>
        ) : (
          <div className="divide-y divide-[#E7DDD3]/70">
            {[...petWeights].reverse().map((entry) => (
              <div key={entry.id} className="py-3 flex items-center justify-between gap-4 text-sm">
                <div>
                  <span className="font-bold text-[#1E1512] tabular-nums">
                    {entry.weightKg} kg
                  </span>
                  <span className="text-[#6B5F59] ml-3 tabular-nums">
                    {formatDateShort(entry.date)}
                  </span>
                  {entry.note ? <span className="text-xs text-[#6B5F59] ml-3">· {entry.note}</span> : null}
                </div>
                <button
                  type="button"
                  onClick={() => onDeleteWeight(entry.id)}
                  aria-label="Delete weight entry"
                  className="p-2 rounded-full text-[#6B5F59] hover:text-[#C23B2E] hover:bg-[#FBF7F2]"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
