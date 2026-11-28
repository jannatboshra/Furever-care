import React, { createContext, useCallback, useContext, useState } from 'react';
import { readStorage, STORAGE_KEYS, writeStorage } from '../services/storage';
import { PetType } from '../types';

interface PetPreferenceContextValue {
  preferredPet: PetType | null;
  setPreferredPet: (pet: PetType | null) => void;
}

const PetPreferenceContext = createContext<PetPreferenceContextValue | undefined>(undefined);

export function PetPreferenceProvider({ children }: { children: React.ReactNode }) {
  const [preferredPet, setPreferredPetState] = useState<PetType | null>(() =>
    readStorage<PetType | null>(STORAGE_KEYS.PREFERRED_PET, null)
  );

  const setPreferredPet = useCallback((pet: PetType | null) => {
    setPreferredPetState(pet);
    writeStorage(STORAGE_KEYS.PREFERRED_PET, pet);
  }, []);

  return (
    <PetPreferenceContext.Provider value={{ preferredPet, setPreferredPet }}>
      {children}
    </PetPreferenceContext.Provider>
  );
}

export function usePetPreference() {
  const ctx = useContext(PetPreferenceContext);
  if (!ctx) throw new Error('usePetPreference must be used within PetPreferenceProvider');
  return ctx;
}
