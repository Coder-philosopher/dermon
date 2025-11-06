// /src/db/schema.ts
export const schema = {
  patients: `
    CREATE TABLE IF NOT EXISTS patients (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT,
      age INTEGER,
      gender TEXT
    );
  `,
  visits: `
    CREATE TABLE IF NOT EXISTS visits (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      patientId INTEGER,
      date TEXT,
      notes TEXT
    );
  `,
  images: `
    CREATE TABLE IF NOT EXISTS images (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      visitId INTEGER,
      fileUri TEXT,
      type TEXT
    );
  `,
  prescriptions: `
    CREATE TABLE IF NOT EXISTS prescriptions (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      visitId INTEGER,
      text TEXT
    );
  `,
};
