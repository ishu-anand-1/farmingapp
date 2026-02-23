import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import IntroScreen from '../screens/IntroScreen';
import LoginScreen from '../screens/LoginScreen';
import OTPScreen from '../screens/OTPScreen';
import MainTabNavigator from './MainTabNavigator';

const Stack = createNativeStackNavigator();

export default function AppNavigator() {
  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName="Intro"
        screenOptions={{
          headerShown: false,
          animation: 'slide_from_right',
          contentStyle: { backgroundColor: '#F1F8E9' },
        }}
      >
        {/* Intro Screen */}
        <Stack.Screen
          name="Intro"
          component={IntroScreen}
        />

        {/* Login Screen */}
        <Stack.Screen
          name="Login"
          component={LoginScreen}
        />

        {/* OTP Screen */}
        <Stack.Screen
          name="OTP"
          component={OTPScreen}
        />

        {/* Main Application (Bottom Tabs) */}
        <Stack.Screen
          name="MainApp"
          component={MainTabNavigator}
          options={{
            animation: 'fade',
          }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}