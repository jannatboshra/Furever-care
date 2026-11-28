import React, { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Edit3, PawPrint, Plus, Trash2 } from 'lucide-react';
import { z } from 'zod';
import { Button } from '../../components/ui/Button';
import { Modal } from '../../components/ui/Modal';
import { PetImage } from '../../components/ui/PetImage';
import { ALL_PET_TYPES } from '../../data/accessories';
import { formatDateShort } from '../../lib/format';
import { PetProfile, PetType } from '../../types';

const petSchema = z.object({
  name: z.string().min(1, 'Pet name is required'),
  species: z.string().min(1, 'Select species'),
  breed: z.string().min(1, 'Breed is required'),
  birthdate: z.string().min(4, 'Birthdate is required'),
  weightKg: z.coerce.number().positive('Weight must be greater than 0'),
  imageSeed: z.string().min(1),
});

type PetFormValues = z.infer<typeof petSchema>;

interface PetFormModalProps {
  open: boolean;
  editingPet: PetProfile | null;
  onClose: () => void;
  onSave: (values: Omit<PetProfile, 'id'> & { id?: string }) => Promise<void>;
}

const PHOTO_PRESETS = [
  { label: 'Golden Retriever', seed: 'pet-golden' },
  { label: 'British Shorthair', seed: 'pet-cat' },
  { label: 'Bunny / Small Pet', seed: 'combo-rabbit' },
  { label: 'Bird Companion', seed: 'combo-bird' },
  { label: 'Tortoise', seed: 'combo-tortoise' },
  { label: 'Aquarium Fish', seed: 'combo-fish' },
];

export function PetFormModal({ open, editingPet, onClose, onSave }: PetFormModalProps) {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<PetFormValues>({
    resolver: zodResolver(petSchema) as never,
    defaultValues: {
      name: '',
      species: 'Dogs',
      breed: '',
      birthdate: '2024-01-15',
      weightKg: 10,
      imageSeed: 'pet-golden',
    },
  });

  useEffect(() => {
    if (editingPet) {
      reset({
        name: editingPet.name,
        species: editingPet.species,
        breed: editingPet.breed,
        birthdate: editingPet.birthdate,
        weightKg: editingPet.weightKg,
        imageSeed: editingPet.imageSeed,
      });
    } else {
      reset({
        name: '',
        species: 'Dogs',
        breed: '',
        birthdate: '2024-01-15',
        weightKg: 10,
        imageSeed: 'pet-golden',
      });
    }
  }, [editingPet, open, reset]);

  const submit = async (data: PetFormValues) => {
    await onSave({
      id: editingPet?.id,
      name: data.name,
      species: data.species as PetType,
      breed: data.breed,
      birthdate: data.birthdate,
      weightKg: Number(data.weightKg),
      imageSeed: data.imageSeed,
    });
    onClose();
  };

  return (
    <Modal
      open={open}
      onClose={onClose}
      title={editingPet ? `Edit ${editingPet.name}` : 'Add Pet Profile'}
    >
      <form onSubmit={handleSubmit(submit)} className="space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-bold text-[#1E1512] mb-1">Pet Name</label>
            <input
              {...register('name')}
              placeholder="e.g., Barnaby"
              className="w-full rounded-2xl border border-[#E7DDD3] bg-[#FBF7F2] px-4 py-2.5 text-sm text-[#1E1512]"
            />
            {errors.name ? <p className="text-xs text-[#C23B2E] mt-1">{errors.name.message}</p> : null}
          </div>
          <div>
            <label className="block text-xs font-bold text-[#1E1512] mb-1">Species</label>
            <select
              {...register('species')}
              className="w-full rounded-2xl border border-[#E7DDD3] bg-[#FBF7F2] px-4 py-2.5 text-sm text-[#1E1512]"
            >
              {ALL_PET_TYPES.map((t) => (
                <option key={t} value={t}>
                  {t}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-xs font-bold text-[#1E1512] mb-1">Breed</label>
            <input
              {...register('breed')}
              placeholder="e.g., Golden Retriever"
              className="w-full rounded-2xl border border-[#E7DDD3] bg-[#FBF7F2] px-4 py-2.5 text-sm text-[#1E1512]"
            />
            {errors.breed ? <p className="text-xs text-[#C23B2E] mt-1">{errors.breed.message}</p> : null}
          </div>
          <div>
            <label className="block text-xs font-bold text-[#1E1512] mb-1">Birthdate</label>
            <input
              type="date"
              {...register('birthdate')}
              className="w-full rounded-2xl border border-[#E7DDD3] bg-[#FBF7F2] px-4 py-2.5 text-sm text-[#1E1512]"
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-[#1E1512] mb-1">Current Weight (kg)</label>
            <input
              type="number"
              step="0.1"
              {...register('weightKg')}
              className="w-full rounded-2xl border border-[#E7DDD3] bg-[#FBF7F2] px-4 py-2.5 text-sm text-[#1E1512]"
            />
            {errors.weightKg ? <p className="text-xs text-[#C23B2E] mt-1">{errors.weightKg.message}</p> : null}
          </div>
          <div>
            <label className="block text-xs font-bold text-[#1E1512] mb-1">Portrait Style</label>
            <select
              {...register('imageSeed')}
              className="w-full rounded-2xl border border-[#E7DDD3] bg-[#FBF7F2] px-4 py-2.5 text-sm text-[#1E1512]"
            >
              {PHOTO_PRESETS.map((p) => (
                <option key={p.seed} value={p.seed}>
                  {p.label}
                </option>
              ))}
            </select>
          </div>
        </div>
        <div className="flex justify-end gap-2.5 pt-2">
          <Button type="button" variant="secondary" onClick={onClose}>
            Cancel
          </Button>
          <Button type="submit" loading={isSubmitting}>
            {editingPet ? 'Save Changes' : 'Create Pet Profile'}
          </Button>
        </div>
      </form>
    </Modal>
  );
}

interface PetProfilesPanelProps {
  pets: PetProfile[];
  activePetId: string;
  onSelectPet: (id: string) => void;
  onAddClick: () => void;
  onEditClick: (pet: PetProfile) => void;
  onDeletePet: (id: string) => void;
}

export function PetProfilesPanel({
  pets,
  activePetId,
  onSelectPet,
  onAddClick,
  onEditClick,
  onDeletePet,
}: PetProfilesPanelProps) {
  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-extrabold text-[#1E1512]">Your Pet Family</h2>
          <p className="text-sm text-[#6B5F59]">
            Select any companion to sync vaccination schedules, vet visits, and weight logs.
          </p>
        </div>
        <Button onClick={onAddClick}>
          <Plus className="w-4 h-4" />
          Add New Pet
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {pets.map((pet) => {
          const isSelected = pet.id === activePetId;
          return (
            <div
              key={pet.id}
              onClick={() => onSelectPet(pet.id)}
              className={`rounded-[24px] p-5 border transition-all cursor-pointer ${
                isSelected
                  ? 'bg-[#FBF7F2] border-[#6B1F10] shadow-[var(--shadow-card)]'
                  : 'bg-white border-[#E7DDD3] hover:bg-[#FBF7F2]'
              }`}
            >
              <div className="flex items-start gap-4">
                <PetImage
                  seed={pet.imageSeed}
                  alt={pet.name}
                  aspectRatio="1/1"
                  className="w-20 h-20 rounded-[18px] shrink-0"
                />
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="text-lg font-extrabold text-[#1E1512] truncate">{pet.name}</h3>
                    {isSelected ? (
                      <span className="rounded-full bg-[#6B1F10] text-white px-2.5 py-0.5 text-[11px] font-bold">
                        Active
                      </span>
                    ) : null}
                  </div>
                  <p className="text-xs font-semibold text-[#6B1F10] mt-0.5">
                    {pet.species} · {pet.breed}
                  </p>
                  <div className="text-xs text-[#6B5F59] mt-2 space-y-0.5 tabular-nums">
                    <p>Born: {formatDateShort(pet.birthdate)}</p>
                    <p>Weight: {pet.weightKg} kg</p>
                  </div>
                </div>
              </div>

              <div
                className="flex items-center justify-end gap-2 mt-4 pt-3 border-t border-[#E7DDD3]"
                onClick={(e) => e.stopPropagation()}
              >
                <button
                  type="button"
                  onClick={() => onEditClick(pet)}
                  className="inline-flex items-center gap-1 rounded-full bg-[#EDE8DE] px-3 py-1.5 text-xs font-semibold text-[#1E1512] hover:bg-[#E2DBD0]"
                >
                  <Edit3 className="w-3.5 h-3.5" /> Edit
                </button>
                <button
                  type="button"
                  onClick={() => onDeletePet(pet.id)}
                  className="inline-flex items-center gap-1 rounded-full bg-white border border-[#E7DDD3] px-3 py-1.5 text-xs font-semibold text-[#C23B2E] hover:bg-[#C23B2E]/10"
                >
                  <Trash2 className="w-3.5 h-3.5" /> Remove
                </button>
              </div>
            </div>
          );
        })}
        {pets.length === 0 ? (
          <div className="col-span-full rounded-[24px] bg-[#FBF7F2] border border-[#E7DDD3] p-10 text-center space-y-3">
            <PawPrint className="w-8 h-8 text-[#6B1F10] mx-auto" />
            <p className="font-bold text-[#1E1512]">No pets added yet</p>
            <Button onClick={onAddClick} size="sm">
              Add Your First Pet
            </Button>
          </div>
        ) : null}
      </div>
    </div>
  );
}
