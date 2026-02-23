import React, { useState, useEffect, useRef } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Dimensions,
  Keyboard,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';

const { width } = Dimensions.get('window');

export default function OTPScreen() {
  const navigation = useNavigation<any>();
  const [otp, setOtp] = useState('');
  const [timer, setTimer] = useState(30);
  const inputRef = useRef<TextInput>(null);

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  useEffect(() => {
    if (timer === 0) return;

    const interval = setInterval(() => {
      setTimer((prev) => prev - 1);
    }, 1000);

    return () => clearInterval(interval);
  }, [timer]);

  const handleVerify = () => {
    Keyboard.dismiss();

    if (otp.length !== 6) return;

    // Demo Mode – no real verification
    navigation.replace("MainApp", {
  screen: "Dashboard",
});
  };

  const handleResend = () => {
    if (timer !== 0) return;

    setTimer(30);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Verify Mobile Number</Text>
      <Text style={styles.subtitle}>
        Enter the 6-digit OTP sent to your registered mobile number
      </Text>

      {/* Hidden Input */}
      <TextInput
        ref={inputRef}
        value={otp}
        onChangeText={(text) => setOtp(text.replace(/[^0-9]/g, ''))}
        keyboardType="number-pad"
        maxLength={6}
        style={styles.hiddenInput}
      />

      {/* OTP BOXES */}
      <View style={styles.otpContainer}>
        {Array(6)
          .fill(0)
          .map((_, index) => (
            <View
              key={index}
              style={[
                styles.otpBox,
                {
                  borderColor:
                    otp.length === index
                      ? '#2E7D32'
                      : '#C8E6C9',
                },
              ]}
            >
              <Text style={styles.otpText}>
                {otp[index] || ''}
              </Text>
            </View>
          ))}
      </View>

      {/* VERIFY BUTTON */}
      <TouchableOpacity
        style={[
          styles.button,
          { opacity: otp.length === 6 ? 1 : 0.6 },
        ]}
        disabled={otp.length !== 6}
        onPress={handleVerify}
      >
        <Text style={styles.buttonText}>
          Verify & Continue
        </Text>
      </TouchableOpacity>

      {/* RESEND */}
      <TouchableOpacity onPress={handleResend}>
        <Text style={styles.resend}>
          {timer === 0
            ? 'Resend OTP'
            : `Resend OTP in ${timer}s`}
        </Text>
      </TouchableOpacity>

      <Text style={styles.demoNote}>
        * Demo Mode – OTP verification is simulated
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F1F8E9',
    justifyContent: 'center',
    paddingHorizontal: 25,
  },

  title: {
    fontSize: 26,
    fontWeight: '700',
    marginBottom: 10,
    color: '#1B5E20',
  },

  subtitle: {
    fontSize: 14,
    color: '#555',
    marginBottom: 30,
  },

  hiddenInput: {
    position: 'absolute',
    opacity: 0,
  },

  otpContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 30,
  },

  otpBox: {
    width: width / 8,
    height: width / 8,
    borderWidth: 2,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'white',
  },

  otpText: {
    fontSize: 20,
    fontWeight: '700',
    color: '#1B5E20',
  },

  button: {
    backgroundColor: '#2E7D32',
    paddingVertical: 15,
    borderRadius: 25,
    alignItems: 'center',
    marginBottom: 15,
  },

  buttonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '700',
  },

  resend: {
    textAlign: 'center',
    color: '#2E7D32',
    fontWeight: '600',
  },

  demoNote: {
    marginTop: 30,
    textAlign: 'center',
    fontSize: 12,
    color: '#777',
  },
});