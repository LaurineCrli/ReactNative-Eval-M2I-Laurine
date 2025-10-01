import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Linking,
} from 'react-native';

export default function ContactCard({ contact }) {
  const call = () => Linking.openURL(`tel:${contact.phone}`);
  const sms = () => Linking.openURL(`sms:${contact.phone}`);

  return (
    <View style={styles.card}>
      <View style={{ flex: 1 }}>
        <Text style={styles.title}>{contact.name}</Text>
        <Text style={styles.sub}>{contact.role}</Text>
        <Text style={styles.phone}>{contact.phone}</Text>
      </View>
      <View style={styles.actions}>
        <TouchableOpacity style={styles.btn} onPress={call}>
          <Text style={styles.btnText}>Appeler</Text>
        </TouchableOpacity>
        <TouchableOpacity style={[styles.btn, styles.secondary]} onPress={sms}>
          <Text style={styles.btnText}>SMS</Text>
        </TouchableOpacity>
      </View>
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
    alignItems: 'center',
    gap: 12,
    elevation: 1,
    shadowColor: '#000',
    shadowOpacity: 0.06,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 2 },
  },
  title: { fontSize: 16, fontWeight: '600' },
  sub: { color: '#666', marginTop: 2 },
  phone: { color: '#333', marginTop: 4 },
  actions: { flexDirection: 'row', gap: 8 },
  btn: {
    backgroundColor: '#0a7',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 10,
  },
  secondary: { backgroundColor: '#09c' },
  btnText: { color: '#fff', fontWeight: '600' },
});
