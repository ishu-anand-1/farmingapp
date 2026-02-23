import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
} from 'react-native';

export default function SoilRecommendationScreen() {
  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <Text style={styles.title}>Soil Recommendation System</Text>
      <Text style={styles.subtitle}>
        AI-based soil fertility analysis & crop suggestion
      </Text>

      {/* SOIL PARAMETERS CARD */}
      <View style={styles.card}>
        <Text style={styles.cardTitle}>Soil Parameters</Text>

        <SoilBar label="pH Level" value={68} display="6.8 (Optimal)" />
        <SoilBar label="Nitrogen (N)" value={60} display="Moderate" />
        <SoilBar label="Phosphorus (P)" value={75} display="Good" />
        <SoilBar label="Potassium (K)" value={85} display="High" />
      </View>

      {/* FERTILITY STATUS */}
      <View style={styles.statusCard}>
        <Text style={styles.statusTitle}>Overall Fertility</Text>
        <Text style={styles.statusValue}>Good 🌱</Text>
      </View>

      {/* RECOMMENDED CROP */}
      <View style={styles.card}>
        <Text style={styles.cardTitle}>Recommended Crop</Text>
        <Text style={styles.crop}>Wheat 🌾</Text>

        <Text style={styles.probLabel}>Success Probability</Text>
        <View style={styles.progressBackground}>
          <View style={[styles.progressFill, { width: '78%' }]} />
        </View>
        <Text style={styles.percent}>78%</Text>
      </View>

      {/* FERTILIZER ADVISORY */}
      <View style={styles.card}>
        <Text style={styles.cardTitle}>Fertilizer Advisory</Text>
        <Text style={styles.advisory}>
          • Increase Nitrogen by 15%
        </Text>
        <Text style={styles.advisory}>
          • Maintain current Phosphorus levels
        </Text>
        <Text style={styles.advisory}>
          • Reduce excess Potassium application
        </Text>
      </View>
    </ScrollView>
  );
}

/* Reusable Soil Bar Component */
const SoilBar = ({
  label,
  value,
  display,
}: {
  label: string;
  value: number;
  display: string;
}) => (
  <View style={{ marginBottom: 15 }}>
    <Text style={styles.barLabel}>{label}</Text>

    <View style={styles.progressBackground}>
      <View style={[styles.progressFillGreen, { width: `${value}%` }]} />
    </View>

    <Text style={styles.barValue}>{display}</Text>
  </View>
);

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F1F8E9',
    paddingHorizontal: 20,
  },

  title: {
    fontSize: 22,
    fontWeight: '700',
    marginTop: 20,
    color: '#1B5E20',
  },

  subtitle: {
    fontSize: 14,
    color: '#666',
    marginBottom: 20,
  },

  card: {
    backgroundColor: 'white',
    padding: 20,
    borderRadius: 20,
    marginBottom: 20,
    elevation: 3,
  },

  statusCard: {
    backgroundColor: '#2E7D32',
    padding: 20,
    borderRadius: 20,
    marginBottom: 20,
  },

  statusTitle: {
    color: '#E8F5E9',
    fontSize: 14,
  },

  statusValue: {
    fontSize: 22,
    fontWeight: '700',
    color: 'white',
    marginTop: 5,
  },

  cardTitle: {
    fontSize: 16,
    fontWeight: '700',
    marginBottom: 15,
    color: '#1B5E20',
  },

  crop: {
    fontSize: 22,
    fontWeight: '700',
    color: '#2E7D32',
    marginBottom: 10,
  },

  probLabel: {
    fontSize: 14,
    marginTop: 10,
  },

  progressBackground: {
    height: 8,
    backgroundColor: '#E0E0E0',
    borderRadius: 10,
    marginTop: 5,
  },

  progressFill: {
    height: 8,
    backgroundColor: '#2E7D32',
    borderRadius: 10,
  },

  progressFillGreen: {
    height: 8,
    backgroundColor: '#4CAF50',
    borderRadius: 10,
  },

  percent: {
    marginTop: 5,
    fontSize: 13,
    color: '#555',
  },

  advisory: {
    marginTop: 6,
    fontSize: 14,
    color: '#444',
  },

  barLabel: {
    fontSize: 13,
    color: '#555',
  },

  barValue: {
    fontSize: 12,
    color: '#777',
    marginTop: 4,
  },
});