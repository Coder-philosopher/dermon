// /src/services/reports.ts
import * as FileSystem from 'expo-file-system/legacy';
import * as Print from 'expo-print';
import { queries } from '../db/queries';
import { Image, Patient, Prescription } from '../types/domain';

export interface ReportData {
  patient: Patient;
  images: Image[];
  prescription: Prescription | null;
}

export const reports = {
  async getReportData(patientId: number): Promise<ReportData | null> {
    const patient = await queries.getPatientById(patientId);
    if (!patient) return null;

    const [images, prescription] = await Promise.all([
      queries.getLatestImagesByPatientId(patientId, 2),
      queries.getLatestPrescriptionByPatientId(patientId),
    ]);

    return { patient, images, prescription };
  },

  async generatePDF(patientId: number): Promise<string> {
    const data = await this.getReportData(patientId);
    if (!data) throw new Error('Patient not found');

    const html = `
      <html>
      <body style="font-family: sans-serif; padding: 20px;">
        <h1>SAGAlyze Report</h1>
        <h3>Patient: ${data.patient.name}</h3>
        <p>Age: ${data.patient.age} | Gender: ${data.patient.gender}</p>
        <p>Generated on: ${new Date().toLocaleString()}</p>
        <hr/>
        <h2>Before / After</h2>
        ${data.images.length > 0
          ? data.images
              .map((img) => `<img src="file://${img.fileUri}" width="45%" style="margin-right:10px; margin-bottom:10px;"/>`)
              .join('')
          : '<p>No images available</p>'}
        <hr/>
        <h2>Prescription</h2>
        <p>${data.prescription?.text || 'No prescription found.'}</p>
        <hr/>
        <h2>Mock Analysis Summary</h2>
        <p>Lesion improvement: 18%</p>
        <p>Redness reduced: 14%</p>
        <p>Confidence: 92%</p>
      </body>
      </html>
    `;

    const { uri } = await Print.printToFileAsync({ html });
    const dest = `${FileSystem.documentDirectory}report_${patientId}_${Date.now()}.pdf`;
    await FileSystem.moveAsync({ from: uri, to: dest });
    return dest;
  },
};
