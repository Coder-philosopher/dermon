// /src/app/(app)/patient/[id]/index.tsx
import { router, useLocalSearchParams } from 'expo-router';
import { useEffect, useState } from 'react';
import { ActivityIndicator, ScrollView, StyleSheet, Text, View } from 'react-native';
import { Button } from 'react-native-paper';
import { queries } from '../../../../db/queries';
import { Patient, Visit } from '../../../../types/domain';

export default function PatientDetail() {
  const { id } = useLocalSearchParams();
  const [patient, setPatient] = useState<Patient | null>(null);
  const [visits, setVisits] = useState<Visit[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadData = async () => {
      try {
        const patientId = Number(id);
        const [patientData, visitsData] = await Promise.all([
          queries.getPatientById(patientId),
          queries.getVisitsByPatientId(patientId),
        ]);
        setPatient(patientData);
        setVisits(visitsData || []);
      } catch (error) {
        console.error('Failed to load patient data:', error);
      } finally {
        setLoading(false);
      }
    };
    loadData();
  }, [id]);

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" />
      </View>
    );
  }

  if (!patient) {
    return (
      <View style={styles.center}>
        <Text>Patient not found</Text>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.name}>{patient.name}</Text>
        <Text style={styles.details}>
          {patient.age} years old • {patient.gender}
        </Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Visits ({visits.length})</Text>
        {visits.length === 0 ? (
          <Text style={styles.emptyText}>No visits recorded yet</Text>
        ) : (
          visits.map((visit) => (
            <View key={visit.id} style={styles.visitCard}>
              <Text style={styles.visitDate}>{new Date(visit.date).toLocaleDateString()}</Text>
              {visit.notes && <Text style={styles.visitNotes}>{visit.notes}</Text>}
            </View>
          ))
        )}
      </View>

      <View style={styles.actions}>
        <Button 
          mode="contained" 
          onPress={() => router.push(`/patient/${id}/capture`)} 
          style={styles.button}
          contentStyle={styles.buttonContent}
        >
          Capture Image
        </Button>
        <Button 
          mode="outlined" 
          onPress={() => router.push(`/patient/${id}/compare`)} 
          style={styles.button}
          contentStyle={styles.buttonContent}
        >
          Compare Images
        </Button>
        <Button 
          mode="outlined" 
          onPress={() => router.push(`/patient/${id}/prescription`)} 
          style={styles.button}
          contentStyle={styles.buttonContent}
        >
          Add Prescription
        </Button>
        <Button 
          mode="outlined" 
          onPress={() => router.push(`/patient/${id}/report`)} 
          style={styles.button}
          contentStyle={styles.buttonContent}
        >
          Generate Report
        </Button>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#FFFFFF',
    paddingBottom: 120,
  },
  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
  },
  header: {
    marginBottom: 32,
    paddingBottom: 16,
    borderBottomWidth: 3,
    borderBottomColor: '#2C6BED',
  },
  name: {
    fontSize: 32,
    fontWeight: '700',
    marginBottom: 8,
    color: '#1A1A1A',
  },
  details: {
    fontSize: 16,
    color: '#666',
    fontWeight: '500',
  },
  section: {
    marginBottom: 32,
  },
  sectionTitle: {
    fontSize: 22,
    fontWeight: '700',
    marginBottom: 16,
    color: '#1A1A1A',
    borderBottomWidth: 2,
    borderBottomColor: '#E3F2FD',
    paddingBottom: 8,
  },
  emptyText: {
    color: '#999',
    fontStyle: 'italic',
    fontSize: 14,
    padding: 16,
  },
  visitCard: {
    padding: 16,
    backgroundColor: '#FFFFFF',
    borderWidth: 2,
    borderColor: '#E0E0E0',
    borderRadius: 0,
    marginBottom: 12,
  },
  visitDate: {
    fontSize: 16,
    fontWeight: '700',
    marginBottom: 6,
    color: '#1A1A1A',
  },
  visitNotes: {
    fontSize: 14,
    color: '#666',
    lineHeight: 20,
  },
  actions: {
    gap: 12,
    marginTop: 16,
  },
  button: {
    marginBottom: 0,
    borderRadius: 0,
    borderWidth: 2,
    borderColor: '#1976D2',
  },
  buttonContent: {
    paddingVertical: 10,
  },
});
