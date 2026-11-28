import { addDaysIso, delay } from '../lib/format';
import {
  AppointmentRecord,
  PetProfile,
  ReminderPreferences,
  VaccinationRecord,
  WeightEntry,
} from '../types';
import { readStorage, STORAGE_KEYS, writeStorage } from './storage';

const SEED_PETS: PetProfile[] = [
  {
    id: 'pet-barnaby',
    name: 'Barnaby',
    species: 'Dogs',
    breed: 'Golden Retriever',
    birthdate: '2024-03-14',
    weightKg: 26.4,
    imageSeed: 'pet-golden',
  },
  {
    id: 'pet-miso',
    name: 'Miso',
    species: 'Cats',
    breed: 'British Shorthair',
    birthdate: '2023-07-22',
    weightKg: 4.6,
    imageSeed: 'pet-cat',
  },
];

function getSeedVaccinations(): VaccinationRecord[] {
  return [
    {
      id: 'vac-1',
      petId: 'pet-barnaby',
      vaccineName: 'Rabies 3-Year Booster',
      dueDate: addDaysIso(3),
      completed: false,
      note: 'Bring previous clinic tag certificate',
      channels: ['Email', 'In-App'],
    },
    {
      id: 'vac-2',
      petId: 'pet-barnaby',
      vaccineName: 'Bordetella (Kennel Cough)',
      dueDate: addDaysIso(-5),
      completed: false,
      note: 'Needed before autumn boarding stay',
      channels: ['Email', 'SMS', 'In-App'],
    },
    {
      id: 'vac-3',
      petId: 'pet-barnaby',
      vaccineName: 'DHPP Annual Core',
      dueDate: addDaysIso(14),
      completed: false,
      note: 'Combine with routine heartworm test',
      channels: ['Email', 'In-App'],
    },
    {
      id: 'vac-4',
      petId: 'pet-miso',
      vaccineName: 'FVRCP Core Booster',
      dueDate: addDaysIso(5),
      completed: false,
      note: 'Use quiet feline entrance',
      channels: ['In-App'],
    },
    {
      id: 'vac-5',
      petId: 'pet-miso',
      vaccineName: 'Feline Leukemia Screening',
      dueDate: addDaysIso(-12),
      completed: true,
      note: 'Cleared negative',
      channels: ['Email'],
    },
  ];
}

function getSeedAppointments(): AppointmentRecord[] {
  return [
    {
      id: 'apt-1',
      petId: 'pet-barnaby',
      date: addDaysIso(3),
      time: '10:30 AM',
      type: 'Vaccination',
      vetName: 'Dr. Elena Vance',
      notes: 'Rabies + Bordetella catch-up',
      channels: ['Email', 'SMS', 'In-App'],
    },
    {
      id: 'apt-2',
      petId: 'pet-miso',
      date: addDaysIso(9),
      time: '02:15 PM',
      type: 'Wellness Checkup',
      vetName: 'Dr. Julian Park',
      notes: 'Annual weight & dental check',
      channels: ['Email', 'In-App'],
    },
  ];
}

function getSeedWeights(): WeightEntry[] {
  return [
    { id: 'w-1', petId: 'pet-barnaby', date: addDaysIso(-120), weightKg: 23.8, note: '6-month check' },
    { id: 'w-2', petId: 'pet-barnaby', date: addDaysIso(-90), weightKg: 24.7 },
    { id: 'w-3', petId: 'pet-barnaby', date: addDaysIso(-60), weightKg: 25.5 },
    { id: 'w-4', petId: 'pet-barnaby', date: addDaysIso(-30), weightKg: 26.1 },
    { id: 'w-5', petId: 'pet-barnaby', date: addDaysIso(-2), weightKg: 26.4, note: 'Steady lean build' },
    { id: 'w-6', petId: 'pet-miso', date: addDaysIso(-90), weightKg: 4.3 },
    { id: 'w-7', petId: 'pet-miso', date: addDaysIso(-45), weightKg: 4.5 },
    { id: 'w-8', petId: 'pet-miso', date: addDaysIso(-5), weightKg: 4.6, note: 'Ideal indoor weight' },
  ];
}

const DEFAULT_PREFS: ReminderPreferences = {
  email: true,
  sms: true,
  inApp: true,
  daysBefore: 3,
};

function ensureSeeded<T>(key: string, seedFn: () => T): T {
  const existing = localStorage.getItem(key);
  if (!existing) {
    const val = seedFn();
    writeStorage(key, val);
    return val;
  }
  return readStorage<T>(key, seedFn());
}

export const petHealthService = {
  async getPets(): Promise<PetProfile[]> {
    await delay(100);
    return ensureSeeded(STORAGE_KEYS.PETS, () => SEED_PETS);
  },

  async savePet(pet: Omit<PetProfile, 'id'> & { id?: string }): Promise<PetProfile[]> {
    await delay(120);
    const pets = ensureSeeded(STORAGE_KEYS.PETS, () => SEED_PETS);
    let next: PetProfile[];
    if (pet.id) {
      next = pets.map((p) => (p.id === pet.id ? (pet as PetProfile) : p));
    } else {
      const created: PetProfile = {
        ...pet,
        id: `pet-${Date.now()}`,
      };
      next = [...pets, created];
    }
    writeStorage(STORAGE_KEYS.PETS, next);
    return next;
  },

  async deletePet(petId: string): Promise<PetProfile[]> {
    await delay(120);
    const pets = ensureSeeded(STORAGE_KEYS.PETS, () => SEED_PETS).filter((p) => p.id !== petId);
    writeStorage(STORAGE_KEYS.PETS, pets);
    return pets;
  },

  async getVaccinations(): Promise<VaccinationRecord[]> {
    await delay(100);
    return ensureSeeded(STORAGE_KEYS.VACCINATIONS, getSeedVaccinations);
  },

  async addVaccination(record: Omit<VaccinationRecord, 'id'>): Promise<VaccinationRecord[]> {
    await delay(120);
    const items = ensureSeeded(STORAGE_KEYS.VACCINATIONS, getSeedVaccinations);
    const next = [...items, { ...record, id: `vac-${Date.now()}` }];
    writeStorage(STORAGE_KEYS.VACCINATIONS, next);
    return next;
  },

  async toggleVaccinationComplete(id: string): Promise<VaccinationRecord[]> {
    await delay(90);
    const items = ensureSeeded(STORAGE_KEYS.VACCINATIONS, getSeedVaccinations);
    const next = items.map((v) => (v.id === id ? { ...v, completed: !v.completed } : v));
    writeStorage(STORAGE_KEYS.VACCINATIONS, next);
    return next;
  },

  async deleteVaccination(id: string): Promise<VaccinationRecord[]> {
    await delay(90);
    const items = ensureSeeded(STORAGE_KEYS.VACCINATIONS, getSeedVaccinations).filter((v) => v.id !== id);
    writeStorage(STORAGE_KEYS.VACCINATIONS, items);
    return items;
  },

  async getAppointments(): Promise<AppointmentRecord[]> {
    await delay(100);
    return ensureSeeded(STORAGE_KEYS.APPOINTMENTS, getSeedAppointments);
  },

  async saveAppointment(apt: Omit<AppointmentRecord, 'id'> & { id?: string }): Promise<AppointmentRecord[]> {
    await delay(130);
    const items = ensureSeeded(STORAGE_KEYS.APPOINTMENTS, getSeedAppointments);
    let next: AppointmentRecord[];
    if (apt.id) {
      next = items.map((a) => (a.id === apt.id ? (apt as AppointmentRecord) : a));
    } else {
      next = [...items, { ...apt, id: `apt-${Date.now()}` }];
    }
    writeStorage(STORAGE_KEYS.APPOINTMENTS, next);
    return next;
  },

  async deleteAppointment(id: string): Promise<AppointmentRecord[]> {
    await delay(100);
    const items = ensureSeeded(STORAGE_KEYS.APPOINTMENTS, getSeedAppointments).filter((a) => a.id !== id);
    writeStorage(STORAGE_KEYS.APPOINTMENTS, items);
    return items;
  },

  async getWeights(): Promise<WeightEntry[]> {
    await delay(100);
    return ensureSeeded(STORAGE_KEYS.WEIGHTS, getSeedWeights);
  },

  async addWeight(entry: Omit<WeightEntry, 'id'>): Promise<WeightEntry[]> {
    await delay(110);
    const items = ensureSeeded(STORAGE_KEYS.WEIGHTS, getSeedWeights);
    const next = [...items, { ...entry, id: `w-${Date.now()}` }].sort((a, b) =>
      a.date.localeCompare(b.date)
    );
    writeStorage(STORAGE_KEYS.WEIGHTS, next);
    // Also sync latest pet weight if newest
    const pets = ensureSeeded(STORAGE_KEYS.PETS, () => SEED_PETS);
    const updatedPets = pets.map((p) => (p.id === entry.petId ? { ...p, weightKg: entry.weightKg } : p));
    writeStorage(STORAGE_KEYS.PETS, updatedPets);
    return next;
  },

  async deleteWeight(id: string): Promise<WeightEntry[]> {
    await delay(90);
    const items = ensureSeeded(STORAGE_KEYS.WEIGHTS, getSeedWeights).filter((w) => w.id !== id);
    writeStorage(STORAGE_KEYS.WEIGHTS, items);
    return items;
  },

  async getReminderPreferences(): Promise<ReminderPreferences> {
    await delay(80);
    return ensureSeeded(STORAGE_KEYS.REMINDER_PREFS, () => DEFAULT_PREFS);
  },

  async saveReminderPreferences(prefs: ReminderPreferences): Promise<ReminderPreferences> {
    await delay(120);
    writeStorage(STORAGE_KEYS.REMINDER_PREFS, prefs);
    return prefs;
  },
};
