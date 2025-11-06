export interface Patient {
  id: number;
  name: string;
  age: number;
  gender: string;
}

export interface Visit {
  id: number;
  patientId: number;
  date: string;
  notes?: string;
}

export interface Image {
  id: number;
  visitId: number;
  fileUri: string;
  type: string;
}

export interface Prescription {
  id: number;
  visitId: number;
  text: string;
}
  