import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';

import { ScreenShell } from '../ScreenShell';
import { Card } from '../../components/Card';
import { Button } from '../../components/Button';
import { colors } from '../../theme';
import { spacing } from '../../theme/spacing';
import { typography } from '../../theme/typography';
import { useSession } from '../../state/session';

export function ProfileScreen() {
  const navigation = useNavigation<any>();
  const { classLevel, logout } = useSession();

  return (
    <ScreenShell>
      <View style={styles.container}>
        <Card>
          <View style={styles.profileRow}>
            <View style={styles.avatar} />
            <View style={{ flex: 1 }}>
              <Text style={styles.name}>Student</Text>
              <Text style={styles.meta}>Class: {classLevel ?? '—'}</Text>
            </View>
            <Pressable onPress={() => navigation.navigate('Settings')} style={{ padding: 8 }}>
              <Ionicons name="settings-outline" size={20} color={colors.textMuted} />
            </Pressable>
          </View>
        </Card>

        <Card style={{ marginTop: spacing.lg }}>
          <Text style={styles.sectionTitle}>Account</Text>
          <Button title="Edit Profile" variant="secondary" onPress={() => navigation.navigate('EditProfile')} />
          <Button title="Manage Subjects" variant="secondary" onPress={() => navigation.navigate('ManageSubjects')} style={{ marginTop: spacing.sm }} />
          <Button title="Log Out" onPress={() => logout()} style={{ marginTop: spacing.sm }} />
        </Card>
      </View>
    </ScreenShell>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: spacing.xl,
  },
  profileRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
  },
  avatar: {
    width: 56,
    height: 56,
    borderRadius: 18,
    backgroundColor: '#D6E9FF',
    borderWidth: 1,
    borderColor: '#BBD7F5',
  },
  name: {
    color: colors.text,
    fontSize: typography.size.lg,
    fontFamily: typography.fontFamily.bold,
  },
  meta: {
    marginTop: 2,
    color: colors.textMuted,
    fontSize: typography.size.sm,
  },
  sectionTitle: {
    color: colors.text,
    fontSize: typography.size.md,
    fontFamily: typography.fontFamily.semiBold,
    marginBottom: spacing.md,
  },
});
