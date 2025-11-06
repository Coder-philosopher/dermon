// /src/app/_layout.tsx
import { Inter_400Regular, Inter_600SemiBold, useFonts } from '@expo-google-fonts/inter';
import { Stack, useSegments } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { useEffect } from 'react';
import { View } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import FloatingNavBar from '../components/FloatingNavBar';
import useStore from '../lib/store';
import { ThemeProvider } from '../lib/theme';

SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  const [fontsLoaded] = useFonts({ Inter_400Regular, Inter_600SemiBold });
  const { isReady, init, authenticated } = useStore();
  const segments = useSegments();

  useEffect(() => {
    init();
  }, []);

  useEffect(() => {
    if (fontsLoaded && isReady) SplashScreen.hideAsync();
  }, [fontsLoaded, isReady]);

  if (!fontsLoaded || !isReady) return null;

  // Show nav bar only in app routes (not auth) - always show when authenticated
  const showNavBar = segments[0] === '(app)' && authenticated;

  return (
    <SafeAreaProvider>
      <ThemeProvider>
        <View style={{ flex: 1 }}>
          <Stack screenOptions={{ headerShown: false }} />
          {showNavBar && <FloatingNavBar />}
        </View>
      </ThemeProvider>
    </SafeAreaProvider>
  );
}
