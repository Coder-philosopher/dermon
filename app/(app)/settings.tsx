// /src/app/(app)/settings.tsx
import * as FileSystem from 'expo-file-system/legacy';
import { Alert, StyleSheet, Text, View } from 'react-native';
import { Button } from 'react-native-paper';
import { secureStore } from '../../lib/secureStore';

export default function SettingsScreen() {
  const resetPin = async () => {
    await secureStore.deleteItemAsync('doctor_pin');
    Alert.alert('PIN reset', 'Restart app to set a new PIN.');
  };

  const exportDb = async () => {
    const dbPath = `${FileSystem.documentDirectory}SQLite/saga.db`;
    const backupPath = `${FileSystem.documentDirectory}backup_saga_${Date.now()}.db`;
    await FileSystem.copyAsync({ from: dbPath, to: backupPath });
    Alert.alert('Database Exported', `File saved to: ${backupPath}`);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Settings</Text>
      <Button 
        mode="outlined" 
        onPress={resetPin}
        style={styles.settingButton}
        contentStyle={styles.buttonContent}
      >
        Reset Doctor PIN
      </Button>
      <Button 
        mode="outlined" 
        onPress={exportDb}
        style={styles.settingButton}
        contentStyle={styles.buttonContent}
      >
        Export Database
      </Button>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    justifyContent: 'flex-start', 
    alignItems: 'stretch', 
    padding: 20,
    backgroundColor: '#FFFFFF',
    paddingTop: 40,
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
  },
  settingButton: {
    marginBottom: 16,
    borderRadius: 0,
    borderWidth: 2,
    borderColor: '#1976D2',
  },
  buttonContent: {
    paddingVertical: 10,
  },
});
