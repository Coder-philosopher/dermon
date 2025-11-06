// /src/app/(auth)/pin.tsx
import { router } from 'expo-router';
import { useState } from 'react';
import { Alert, StyleSheet, Text, TextInput, View } from 'react-native';
import { Button } from 'react-native-paper';
import { secureStore } from '../../lib/secureStore';
import useStore from '../../lib/store';

export default function PinLogin() {
  const [pin, setPin] = useState('');
  const setAuth = useStore((s) => s.setAuth);

  const handleLogin = async () => {
    const savedPin = await secureStore.getItemAsync('doctor_pin');
    if (!savedPin) {
      await secureStore.setItemAsync('doctor_pin', pin);
      Alert.alert('PIN set', 'Your doctor PIN has been created');
      setAuth(true);
      router.replace('/(app)');
    } else if (savedPin === pin) {
      setAuth(true);
      router.replace('/(app)');
    } else {
      Alert.alert('Incorrect PIN');
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Clinician Access</Text>
      <TextInput
        style={styles.input}
        value={pin}
        onChangeText={setPin}
        keyboardType="number-pad"
        secureTextEntry
        maxLength={4}
        placeholder="Enter 4-digit PIN"
      />
      <Button 
        mode="contained" 
        onPress={handleLogin} 
        disabled={pin.length !== 4}
        style={styles.loginButton}
        contentStyle={styles.buttonContent}
      >
        {pin.length === 4 ? 'Login' : 'Enter PIN'}
      </Button>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    justifyContent: 'center', 
    alignItems: 'center', 
    gap: 24,
    backgroundColor: '#FFFFFF',
    padding: 20,
  },
  title: { 
    fontSize: 32, 
    fontWeight: '700',
    color: '#1A1A1A',
    marginBottom: 8,
    borderBottomWidth: 3,
    borderBottomColor: '#2C6BED',
    paddingBottom: 12,
    width: '100%',
    textAlign: 'center',
  },
  input: { 
    borderWidth: 2, 
    borderColor: '#E0E0E0', 
    width: 240, 
    padding: 16, 
    textAlign: 'center', 
    borderRadius: 0,
    fontSize: 24,
    fontWeight: '600',
    letterSpacing: 8,
    backgroundColor: '#FFFFFF',
    color: '#1A1A1A',
  },
  loginButton: {
    marginTop: 8,
    borderRadius: 0,
    borderWidth: 2,
    borderColor: '#1976D2',
    minWidth: 200,
  },
  buttonContent: {
    paddingVertical: 12,
  },
});
