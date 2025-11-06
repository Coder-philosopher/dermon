// /src/services/visits.ts
import { queries } from '../db/queries';
import { Visit } from '../types/domain';

export const visits = {
  async getByPatientId(patientId: number): Promise<Visit[]> {
    return await queries.getVisitsByPatientId(patientId);
  },

  async getLatestByPatientId(patientId: number): Promise<Visit | null> {
    return await queries.getLatestVisitByPatientId(patientId);
  },

  async create(patientId: number, date: string, notes?: string): Promise<number> {
    return await queries.createVisit(patientId, date, notes);
  },
};
