import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
} from 'react-native';

const alertsData = [
  {
    id: '1',
    type: 'danger',
    title: 'Disease Risk Detected',
    description: 'Possible Leaf Blight detected in maize crop.',
    action: 'Scan Leaf Again',
    time: '2 hours ago',
  },
  {
    id: '2',
    type: 'warning',
    title: 'Low Soil Moisture',
    description: 'Irrigation recommended within 24 hours.',
    action: 'View Irrigation Plan',
    time: 'Today',
  },
  {
    id: '3',
    type: 'info',
    title: 'Fertilizer Reminder',
    description: 'Apply Nitrogen fertilizer this week.',
    action: 'View Recommendation',
    time: 'Yesterday',
  },
];

export default function AlertsScreen() {
  const renderAlert = ({ item }: any) => {
    const alertStyle =
      item.type === 'danger'
        ? styles.danger
        : item.type === 'warning'
        ? styles.warning
        : styles.info;

    return (
      <View style={[styles.card, alertStyle]}>
        <Text style={styles.cardTitle}>{item.title}</Text>
        <Text style={styles.description}>{item.description}</Text>

        <View style={styles.footer}>
          <Text style={styles.time}>{item.time}</Text>

          <TouchableOpacity style={styles.actionButton}>
            <Text style={styles.actionText}>{item.action}</Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Real-Time Alerts & Advisory</Text>

      <FlatList
        data={alertsData}
        keyExtractor={(item) => item.id}
        renderItem={renderAlert}
        contentContainerStyle={{ paddingBottom: 30 }}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F1F8E9',
    paddingHorizontal: 20,
    paddingTop: 20,
  },

  title: {
    fontSize: 22,
    fontWeight: '700',
    marginBottom: 20,
    color: '#1B5E20',
  },

  card: {
    padding: 18,
    borderRadius: 16,
    marginBottom: 15,
    backgroundColor: 'white',
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 3,
  },

  danger: {
    borderLeftWidth: 6,
    borderLeftColor: '#D32F2F',
  },

  warning: {
    borderLeftWidth: 6,
    borderLeftColor: '#F57C00',
  },

  info: {
    borderLeftWidth: 6,
    borderLeftColor: '#2E7D32',
  },

  cardTitle: {
    fontSize: 16,
    fontWeight: '700',
    marginBottom: 6,
    color: '#333',
  },

  description: {
    fontSize: 14,
    color: '#555',
    marginBottom: 12,
  },

  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  time: {
    fontSize: 12,
    color: '#888',
  },

  actionButton: {
    backgroundColor: '#2E7D32',
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 20,
  },

  actionText: {
    color: 'white',
    fontSize: 12,
    fontWeight: '600',
  },
});