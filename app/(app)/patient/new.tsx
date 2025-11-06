// /src/app/(app)/patient/new.tsx
import { router } from 'expo-router';
import { useState } from 'react';
import { Alert, StyleSheet, Text, TextInput, View } from 'react-native';
import { Button } from 'react-native-paper';
import { queries } from '../../../db/queries';
import useStore from '../../../lib/store';

export default function AddPatient() {
  const [name, setName] = useState('');
  const [age, setAge] = useState('');
  const [gender, setGender] = useState('');
  const { refreshPatients } = useStore();

  const handleSave = async () => {
    if (!name.trim() || !age.trim() || !gender.trim()) {
      Alert.alert('Error', 'Please fill in all fields');
      return;
    }

    try {
      await queries.createPatient(name.trim(), Number(age), gender.trim());
      await refreshPatients();
      router.back();
    } catch (error) {
      Alert.alert('Error', 'Failed to create patient');
      console.error(error);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>New Patient</Text>
      <TextInput 
        style={styles.input} 
        placeholder="Name" 
        placeholderTextColor="#999"
        value={name} 
        onChangeText={setName} 
      />
      <TextInput 
        style={styles.input} 
        placeholder="Age" 
        placeholderTextColor="#999"
        keyboardType="number-pad" 
        value={age} 
        onChangeText={setAge} 
      />
      <TextInput 
        style={styles.input} 
        placeholder="Gender" 
        placeholderTextColor="#999"
        value={gender} 
        onChangeText={setGender} 
      />
      <Button 
        mode="contained" 
        onPress={handleSave} 
        disabled={!name}
        style={styles.saveButton}
        contentStyle={styles.buttonContent}
      >
        Save Patient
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
  input: { 
    borderWidth: 2, 
    borderColor: '#E0E0E0', 
    borderRadius: 0, 
    padding: 14,
    marginBottom: 16,
    fontSize: 16,
    backgroundColor: '#FFFFFF',
    color: '#1A1A1A',
  },
  saveButton: {
    marginTop: 8,
    borderRadius: 0,
    borderWidth: 2,
    borderColor: '#1976D2',
  },
  buttonContent: {
    paddingVertical: 8,
  },
});
