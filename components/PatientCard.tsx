// /src/components/PatientCard.tsx
import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Patient } from '../types/domain';

interface Props {
  patient: Patient;
  onPress: () => void;
}

export default function PatientCard({ patient, onPress }: Props) {
  return (
    <TouchableOpacity style={styles.card} onPress={onPress}>
      <View>
        <Text style={styles.name}>{patient.name}</Text>
        <Text style={styles.details}>{patient.age} yrs | {patient.gender}</Text>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    padding: 16,
    borderWidth: 2,
    borderColor: '#E0E0E0',
    backgroundColor: '#FFFFFF',
    borderRadius: 0,
    marginBottom: 12,
    marginHorizontal: 0,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  name: { 
    fontSize: 18, 
    fontWeight: '700', 
    color: '#1A1A1A',
    marginBottom: 4,
  },
  details: { 
    fontSize: 14, 
    color: '#666',
    fontWeight: '400',
  },
});
