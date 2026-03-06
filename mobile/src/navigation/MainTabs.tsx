import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';

import type { MainTabParamList } from './types';
import HomeScreen from '../screens/main/HomeScreen';
import { LearningScreen } from '../screens/main/LearningScreen';
import { PracticeScreen } from '../screens/main/PracticeScreen';
import { ClassroomScreen } from '../screens/main/ClassroomScreen';
import { ProgressScreen } from '../screens/main/ProgressScreen';
import { colors } from '../theme';

const Tab = createBottomTabNavigator<MainTabParamList>();

export function MainTabs() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: colors.tabInactive,
        tabBarStyle: {
          borderTopColor: colors.border,
          backgroundColor: colors.background,
          height: 62,
          paddingBottom: 10,
          paddingTop: 8,
        },
        tabBarLabelStyle: { fontSize: 11 },
        tabBarIcon: ({ color, size }) => {
          const iconName = getIcon(route.name);
          return <Ionicons name={iconName} size={size} color={color} />;
        },
      })}
    >
      <Tab.Screen name="Home" component={HomeScreen} />
      <Tab.Screen name="Learning" component={LearningScreen} />
      <Tab.Screen name="Practice" component={PracticeScreen} />
      <Tab.Screen name="Classroom" component={ClassroomScreen} />
      <Tab.Screen name="Progress" component={ProgressScreen} />
    </Tab.Navigator>
  );
}

function getIcon(name: keyof MainTabParamList): keyof typeof Ionicons.glyphMap {
  switch (name) {
    case 'Home':
      return 'home-outline';
    case 'Learning':
      return 'play-circle-outline';
    case 'Practice':
      return 'clipboard-outline';
    case 'Classroom':
      return 'chatbubbles-outline';
    case 'Progress':
      return 'stats-chart-outline';
    default:
      return 'ellipse-outline';
  }
}
