import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { Colors } from '../constants/colors';

export default function LoginScreen() {
  const [mobile, setMobile] = useState('');
  const navigation = useNavigation<any>();

  const handleSendOTP = () => {
    navigation.navigate('OTP');
  };

  const handleGoToDashboard = () => {
    navigation.navigate('MainApp', {
      screen: 'Dashboard',
    });
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Login</Text>

      <TextInput
        placeholder="Enter Mobile Number"
        keyboardType="phone-pad"
        value={mobile}
        onChangeText={setMobile}
        style={styles.input}
        maxLength={10}
      />

      {/* Send OTP Button */}
      <TouchableOpacity
        style={styles.primaryButton}
        onPress={handleSendOTP}
      >
        <Text style={styles.buttonText}>Send OTP</Text>
      </TouchableOpacity>

      {/* Direct Dashboard Button (Demo Mode) */}
      <TouchableOpacity
        style={styles.secondaryButton}
        onPress={handleGoToDashboard}
      >
        <Text style={styles.secondaryText}>
          Go to Dashboard (Demo)
        </Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    padding: 25,
    backgroundColor: '#F1F8E9',
  },

  title: {
    fontSize: 28,
    fontWeight: '700',
    marginBottom: 30,
    color: '#1B5E20',
  },

  input: {
    borderWidth: 1,
    borderColor: '#C8E6C9',
    backgroundColor: 'white',
    padding: 15,
    borderRadius: 15,
    marginBottom: 20,
  },

  primaryButton: {
    backgroundColor: Colors.primary,
    paddingVertical: 15,
    borderRadius: 25,
    alignItems: 'center',
    marginBottom: 15,
  },

  buttonText: {
    color: 'white',
    fontWeight: '700',
    fontSize: 16,
  },

  secondaryButton: {
    paddingVertical: 15,
    borderRadius: 25,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#2E7D32',
  },

  secondaryText: {
    color: '#2E7D32',
    fontWeight: '600',
  },
});