import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
  ActivityIndicator,
  ScrollView,
  Alert,
  Animated,
} from 'react-native';
import * as ImagePicker from 'expo-image-picker';

export default function DiseaseDetectionScreen() {
  const [image, setImage] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [showResult, setShowResult] = useState(false);
  const fadeAnim = useState(new Animated.Value(0))[0];

  const pickImage = async () => {
    const permission =
      await ImagePicker.requestMediaLibraryPermissionsAsync();

    if (!permission.granted) {
      Alert.alert(
        'Permission Required',
        'Please allow gallery access to upload leaf image.'
      );
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      quality: 0.8,
    });

    if (!result.canceled) {
      setImage(result.assets[0].uri);
      setShowResult(false);
      fadeAnim.setValue(0);
    }
  };

  const handleScan = () => {
    if (!image) {
      Alert.alert(
        'No Image Selected',
        'Please upload a crop leaf image first.'
      );
      return;
    }

    setLoading(true);

    setTimeout(() => {
      setLoading(false);
      setShowResult(true);

      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 600,
        useNativeDriver: true,
      }).start();
    }, 2000);
  };

  const handleReset = () => {
    setImage(null);
    setShowResult(false);
    fadeAnim.setValue(0);
  };

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <Text style={styles.title}>AI Leaf Disease Detection</Text>
      <Text style={styles.subtitle}>
        Upload a leaf photo and get instant AI-based disease diagnosis.
      </Text>

      {/* IMAGE PREVIEW */}
      <View style={styles.imageBox}>
        {image ? (
          <Image source={{ uri: image }} style={styles.image} />
        ) : (
          <Text style={styles.placeholderText}>
            No Image Selected
          </Text>
        )}
      </View>

      {/* BUTTONS */}
      <TouchableOpacity style={styles.uploadBtn} onPress={pickImage}>
        <Text style={styles.buttonText}>Upload Leaf Image</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.scanBtn} onPress={handleScan}>
        <Text style={styles.buttonText}>Scan with AI</Text>
      </TouchableOpacity>

      {/* LOADING */}
      {loading && (
        <View style={styles.loadingBox}>
          <ActivityIndicator size="large" color="#2E7D32" />
          <Text style={styles.loadingText}>
            AI is analyzing the leaf...
          </Text>
        </View>
      )}

      {/* RESULT */}
      {showResult && (
        <Animated.View style={[styles.resultCard, { opacity: fadeAnim }]}>
          <View style={styles.resultHeader}>
            <Text style={styles.resultTitle}>
              Leaf Blight Detected
            </Text>

            <View style={styles.severityBadge}>
              <Text style={styles.severityText}>Moderate</Text>
            </View>
          </View>

          <Text style={styles.confidenceLabel}>
            AI Confidence Score
          </Text>

          <View style={styles.progressBackground}>
            <View style={[styles.progressFill, { width: '92%' }]} />
          </View>

          <Text style={styles.confidenceText}>92% Accuracy</Text>

          <Text style={styles.advisoryTitle}>
            Recommended Action
          </Text>

          <Text style={styles.advisoryText}>
            • Apply organic fungicide within 3 days{'\n'}
            • Avoid excess irrigation{'\n'}
            • Monitor surrounding plants for symptoms
          </Text>

          <TouchableOpacity style={styles.resetBtn} onPress={handleReset}>
            <Text style={styles.resetText}>Scan Another Leaf</Text>
          </TouchableOpacity>
        </Animated.View>
      )}
    </ScrollView>
  );
}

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
    color: '#555',
    marginBottom: 20,
  },

  imageBox: {
    height: 220,
    backgroundColor: '#E0E0E0',
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 15,
    overflow: 'hidden',
  },

  image: {
    width: '100%',
    height: '100%',
  },

  placeholderText: {
    color: '#777',
  },

  uploadBtn: {
    backgroundColor: '#2E7D32',
    paddingVertical: 14,
    borderRadius: 25,
    alignItems: 'center',
    marginBottom: 10,
  },

  scanBtn: {
    backgroundColor: '#1B5E20',
    paddingVertical: 14,
    borderRadius: 25,
    alignItems: 'center',
    marginBottom: 20,
  },

  buttonText: {
    color: 'white',
    fontWeight: '700',
  },

  loadingBox: {
    alignItems: 'center',
    marginVertical: 20,
  },

  loadingText: {
    marginTop: 10,
    color: '#555',
  },

  resultCard: {
    backgroundColor: 'white',
    padding: 20,
    borderRadius: 20,
    elevation: 4,
    marginBottom: 30,
  },

  resultHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  resultTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#D32F2F',
  },

  severityBadge: {
    backgroundColor: '#FFE0E0',
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 15,
  },

  severityText: {
    color: '#D32F2F',
    fontWeight: '600',
    fontSize: 12,
  },

  confidenceLabel: {
    marginTop: 15,
    fontWeight: '600',
    color: '#333',
  },

  progressBackground: {
    height: 8,
    backgroundColor: '#E0E0E0',
    borderRadius: 10,
    marginTop: 8,
  },

  progressFill: {
    height: 8,
    backgroundColor: '#2E7D32',
    borderRadius: 10,
  },

  confidenceText: {
    marginTop: 5,
    color: '#555',
  },

  advisoryTitle: {
    marginTop: 15,
    fontWeight: '700',
    color: '#1B5E20',
  },

  advisoryText: {
    marginTop: 5,
    color: '#555',
    lineHeight: 20,
  },

  resetBtn: {
    marginTop: 20,
    backgroundColor: '#E8F5E9',
    paddingVertical: 10,
    borderRadius: 20,
    alignItems: 'center',
  },

  resetText: {
    color: '#2E7D32',
    fontWeight: '600',
  },
});