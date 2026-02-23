import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from 'react-native';

export default function ProfileScreen({ navigation }: any) {
  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* HEADER CARD */}
      <View style={styles.headerCard}>
        <Text style={styles.name}>Ramesh Kumar 👨‍🌾</Text>
        <Text style={styles.location}>Odisha, India</Text>
      </View>

      {/* FARM DETAILS */}
      <Text style={styles.sectionTitle}>Farm Details</Text>

      <View style={styles.card}>
        <Text style={styles.label}>Primary Crop</Text>
        <Text style={styles.value}>Rice 🌾</Text>

        <Text style={styles.label}>Land Size</Text>
        <Text style={styles.value}>3 Acres</Text>

        <Text style={styles.label}>Soil Type</Text>
        <Text style={styles.value}>Loamy Soil</Text>
      </View>

      {/* APP SUMMARY */}
      <Text style={styles.sectionTitle}>AgriCare Usage</Text>

      <View style={styles.card}>
        <Text style={styles.label}>Total Scans</Text>
        <Text style={styles.value}>12 Leaf Analyses</Text>

        <Text style={styles.label}>Soil Reports Generated</Text>
        <Text style={styles.value}>5 Reports</Text>

        <Text style={styles.label}>Language</Text>
        <Text style={styles.value}>English</Text>
      </View>

      {/* ACTION BUTTONS */}
      <TouchableOpacity style={styles.editButton}>
        <Text style={styles.editText}>Edit Profile</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.logoutButton}
        onPress={() => navigation.replace('Intro')}
      >
        <Text style={styles.logoutText}>Logout</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F1F8E9',
    paddingHorizontal: 20,
  },

  headerCard: {
    backgroundColor: '#2E7D32',
    padding: 25,
    borderRadius: 20,
    marginTop: 20,
    marginBottom: 25,
  },

  name: {
    fontSize: 22,
    fontWeight: '700',
    color: 'white',
  },

  location: {
    fontSize: 14,
    color: '#E8F5E9',
    marginTop: 5,
  },

  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    marginBottom: 10,
    color: '#1B5E20',
  },

  card: {
    backgroundColor: 'white',
    padding: 18,
    borderRadius: 18,
    marginBottom: 20,
    elevation: 3,
  },

  label: {
    fontSize: 13,
    color: '#666',
    marginTop: 8,
  },

  value: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
  },

  editButton: {
    backgroundColor: '#1B5E20',
    paddingVertical: 14,
    borderRadius: 25,
    alignItems: 'center',
    marginBottom: 15,
  },

  editText: {
    color: 'white',
    fontWeight: '600',
  },

  logoutButton: {
    borderWidth: 1,
    borderColor: '#D32F2F',
    paddingVertical: 14,
    borderRadius: 25,
    alignItems: 'center',
    marginBottom: 40,
  },

  logoutText: {
    color: '#D32F2F',
    fontWeight: '600',
  },
});