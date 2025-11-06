// /src/app/(app)/patient/[id]/prescription.tsx
import { router, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { Alert, StyleSheet, Text, TextInput, View } from 'react-native';
import { Button } from 'react-native-paper';
import { queries } from '../../../../db/queries';

export default function PrescriptionScreen() {
  const { id } = useLocalSearchParams();
  const [text, setText] = useState('');

  const handleSave = async () => {
    try {
      const latestVisit = await queries.getLatestVisitByPatientId(Number(id));
      if (!latestVisit) {
        Alert.alert('Error', 'No visit found. Please capture an image first.');
        return;
      }
      await queries.createPrescription(latestVisit.id, text);
      Alert.alert('Saved', 'Prescription added.');
      router.back();
    } catch (error) {
      Alert.alert('Error', 'Failed to save prescription');
      console.error(error);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Prescription Notes</Text>
      <TextInput
        style={styles.textarea}
        multiline
        placeholder="Enter treatment details, dosage, etc."
        placeholderTextColor="#999"
        value={text}
        onChangeText={setText}
      />
      <Button 
        mode="contained" 
        onPress={handleSave}
        style={styles.saveButton}
        contentStyle={styles.buttonContent}
      >
        Save Prescription
      </Button>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    padding: 20, 
    backgroundColor: '#FFFFFF',
    paddingBottom: 100,
  },
  title: { 
    fontSize: 28, 
    fontWeight: '700',
    marginBottom: 24,
    color: '#1A1A1A',
    borderBottomWidth: 3,
    borderBottomColor: '#2C6BED',
    paddingBottom: 12,
  },
  textarea: {
    height: 250,
    borderWidth: 2,
    borderColor: '#E0E0E0',
    borderRadius: 0,
    padding: 16,
    textAlignVertical: 'top',
    fontSize: 16,
    backgroundColor: '#FFFFFF',
    color: '#1A1A1A',
    marginBottom: 20,
  },
  saveButton: {
    borderRadius: 0,
    borderWidth: 2,
    borderColor: '#1976D2',
  },
  buttonContent: {
    paddingVertical: 8,
  },
});
