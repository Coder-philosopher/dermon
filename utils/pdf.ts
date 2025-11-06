// /src/utils/pdf.ts
import * as FileSystem from 'expo-file-system/legacy';
import * as Print from 'expo-print';

const documentDirectory = FileSystem.documentDirectory || '';

export async function createReportPDF(
  patientName: string,
  beforeUri?: string,
  afterUri?: string,
  notes?: string
) {
  const html = `
    <html>
    <body style="font-family: sans-serif; padding: 20px;">
      <h1>SAGAlyze Report</h1>
      <p><b>Patient:</b> ${patientName}</p>
      <p><b>Date:</b> ${new Date().toLocaleString()}</p>
      <hr/>
      <h3>Before / After</h3>
      ${beforeUri ? `<img src="file://${beforeUri}" width="45%">` : ''}
      ${afterUri ? `<img src="file://${afterUri}" width="45%">` : ''}
      <hr/>
      <h3>Prescription</h3>
      <p>${notes || 'No prescription data.'}</p>
      <hr/>
      <h3>Mock AI Summary</h3>
      <p>Improvement detected: 18%</p>
      <p>Redness reduction: 14%</p>
      <p>Confidence: 92%</p>
    </body>
    </html>
  `;

  const { uri } = await Print.printToFileAsync({ html });
  const dest = `${documentDirectory}report_${Date.now()}.pdf`;
  await FileSystem.moveAsync({ from: uri, to: dest });
  return dest;
}
