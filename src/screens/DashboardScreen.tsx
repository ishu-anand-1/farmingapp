import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from 'react-native';

export default function DashboardScreen({ navigation }: any) {
  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* HEADER */}
      <View style={styles.header}>
        <Text style={styles.welcome}>Welcome, Farmer 👨‍🌾</Text>
        <Text style={styles.subHeader}>AI Smart Crop Overview</Text>
      </View>

      {/* SOIL HEALTH CARD */}
      <View style={styles.mainCard}>
        <Text style={styles.cardTitle}>Soil Health Score</Text>
        <Text style={styles.score}>82%</Text>

        <View style={styles.progressBackground}>
          <View style={[styles.progressFill, { width: '82%' }]} />
        </View>

        <Text style={styles.status}>Fertility: Good</Text>
      </View>

      {/* DISEASE STATUS CARD */}
      <View style={styles.card}>
        <View style={styles.row}>
          <Text style={styles.cardTitle}>Crop Disease Status</Text>
          <View style={styles.badgeHealthy}>
            <Text style={styles.badgeText}>Healthy</Text>
          </View>
        </View>

        <Text style={styles.confidence}>
          AI Confidence: 94%
        </Text>
      </View>

      {/* RECOMMENDED CROP CARD */}
      <View style={styles.card}>
        <Text style={styles.cardTitle}>Recommended Crop</Text>
        <Text style={styles.recommendCrop}>Maize 🌽</Text>
        <Text style={styles.successRate}>
          Success Probability: 87%
        </Text>
      </View>

      {/* QUICK ACTIONS */}
      <Text style={styles.sectionTitle}>Quick Actions</Text>

      <View style={styles.actionsContainer}>
        <TouchableOpacity
          style={styles.actionBtn}
          onPress={() => navigation.navigate('DiseaseDetection')}
        >
          <Text style={styles.actionText}>Scan Leaf</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.actionBtn}
          onPress={() => navigation.navigate('SoilRecommendation')}
        >
          <Text style={styles.actionText}>Soil Report</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.actionBtn}
          onPress={() => navigation.navigate('Alerts')}
        >
          <Text style={styles.actionText}>View Alerts</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F1F8E9',
    paddingHorizontal: 20,
  },

  header: {
    marginTop: 20,
    marginBottom: 20,
  },

  welcome: {
    fontSize: 24,
    fontWeight: '700',
    color: '#1B5E20',
  },

  subHeader: {
    fontSize: 14,
    color: '#666',
    marginTop: 4,
  },

  mainCard: {
    backgroundColor: '#2E7D32',
    padding: 20,
    borderRadius: 20,
    marginBottom: 20,
  },

  cardTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#fff',
  },

  score: {
    fontSize: 40,
    fontWeight: '800',
    color: '#fff',
    marginVertical: 10,
  },

  progressBackground: {
    height: 8,
    backgroundColor: 'rgba(255,255,255,0.3)',
    borderRadius: 10,
  },

  progressFill: {
    height: 8,
    backgroundColor: '#A5D6A7',
    borderRadius: 10,
  },

  status: {
    marginTop: 10,
    color: '#E8F5E9',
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

  badgeHealthy: {
    backgroundColor: '#C8E6C9',
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: 20,
  },

  badgeText: {
    color: '#1B5E20',
    fontWeight: '600',
  },

  confidence: {
    marginTop: 8,
    color: '#555',
  },

  recommendCrop: {
    fontSize: 22,
    fontWeight: '700',
    marginVertical: 8,
    color: '#2E7D32',
  },

  successRate: {
    color: '#666',
  },

  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    marginVertical: 15,
    color: '#1B5E20',
  },

  actionsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 30,
  },

  actionBtn: {
    backgroundColor: '#2E7D32',
    paddingVertical: 12,
    paddingHorizontal: 15,
    borderRadius: 15,
  },

  actionText: {
    color: 'white',
    fontWeight: '600',
  },
});