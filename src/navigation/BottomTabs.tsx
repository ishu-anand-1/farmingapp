import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';

import DashboardScreen from '../screens/DashboardScreen';
import DiseaseDetectionScreen from '../screens/DiseaseDetectionScreen';
import SoilRecommendationScreen from '../screens/SoilRecommendationScreen';
import AlertsScreen from '../screens/AlertsScreen';
import HistoryScreen from '../screens/HistoryScreen';
import ProfileScreen from '../screens/ProfileScreen';

const Tab = createBottomTabNavigator();

export default function BottomTabs() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,

        tabBarActiveTintColor: '#2E7D32',
        tabBarInactiveTintColor: '#777',

        tabBarStyle: {
          backgroundColor: 'white',
          height: 65,
          paddingBottom: 8,
          paddingTop: 5,
          borderTopWidth: 0,
          elevation: 10,
        },

        tabBarLabelStyle: {
          fontSize: 11,
          fontWeight: '600',
        },

        tabBarIcon: ({ color, size }) => {
          if (route.name === 'Dashboard') {
            return <Ionicons name="grid" size={size} color={color} />;
          }

          if (route.name === 'Disease') {
            return (
              <MaterialCommunityIcons
                name="leaf"
                size={size}
                color={color}
              />
            );
          }

          if (route.name === 'Soil') {
            return (
              <MaterialCommunityIcons
                name="sprout"
                size={size}
                color={color}
              />
            );
          }

          if (route.name === 'Alerts') {
            return (
              <Ionicons
                name="notifications"
                size={size}
                color={color}
              />
            );
          }

          if (route.name === 'History') {
            return (
              <Ionicons
                name="time"
                size={size}
                color={color}
              />
            );
          }

          if (route.name === 'Profile') {
            return (
              <Ionicons
                name="person"
                size={size}
                color={color}
              />
            );
          }
        },
      })}
    >
      <Tab.Screen name="Dashboard" component={DashboardScreen} />
      <Tab.Screen name="Disease" component={DiseaseDetectionScreen} />
      <Tab.Screen name="Soil" component={SoilRecommendationScreen} />

      <Tab.Screen
        name="Alerts"
        component={AlertsScreen}
        options={{
          tabBarBadge: 3,
          tabBarBadgeStyle: {
            backgroundColor: '#D32F2F',
            color: 'white',
            fontSize: 10,
          },
        }}
      />

      <Tab.Screen name="History" component={HistoryScreen} />
      <Tab.Screen name="Profile" component={ProfileScreen} />
    </Tab.Navigator>
  );
}