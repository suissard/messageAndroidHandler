import React from 'react';
import { View, Text, StyleSheet, FlatList } from 'react-native';
import { useAppStore } from '../store/useAppStore';

export const Preferences = () => {
  const { autoContacts, semiAutoContacts, unknownContactBehavior } = useAppStore();

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Preferences</Text>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Unknown Contacts: {unknownContactBehavior}</Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Auto-Reply List ({autoContacts.length})</Text>
        <FlatList
          data={autoContacts}
          keyExtractor={(item) => item.phoneNumber}
          renderItem={({item}) => <Text style={styles.item}>{item.name}</Text>}
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: '#121212' },
  title: { fontSize: 24, fontWeight: 'bold', color: 'white', marginBottom: 20 },
  section: { marginBottom: 20 },
  sectionTitle: { fontSize: 18, color: '#4facfe', marginBottom: 10 },
  item: { color: 'white', paddingVertical: 5 },
});
