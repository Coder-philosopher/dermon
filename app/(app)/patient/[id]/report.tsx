// /src/app/(app)/patient/[id]/report.tsx
import * as FileSystem from 'expo-file-system/legacy';
import * as Print from 'expo-print';
import { useLocalSearchParams } from 'expo-router';
import { Alert, StyleSheet, Text, View } from 'react-native';
import { Button } from 'react-native-paper';
import { queries } from '../../../../db/queries';

export default function ReportScreen() {
  const { id } = useLocalSearchParams();
  const patientId = Number(id);

  const handleGenerate = async () => {
    try {
      const [patient, latestImages, latestPrescription] = await Promise.all([
        queries.getPatientById(patientId),
        queries.getLatestImagesByPatientId(patientId, 2),
        queries.getLatestPrescriptionByPatientId(patientId),
      ]);

      if (!patient) {
        Alert.alert('Error', 'Patient not found');
        return;
      }

      const html = `
        <html>
        <body style="font-family: sans-serif; padding: 20px;">
          <h1>SAGAlyze Report</h1>
          <h3>Patient: ${patient.name}</h3>
          <p>Age: ${patient.age} | Gender: ${patient.gender}</p>
          <p>Generated on: ${new Date().toLocaleString()}</p>
          <hr/>
          <h2>Before / After</h2>
          ${latestImages.length > 0
            ? latestImages
                .map((img) => `<img src="file://${img.fileUri}" width="45%" style="margin-right:10px; margin-bottom:10px;"/>`)
                .join('')
            : '<p>No images available</p>'}
          <hr/>
          <h2>Prescription</h2>
          <p>${latestPrescription?.text || 'No prescription found.'}</p>
          <hr/>
          <h2>Mock Analysis Summary</h2>
          <p>Lesion improvement: 18%</p>
          <p>Redness reduced: 14%</p>
          <p>Confidence: 92%</p>
        </body>
        </html>
      `;

      const { uri } = await Print.printToFileAsync({ html });
      const dest = `${FileSystem.documentDirectory}report_${id}_${Date.now()}.pdf`;
      await FileSystem.moveAsync({ from: uri, to: dest });

      Alert.alert('Report generated', `Saved to local storage:\n${dest}`);
    } catch (error) {
      Alert.alert('Error', 'Failed to generate report');
      console.error(error);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Generate Patient Report</Text>
      <Button 
        mode="contained" 
        onPress={handleGenerate}
        style={styles.generateButton}
        contentStyle={styles.buttonContent}
      >
        Generate Offline PDF
      </Button>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    padding: 20, 
    justifyContent: 'center', 
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    paddingBottom: 100,
  },
  title: { 
    fontSize: 28, 
    fontWeight: '700', 
    marginBottom: 32,
    color: '#1A1A1A',
    borderBottomWidth: 3,
    borderBottomColor: '#2C6BED',
    paddingBottom: 12,
    width: '100%',
    textAlign: 'center',
  },
  generateButton: {
    borderRadius: 0,
    borderWidth: 2,
    borderColor: '#1976D2',
    minWidth: 200,
  },
  buttonContent: {
    paddingVertical: 12,
  },
});
