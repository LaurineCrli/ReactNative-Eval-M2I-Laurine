import React, { useCallback, useState } from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { getObstacles, saveObstacles } from '../utils/storage'; // 👈 bien importer saveObstacles
import ObstacleCard from '../components/ObstacleCard';
import ContactCard from '../components/ContactCard';
import EmptyState from '../components/EmptyState';
import { CONTACTS } from '../constants/contacts';

export default function HomeScreen({ navigation }) {
  const [obstacles, setObstacles] = useState([]);

  const load = useCallback(async () => {
    const data = await getObstacles();
    setObstacles(data);
  }, []);

  useFocusEffect(
    useCallback(() => {
      load();
    }, [load])
  );

  const onDelete = async (target) => {
    const id = typeof target === 'string' ? target : target?.id;

    setObstacles((prev) => {
      const updated = id
        ? prev.filter((o) => o.id !== id)
        : prev.filter((o) => o !== target);

      saveObstacles(updated); // ✅ persiste la liste corrigée

      console.log('DELETE -> id:', id, '| before:', prev.length, 'after:', updated.length);

      return updated;
    });
  };

  return (
    <FlatList
      style={styles.container}
      contentContainerStyle={{ padding: 16 }}
      data={obstacles}
      keyExtractor={(item, index) => item?.id ?? String(item?.createdAt ?? index)}
      ListHeaderComponent={
        <View style={{ marginBottom: 16 }}>
          <TouchableOpacity style={styles.primary} onPress={() => navigation.navigate('Ajouter')}>
            <Text style={styles.primaryText}>➕ Ajouter un obstacle</Text>
          </TouchableOpacity>
          <Text style={styles.h1}>Obstacles</Text>
          {obstacles.length === 0 && <EmptyState />}
        </View>
      }
      renderItem={({ item }) => (
        <ObstacleCard obstacle={item} onDelete={onDelete} />
      )}
      ListFooterComponent={
        <View style={{ marginTop: 24 }}>
          <Text style={styles.h1}>Contacts utiles</Text>
          {CONTACTS.map((c) => (
            <ContactCard key={c.id} contact={c} />
          ))}
        </View>
      }
    />
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f6f7f9' },
  h1: { fontSize: 18, fontWeight: '700', marginTop: 16, marginBottom: 8 },
  primary: {
    backgroundColor: '#0a7',
    padding: 14,
    borderRadius: 12,
    alignItems: 'center',
  },
  primaryText: { color: '#fff', fontSize: 16, fontWeight: '700' },
});
