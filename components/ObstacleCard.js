import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
  Alert,
  Platform, // 👈 IMPORT ICI
} from 'react-native';
import { openMap } from '../utils/map';

export default function ObstacleCard({ obstacle, onDelete }) {
  const { description, lat, lng, photoUri, createdAt } = obstacle;

  const confirmDelete = () => {
    console.log('🧨 Tap bouton SUPPRIMER pour', obstacle?.id); // log debug

    // Snack Web : Alert n’exécute pas toujours les boutons => fallback navigateur
    if (Platform.OS === 'web') {
      // eslint-disable-next-line no-alert
      const ok = window.confirm(`Supprimer l'obstacle : "${description}" ?`);
      if (ok) {
        console.log('➡️ Confirmation suppression (web)', obstacle?.id);
        onDelete(obstacle?.id ?? obstacle);
      }
      return;
    }

    // iOS / Android : Alert natif
    Alert.alert('Supprimer', 'Supprimer cet obstacle ?', [
      { text: 'Annuler', style: 'cancel' },
      {
        text: 'Supprimer',
        style: 'destructive',
        onPress: () => {
          console.log('➡️ Confirmation suppression (mobile)', obstacle?.id);
          onDelete(obstacle?.id ?? obstacle);
        },
      },
    ]);
  };

  return (
    <View style={styles.card}>
      <View style={{ flex: 1 }}>
        <Text style={styles.title}>{description}</Text>
        <Text style={styles.meta}>{new Date(createdAt).toLocaleString()}</Text>
        {typeof lat === 'number' && typeof lng === 'number' && (
          <Text style={styles.coords}>
            Lat: {lat.toFixed(6)} • Lng: {lng.toFixed(6)}
          </Text>
        )}
        <View style={styles.row}>
          {typeof lat === 'number' && typeof lng === 'number' && (
            <TouchableOpacity
              style={styles.btn}
              onPress={() => openMap({ lat, lng, label: description })}>
              <Text style={styles.btnText}>Voir sur la carte</Text>
            </TouchableOpacity>
          )}
          <TouchableOpacity
            style={[styles.btn, styles.danger]}
            onPress={confirmDelete}>
            <Text style={styles.btnText}>Supprimer</Text>
          </TouchableOpacity>
        </View>
      </View>
      {photoUri ? (
        <Image source={{ uri: photoUri }} style={styles.thumb} />
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 12,
    marginVertical: 6,
    flexDirection: 'row',
    gap: 12,
    elevation: 1,
    shadowColor: '#000',
    shadowOpacity: 0.06,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 2 },
  },
  title: { fontSize: 16, fontWeight: '600', color: '#222' },
  meta: { marginTop: 4, color: '#666' },
  coords: { marginTop: 6, color: '#333', fontVariant: ['tabular-nums'] },
  row: { flexDirection: 'row', gap: 8, marginTop: 10, flexWrap: 'wrap' },
  btn: {
    backgroundColor: '#0a7',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 10,
  },
  danger: { backgroundColor: '#e23' },
  btnText: { color: '#fff', fontWeight: '600' },
  thumb: { width: 72, height: 72, borderRadius: 10, backgroundColor: '#eee' },
});
