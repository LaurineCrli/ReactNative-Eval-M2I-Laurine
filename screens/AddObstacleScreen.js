import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  Image,
  Alert,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
} from 'react-native';
import * as Location from 'expo-location';
import * as ImagePicker from 'expo-image-picker';
import { addObstacle } from '../utils/storage';

export default function AddObstacleScreen({ navigation }) {
  // 🔹 Les états pour tes champs
  const [description, setDescription] = useState('');
  const [latStr, setLatStr] = useState('');
  const [lngStr, setLngStr] = useState('');
  const [photoUri, setPhotoUri] = useState(null);
  const [busy, setBusy] = useState(false);

  // 🔹 Récupérer la position GPS
  const requestLocation = async () => {
    try {
      setBusy(true);
      const { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== 'granted') {
        Alert.alert(
          'Permission',
          'La permission de localisation est nécessaire.'
        );
        return;
      }
      const pos = await Location.getCurrentPositionAsync({
        accuracy: Location.Accuracy.Balanced,
      });
      setLatStr(String(pos.coords.latitude));
      setLngStr(String(pos.coords.longitude));
    } catch (e) {
      Alert.alert('Erreur', 'Impossible de récupérer la position.');
    } finally {
      setBusy(false);
    }
  };

  // 🔹 Prendre une photo
  const takePhoto = async () => {
    try {
      const { status } = await ImagePicker.requestCameraPermissionsAsync();
      if (status !== 'granted') {
        Alert.alert('Permission', 'La permission caméra est nécessaire.');
        return;
      }
      const result = await ImagePicker.launchCameraAsync({
        quality: 0.6,
      });
      if (!result.canceled) {
        setPhotoUri(result.assets[0].uri);
      }
    } catch (e) {
      Alert.alert('Erreur', "Impossible d'ouvrir la caméra.");
    }
  };

  // 🔹 Parser une coordonnée
  const parseCoord = (s) => {
    if (!s || s.trim() === '') return null;
    const n = Number(s.replace(',', '.'));
    return isNaN(n) ? null : n;
  };

  // 🔹 Validation des champs
  const validate = () => {
    if (!description.trim()) {
      Alert.alert('Erreur', 'La description est obligatoire.');
      return false;
    }
    return true;
  };

  // 🔹 Sauvegarde de l’obstacle
  const onSave = async () => {
    if (!validate()) return;

    const lat = parseCoord(latStr);
    const lng = parseCoord(lngStr);

    const obstacle = {
      id: `obs_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
      description: description.trim(),
      lat: lat ?? undefined,
      lng: lng ?? undefined,
      photoUri: photoUri || undefined,
      createdAt: Date.now(),
    };

    await addObstacle(obstacle);
    navigation.goBack();
  };

  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <ScrollView
        style={styles.container}
        contentContainerStyle={{ padding: 16 }}>
        <Text style={styles.label}>Description *</Text>
        <TextInput
          style={styles.input}
          placeholder="Ex: Feu tricolore à démonter, PN à coordonner..."
          value={description}
          onChangeText={setDescription}
        />

        <Text style={[styles.h2, { marginTop: 16 }]}>
          Coordonnées (au choix)
        </Text>
        <Text style={styles.label}>Latitude</Text>
        <TextInput
          style={styles.input}
          placeholder="48.8566"
          keyboardType="decimal-pad"
          value={latStr}
          onChangeText={setLatStr}
        />
        <Text style={styles.label}>Longitude</Text>
        <TextInput
          style={styles.input}
          placeholder="2.3522"
          keyboardType="decimal-pad"
          value={lngStr}
          onChangeText={setLngStr}
        />

        <TouchableOpacity
          style={[styles.btn, busy && { opacity: 0.7 }]}
          onPress={requestLocation}
          disabled={busy}>
          <Text style={styles.btnText}>
            {busy ? 'Récupération…' : 'Utiliser la position actuelle'}
          </Text>
        </TouchableOpacity>

        <Text style={[styles.h2, { marginTop: 20 }]}>Photo (optionnel)</Text>
        {photoUri ? (
          <Image source={{ uri: photoUri }} style={styles.photo} />
        ) : null}
        <TouchableOpacity
          style={[styles.btn, styles.secondary]}
          onPress={takePhoto}>
          <Text style={styles.btnText}>Prendre une photo</Text>
        </TouchableOpacity>

        <TouchableOpacity style={[styles.btn, styles.primary]} onPress={onSave}>
          <Text style={[styles.btnText, { fontWeight: '700' }]}>
            Enregistrer l'obstacle
          </Text>
        </TouchableOpacity>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f6f7f9' },
  h2: { fontSize: 16, fontWeight: '700' },
  label: { marginTop: 12, marginBottom: 6, color: '#333', fontWeight: '600' },
  input: {
    backgroundColor: '#fff',
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderWidth: 1,
    borderColor: '#e5e7eb',
  },
  btn: {
    marginTop: 12,
    backgroundColor: '#0a7',
    padding: 14,
    borderRadius: 12,
    alignItems: 'center',
  },
  secondary: { backgroundColor: '#09c' },
  primary: { backgroundColor: '#0a7' },
  btnText: { color: '#fff' },
  photo: {
    width: '100%',
    height: 220,
    borderRadius: 12,
    marginBottom: 8,
    backgroundColor: '#eee',
  },
});
