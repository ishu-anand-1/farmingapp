import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
} from 'react-native';

const historyData = [
  {
    id: '1',
    type: 'Disease',
    title: 'Leaf Blight Detected',
    confidence: '92%',
    date: '12 March 2024',
    status: 'Moderate',
  },
  {
    id: '2',
    type: 'Soil',
    title: 'Soil Fertility Report',
    confidence: '82%',
    date: '05 February 2024',
    status: 'Good',
  },
  {
    id: '3',
    type: 'Disease',
    title: 'Healthy Crop Scan',
    confidence: '96%',
    date: '20 January 2024',
    status: 'Healthy',
  },
];

export default function HistoryScreen() {
  const [filter, setFilter] = useState('All');

  const filteredData =
    filter === 'All'
      ? historyData
      : historyData.filter((item) => item.type === filter);

  const renderItem = ({ item }: any) => {
    const badgeColor =
      item.status === 'Healthy'
        ? styles.badgeGreen
        : item.status === 'Good'
        ? styles.badgeBlue
        : styles.badgeRed;

    return (
      <View style={styles.card}>
        <View style={styles.row}>
          <Text style={styles.cardTitle}>{item.title}</Text>
          <View style={[styles.badge, badgeColor]}>
            <Text style={styles.badgeText}>{item.status}</Text>
          </View>
        </View>

        <Text style={styles.type}>{item.type} Analysis</Text>
        <Text style={styles.confidence}>
          AI Confidence: {item.confidence}
        </Text>
        <Text style={styles.date}>{item.date}</Text>
      </View>
    );
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Prediction History</Text>

      {/* FILTER TABS */}
      <View style={styles.filterContainer}>
        {['All', 'Disease', 'Soil'].map((item) => (
          <TouchableOpacity
            key={item}
            style={[
              styles.filterBtn,
              filter === item && styles.activeFilter,
            ]}
            onPress={() => setFilter(item)}
          >
            <Text
              style={[
                styles.filterText,
                filter === item && styles.activeFilterText,
              ]}
            >
              {item}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      <FlatList
        data={filteredData}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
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
    marginBottom: 15,
    color: '#1B5E20',
  },

  filterContainer: {
    flexDirection: 'row',
    marginBottom: 15,
  },

  filterBtn: {
    paddingVertical: 6,
    paddingHorizontal: 15,
    borderRadius: 20,
    backgroundColor: '#E0E0E0',
    marginRight: 10,
  },

  activeFilter: {
    backgroundColor: '#2E7D32',
  },

  filterText: {
    fontSize: 13,
    color: '#555',
  },

  activeFilterText: {
    color: 'white',
    fontWeight: '600',
  },

  card: {
    backgroundColor: 'white',
    padding: 18,
    borderRadius: 18,
    marginBottom: 15,
    elevation: 3,
  },

  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  cardTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: '#333',
  },

  badge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 15,
  },

  badgeGreen: {
    backgroundColor: '#C8E6C9',
  },

  badgeBlue: {
    backgroundColor: '#BBDEFB',
  },

  badgeRed: {
    backgroundColor: '#FFCDD2',
  },

  badgeText: {
    fontSize: 11,
    fontWeight: '600',
    color: '#333',
  },

  type: {
    marginTop: 6,
    fontSize: 13,
    color: '#666',
  },

  confidence: {
    marginTop: 4,
    fontSize: 13,
    color: '#2E7D32',
    fontWeight: '600',
  },

  date: {
    marginTop: 6,
    fontSize: 12,
    color: '#999',
  },
});