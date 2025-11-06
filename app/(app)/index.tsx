// /src/app/(app)/index.tsx
import { router } from 'expo-router';
import { useEffect } from 'react';
import { FlatList, StyleSheet, Text, View } from 'react-native';
import { Button } from 'react-native-paper';
import PatientCard from '../../components/PatientCard';
import useStore from '../../lib/store';

export default function Dashboard() {
  const { patients, refreshPatients, setCurrentPatient } = useStore();

  useEffect(() => {
    refreshPatients();
  }, []);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Patients</Text>
      {patients.length === 0 ? (
        <View style={styles.emptyContainer}>
          <Text style={styles.emptyText}>No patients yet. Add your first patient!</Text>
        </View>
      ) : (
        <FlatList
          data={patients}
          keyExtractor={(item) => item.id.toString()}
          renderItem={({ item }) => (
            <PatientCard
              patient={item}
              onPress={() => {
                setCurrentPatient(item);
                router.push(`/patient/${item.id}`);
              }}
            />
          )}
          contentContainerStyle={styles.listContent}
        />
      )}
      <Button mode="contained" onPress={() => router.push('/patient/new')} style={styles.addButton}>
        Add Patient
      </Button>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#FFFFFF',
    paddingBottom: 100, // Space for floating nav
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
  listContent: {
    paddingBottom: 20,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 40,
  },
  emptyText: {
    fontSize: 16,
    color: '#666',
    textAlign: 'center',
    fontWeight: '500',
  },
  addButton: {
    marginTop: 'auto',
    marginBottom: 20,
    borderRadius: 0,
    borderWidth: 2,
    borderColor: '#1976D2',
  },
});
