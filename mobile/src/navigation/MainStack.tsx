import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import type { MainStackParamList } from './types';
import { MainTabs } from './MainTabs';
import { SettingsScreen } from '../screens/profile/SettingsScreen';
import { PasswordSecurityScreen } from '../screens/profile/PasswordSecurityScreen';
import { ChangePasswordScreen } from '../screens/profile/ChangePasswordScreen';
import { LanguageScreen } from '../screens/profile/LanguageScreen';
import { AboutUsScreen } from '../screens/profile/AboutUsScreen';
import { HelpCenterScreen } from '../screens/profile/HelpCenterScreen';
import { EditProfileScreen } from '../screens/profile/EditProfileScreen';
import { ManageSubjectsScreen } from '../screens/subjects/ManageSubjectsScreen';
import { SubjectLearningScreen } from '../screens/subjects/SubjectLearningScreen';
import { AssignmentsScreen } from '../screens/assignments/AssignmentsScreen';
import { TakeTestScreen } from '../screens/tests/TakeTestScreen';
import { FriendsScreen } from '../screens/classroom/FriendsScreen';
import { GroupChatScreen } from '../screens/classroom/GroupChatScreen';
import { NotificationsScreen } from '../screens/main/NotificationsScreen';
import { ArchivedChatsScreen } from '../screens/classroom/ArchivedChatsScreen';
import { ChatThreadScreen } from '../screens/classroom/ChatThreadScreen';
import { colors } from '../theme';

const Stack = createNativeStackNavigator<MainStackParamList>();

export function MainStack() {
  return (
    <Stack.Navigator
      screenOptions={{
        headerTitleStyle: { color: colors.text },
        headerTintColor: colors.text,
        headerShadowVisible: false,
        headerStyle: { backgroundColor: colors.background },
        contentStyle: { backgroundColor: colors.background },
      }}
    >
      <Stack.Screen name="Tabs" component={MainTabs} options={{ headerShown: false }} />
      <Stack.Screen name="Settings" component={SettingsScreen} options={{ headerShown: false }} />
      <Stack.Screen name="Notifications" component={NotificationsScreen} options={{ title: 'Notifications' }} />
      <Stack.Screen
        name="PasswordSecurity"
        component={PasswordSecurityScreen}
        options={{ title: 'Password & Security' }}
      />
      <Stack.Screen name="ChangePassword" component={ChangePasswordScreen} options={{ title: 'Change Password' }} />
      <Stack.Screen name="Language" component={LanguageScreen} options={{ title: 'Language' }} />
      <Stack.Screen name="AboutUs" component={AboutUsScreen} options={{ title: 'About Us' }} />
      <Stack.Screen name="HelpCenter" component={HelpCenterScreen} options={{ title: 'Help Center' }} />
      <Stack.Screen name="EditProfile" component={EditProfileScreen} options={{ title: 'Edit Profile' }} />
      <Stack.Screen name="ManageSubjects" component={ManageSubjectsScreen} options={{ title: 'Manage Subjects' }} />
      <Stack.Screen name="ArchivedChats" component={ArchivedChatsScreen} options={{ title: 'Archived' }} />
      <Stack.Screen
        name="ChatThread"
        component={ChatThreadScreen}
        options={({ route }) => ({ title: route.params.title })}
      />
      <Stack.Screen
        name="SubjectLearning"
        component={SubjectLearningScreen}
        options={({ route }) => ({ title: route.params.subjectName })}
      />
      <Stack.Screen name="Assignments" component={AssignmentsScreen} options={{ title: 'Assignments' }} />
      <Stack.Screen name="TakeTest" component={TakeTestScreen} options={{ title: 'Take Test' }} />
      <Stack.Screen name="Friends" component={FriendsScreen} options={{ title: 'Friends' }} />
      <Stack.Screen
        name="GroupChat"
        component={GroupChatScreen}
        options={({ route }) => ({ title: route.params.groupName })}
      />
    </Stack.Navigator>
  );
}
