import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function EmptyState({
  title = 'Aucun obstacle',
  subtitle = 'Ajoute ton premier obstacle avec le bouton ci‑dessus.',
}) {
  return (
    <View style={styles.wrap}>
      <Text style={styles.title}>{title}</Text>
      <Text style={styles.sub}>{subtitle}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { paddingVertical: 24, alignItems: 'center' },
  title: { fontSize: 16, fontWeight: '600', color: '#333' },
  sub: {
    marginTop: 6,
    color: '#666',
    textAlign: 'center',
    paddingHorizontal: 24,
  },
});
