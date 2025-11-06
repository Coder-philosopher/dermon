// /src/components/EmptyState.tsx
import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

export default function EmptyState({ text }: { text: string }) {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>{text}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 20 },
  text: { color: '#888', fontSize: 16, textAlign: 'center' },
});
