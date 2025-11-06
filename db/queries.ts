// /src/db/queries.ts
import { getDb } from './sqlite';
import { Image, Patient, Prescription, Visit } from '../types/domain';

export const queries = {
  // Patient queries
  async getAllPatients(): Promise<Patient[]> {
    const db = await getDb();
    return await db.getAllAsync<Patient>('SELECT * FROM patients ORDER BY id DESC');
  },

  async getPatientById(id: number): Promise<Patient | null> {
    const db = await getDb();
    return await db.getFirstAsync<Patient>('SELECT * FROM patients WHERE id = ?', [id]);
  },

  async createPatient(name: string, age: number, gender: string): Promise<number> {
    const db = await getDb();
    const result = await db.runAsync('INSERT INTO patients (name, age, gender) VALUES (?, ?, ?)', [name, age, gender]);
    return result.lastInsertRowId;
  },

  // Visit queries
  async getVisitsByPatientId(patientId: number): Promise<Visit[]> {
    const db = await getDb();
    return await db.getAllAsync<Visit>('SELECT * FROM visits WHERE patientId = ? ORDER BY date DESC', [patientId]);
  },

  async createVisit(patientId: number, date: string, notes?: string): Promise<number> {
    const db = await getDb();
    const result = await db.runAsync('INSERT INTO visits (patientId, date, notes) VALUES (?, ?, ?)', [patientId, date, notes || null]);
    return result.lastInsertRowId;
  },

  async getLatestVisitByPatientId(patientId: number): Promise<Visit | null> {
    const db = await getDb();
    return await db.getFirstAsync<Visit>('SELECT * FROM visits WHERE patientId = ? ORDER BY date DESC LIMIT 1', [patientId]);
  },

  // Image queries
  async getImagesByVisitId(visitId: number): Promise<Image[]> {
    const db = await getDb();
    return await db.getAllAsync<Image>('SELECT * FROM images WHERE visitId = ?', [visitId]);
  },

  async getLatestImagesByPatientId(patientId: number, limit: number = 2): Promise<Image[]> {
    const db = await getDb();
    return await db.getAllAsync<Image>(
      `SELECT images.* FROM images 
       JOIN visits ON visits.id = images.visitId 
       WHERE visits.patientId = ? 
       ORDER BY visits.date DESC 
       LIMIT ?`,
      [patientId, limit]
    );
  },

  async createImage(visitId: number, fileUri: string, type: string): Promise<number> {
    const db = await getDb();
    const result = await db.runAsync('INSERT INTO images (visitId, fileUri, type) VALUES (?, ?, ?)', [visitId, fileUri, type]);
    return result.lastInsertRowId;
  },

  // Prescription queries
  async getPrescriptionByVisitId(visitId: number): Promise<Prescription | null> {
    const db = await getDb();
    return await db.getFirstAsync<Prescription>('SELECT * FROM prescriptions WHERE visitId = ?', [visitId]);
  },

  async getLatestPrescriptionByPatientId(patientId: number): Promise<Prescription | null> {
    const db = await getDb();
    return await db.getFirstAsync<Prescription>(
      `SELECT prescriptions.* FROM prescriptions 
       JOIN visits ON visits.id = prescriptions.visitId 
       WHERE visits.patientId = ? 
       ORDER BY visits.date DESC 
       LIMIT 1`,
      [patientId]
    );
  },

  async createPrescription(visitId: number, text: string): Promise<number> {
    const db = await getDb();
    const result = await db.runAsync('INSERT INTO prescriptions (visitId, text) VALUES (?, ?)', [visitId, text]);
    return result.lastInsertRowId;
  },
};
