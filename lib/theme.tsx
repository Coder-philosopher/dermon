// /src/lib/theme.tsx
import React, { ReactNode } from 'react';
import { MD3LightTheme as DefaultTheme, MD3Theme, Provider as PaperProvider } from 'react-native-paper';

export const appTheme: MD3Theme = {
  ...DefaultTheme,
  colors: {
    ...DefaultTheme.colors,
    primary: '#2C6BED',
    primaryContainer: '#E3F2FD',
    secondary: '#1976D2',
    secondaryContainer: '#BBDEFB',
    tertiary: '#1565C0',
    surface: '#FFFFFF',
    surfaceVariant: '#F5F5F5',
    background: '#FFFFFF',
    error: '#D32F2F',
    errorContainer: '#FFEBEE',
    onPrimary: '#FFFFFF',
    onSecondary: '#FFFFFF',
    onSurface: '#1A1A1A',
    onBackground: '#1A1A1A',
    outline: '#BDBDBD',
    outlineVariant: '#E0E0E0',
    shadow: '#000000',
  },
  roundness: 0, // Rectangular theme
};

export const ThemeProvider = ({ children }: { children: ReactNode }) => {
  return <PaperProvider theme={appTheme}>{children}</PaperProvider>;
};

