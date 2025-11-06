// /src/components/FloatingNavBar.tsx
import { Ionicons } from '@expo/vector-icons';
import { usePathname, useRouter } from 'expo-router';
import { useState } from 'react';
import { Animated, Platform, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

interface NavItem {
  label: string;
  path: string;
  icon: keyof typeof Ionicons.glyphMap;
  requiresAuth?: boolean;
}

const navItems: NavItem[] = [
  { label: 'Dashboard', path: '/(app)', icon: 'home' },
  { label: 'New Patient', path: '/(app)/patient/new', icon: 'person-add' },
  { label: 'Settings', path: '/(app)/settings', icon: 'settings' },
];

// Helper to get current patient ID from pathname
const getPatientIdFromPath = (pathname: string): string | null => {
  const match = pathname.match(/\/patient\/(\d+)/);
  return match ? match[1] : null;
};

export default function FloatingNavBar() {
  const router = useRouter();
  const pathname = usePathname();
  const insets = useSafeAreaInsets();
  const [isExpanded, setIsExpanded] = useState(true); // Always expanded by default
  const [scaleAnim] = useState(new Animated.Value(1));

  const patientId = getPatientIdFromPath(pathname);
  
  // Dynamic nav items based on current route
  const dynamicNavItems: NavItem[] = [
    ...navItems,
    ...(patientId
      ? [
          { label: 'Patient', path: `/(app)/patient/${patientId}`, icon: 'person' },
          { label: 'Capture', path: `/(app)/patient/${patientId}/capture`, icon: 'camera' },
          { label: 'Compare', path: `/(app)/patient/${patientId}/compare`, icon: 'git-compare' },
          { label: 'Prescription', path: `/(app)/patient/${patientId}/prescription`, icon: 'document-text' },
          { label: 'Report', path: `/(app)/patient/${patientId}/report`, icon: 'document' },
        ]
      : []),
  ];

  const handlePress = (path: string) => {
    setIsExpanded(false);
    Animated.sequence([
      Animated.timing(scaleAnim, {
        toValue: 0.95,
        duration: 100,
        useNativeDriver: true,
      }),
      Animated.timing(scaleAnim, {
        toValue: 1,
        duration: 100,
        useNativeDriver: true,
      }),
    ]).start();

    if (pathname !== path) {
      router.push(path as any);
    }
  };

  const isActive = (path: string) => {
    if (path === '/(app)') {
      return pathname === '/(app)' || pathname === '/(app)/';
    }
    return pathname === path || pathname.startsWith(path + '/');
  };

  return (
    <View
      style={[
        styles.container,
        {
          bottom: Math.max(insets.bottom, 20),
          paddingBottom: Platform.OS === 'ios' ? 0 : 10,
        },
      ]}
      pointerEvents="box-none"
    >
      <Animated.View
        style={[
          styles.navBar,
          {
            transform: [{ scale: scaleAnim }],
          },
        ]}
      >
        {isExpanded && (
          <View style={styles.expandedContainer}>
            {dynamicNavItems.map((item) => {
              const active = isActive(item.path);
              return (
                <TouchableOpacity
                  key={item.path}
                  style={[styles.navItem, active && styles.navItemActive]}
                  onPress={() => handlePress(item.path)}
                  activeOpacity={0.7}
                >
                  <Ionicons
                    name={item.icon}
                    size={18}
                    color={active ? '#FFFFFF' : '#2C6BED'}
                    style={styles.icon}
                  />
                  <Text
                    style={[styles.navLabel, active && styles.navLabelActive]}
                    numberOfLines={1}
                  >
                    {item.label}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>
        )}

        <TouchableOpacity
          style={[styles.toggleButton, isExpanded && styles.toggleButtonActive]}
          onPress={() => setIsExpanded(!isExpanded)}
          activeOpacity={0.8}
        >
          <Ionicons
            name={isExpanded ? 'close' : 'menu'}
            size={24}
            color="#FFFFFF"
          />
        </TouchableOpacity>
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    left: 0,
    right: 0,
    alignItems: 'center',
    zIndex: 9999,
    pointerEvents: 'box-none',
  },
  navBar: {
    backgroundColor: '#FFFFFF',
    borderRadius: 0,
    borderWidth: 2,
    borderColor: '#2C6BED',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.25,
    shadowRadius: 8,
    elevation: 8,
    overflow: 'visible',
    minWidth: 60,
  },
  expandedContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: 8,
    paddingTop: 8,
    paddingBottom: 4,
    gap: 4,
    maxWidth: '95%',
    justifyContent: 'center',
  },
  navItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 0,
    borderWidth: 1,
    borderColor: '#E0E0E0',
    backgroundColor: '#F5F5F5',
    marginHorizontal: 2,
    gap: 6,
    maxWidth: 120,
  },
  navItemActive: {
    backgroundColor: '#2C6BED',
    borderColor: '#1976D2',
    borderWidth: 2,
  },
  icon: {
    marginRight: 0,
  },
  navLabel: {
    fontSize: 12,
    fontWeight: '600',
    color: '#2C6BED',
    maxWidth: 100,
  },
  navLabelActive: {
    color: '#FFFFFF',
  },
  toggleButton: {
    width: 56,
    height: 56,
    borderRadius: 0,
    borderWidth: 2,
    borderColor: '#1976D2',
    backgroundColor: '#2C6BED',
    justifyContent: 'center',
    alignItems: 'center',
    alignSelf: 'center',
    margin: 4,
    shadowColor: '#2C6BED',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.4,
    shadowRadius: 4,
    elevation: 5,
  },
  toggleButtonActive: {
    backgroundColor: '#1E5AB8',
  },
});

