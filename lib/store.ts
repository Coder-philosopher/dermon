// /src/lib/store.ts
import { create } from 'zustand';
import { getDb, initDb } from '../db/sqlite';
import { secureStore } from './secureStore';
import { Patient } from '../types/domain';

interface StoreState {
  isReady: boolean;
  pinSet: boolean;
  authenticated: boolean;
  patients: Patient[];
  currentPatient?: Patient;
  setAuth: (auth: boolean) => void;
  setCurrentPatient: (p?: Patient) => void;
  refreshPatients: () => Promise<void>;
  init: () => Promise<void>;
}

const useStore = create<StoreState>((set, get) => ({
  isReady: false,
  pinSet: false,
  authenticated: false,
  patients: [],

  setAuth: (auth) => set({ authenticated: auth }),
  setCurrentPatient: (p) => set({ currentPatient: p }),

  refreshPatients: async () => {
    const db = await getDb();
    const patients = await db.getAllAsync<Patient>('SELECT * FROM patients');
    set({ patients });
  },

  init: async () => {
    await initDb();
    const savedPin = await secureStore.getItemAsync('doctor_pin');
    set({ pinSet: !!savedPin, isReady: true });
  },
}));

export default useStore;
