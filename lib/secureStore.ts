// /src/lib/secureStore.ts
// Web-compatible wrapper for expo-secure-store
import * as SecureStore from 'expo-secure-store';
import { Platform } from 'react-native';

const isWeb = Platform.OS === 'web';

export const secureStore = {
  async getItemAsync(key: string): Promise<string | null> {
    if (isWeb) {
      try {
        return localStorage.getItem(key);
      } catch {
        return null;
      }
    }
    try {
      return await SecureStore.getItemAsync(key);
    } catch {
      return null;
    }
  },

  async setItemAsync(key: string, value: string): Promise<void> {
    if (isWeb) {
      try {
        localStorage.setItem(key, value);
        return;
      } catch (error) {
        console.warn('Failed to save to localStorage:', error);
        throw error;
      }
    }
    try {
      await SecureStore.setItemAsync(key, value);
    } catch (error) {
      console.warn('Failed to save to SecureStore:', error);
      throw error;
    }
  },

  async deleteItemAsync(key: string): Promise<void> {
    if (isWeb) {
      try {
        localStorage.removeItem(key);
        return;
      } catch (error) {
        console.warn('Failed to delete from localStorage:', error);
        throw error;
      }
    }
    try {
      await SecureStore.deleteItemAsync(key);
    } catch (error) {
      console.warn('Failed to delete from SecureStore:', error);
      throw error;
    }
  },
};

