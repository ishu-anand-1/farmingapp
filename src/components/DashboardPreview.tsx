import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Svg, { Circle, Rect } from 'react-native-svg';

function CircularRing({ percent, label }: { percent: number; label: string }) {
  const radius = 45;
  const stroke = 8;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (percent / 100) * circumference;

  return (
    <View style={{ alignItems: 'center', marginHorizontal: 15 }}>
      <Svg width={110} height={110}>
        <Circle
          cx="55"
          cy="55"
          r={radius}
          stroke="#E0E0E0"
          strokeWidth={stroke}
          fill="none"
        />
        <Circle
          cx="55"
          cy="55"
          r={radius}
          stroke="#2E7D32"
          strokeWidth={stroke}
          fill="none"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          strokeLinecap="round"
        />
      </Svg>
      <Text style={styles.ringPercent}>{percent}%</Text>
      <Text style={styles.ringLabel}>{label}</Text>
    </View>
  );
}

function NutrientBar({ label, value }: { label: string; value: number }) {
  return (
    <View style={{ marginVertical: 6 }}>
      <Text style={styles.nutrientLabel}>{label}</Text>
      <View style={styles.barBackground}>
        <View
          style={[
            styles.barFill,
            { width: `${value}%` },
          ]}
        />
      </View>
    </View>
  );
}

export default function DashboardPreview() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>AI Smart Dashboard</Text>

      {/* Rings Section */}
      <View style={styles.ringContainer}>
        <CircularRing percent={82} label="Soil Health" />
        <CircularRing percent={87} label="Crop Success" />
      </View>

      {/* Disease Card */}
      <View style={styles.card}>
        <Text style={styles.cardTitle}>Disease Detection</Text>
        <Text style={styles.cardText}>Leaf Status: Healthy</Text>
        <Text style={styles.cardSub}>Confidence: 94%</Text>
      </View>

      {/* NPK Section */}
      <View style={styles.card}>
        <Text style={styles.cardTitle}>Soil Nutrients (NPK)</Text>
        <NutrientBar label="Nitrogen (N)" value={70} />
        <NutrientBar label="Phosphorus (P)" value={65} />
        <NutrientBar label="Potassium (K)" value={80} />
      </View>

      {/* AI Explanation */}
      <View style={styles.card}>
        <Text style={styles.cardTitle}>AI Explanation</Text>
        <Text style={styles.cardText}>
          Maize recommended because soil pH is optimal,
          nitrogen levels are moderate, and rainfall forecast is adequate.
        </Text>
      </View>

      <Text style={styles.cta}>Start Smart Farming 🚀</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    paddingHorizontal: 20,
  },

  title: {
    fontSize: 26,
    fontWeight: '700',
    marginBottom: 25,
    color: '#1B5E20',
  },

  ringContainer: {
    flexDirection: 'row',
    marginBottom: 25,
  },

  ringPercent: {
    position: 'absolute',
    top: 40,
    fontSize: 16,
    fontWeight: '700',
    color: '#2E7D32',
  },

  ringLabel: {
    marginTop: 8,
    fontSize: 14,
    fontWeight: '600',
    color: '#333',
  },

  card: {
    backgroundColor: 'white',
    width: '100%',
    padding: 18,
    borderRadius: 16,
    marginBottom: 18,
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 10,
    elevation: 4,
  },

  cardTitle: {
    fontSize: 16,
    fontWeight: '700',
    marginBottom: 10,
    color: '#2E7D32',
  },

  cardText: {
    fontSize: 14,
    color: '#444',
  },

  cardSub: {
    fontSize: 13,
    marginTop: 4,
    color: '#777',
  },

  nutrientLabel: {
    fontSize: 13,
    marginBottom: 4,
    color: '#333',
  },

  barBackground: {
    height: 8,
    backgroundColor: '#E0E0E0',
    borderRadius: 6,
  },

  barFill: {
    height: 8,
    backgroundColor: '#4CAF50',
    borderRadius: 6,
  },

  cta: {
    marginTop: 20,
    fontSize: 18,
    fontWeight: '700',
    color: '#2E7D32',
  },
});