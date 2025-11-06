// /src/services/patients.ts
import { queries } from '../db/queries';
import { Patient } from '../types/domain';

export const patients = {
  async getAll(): Promise<Patient[]> {
    return await queries.getAllPatients();
  },

  async getById(id: number): Promise<Patient | null> {
    return await queries.getPatientById(id);
  },

  async create(name: string, age: number, gender: string): Promise<number> {
    return await queries.createPatient(name, age, gender);
  },
};
