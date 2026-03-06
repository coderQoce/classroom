import React from 'react';
import { StyleSheet, Switch, Text, View } from 'react-native';

import { ScreenShell } from '../ScreenShell';
import { Card } from '../../components/Card';
import { Button } from '../../components/Button';
import { colors } from '../../theme';
import { spacing } from '../../theme/spacing';
import { typography } from '../../theme/typography';
import { useSession } from '../../state/session';

export function ProfileScreen() {
  const { classLevel, logout } = useSession();

  return (
    <ScreenShell>
      <View style={styles.container}>
        <Text style={styles.h1}>Profile</Text>
        <Text style={styles.sub}>Manage your account and preferences.</Text>

        <Card style={{ marginTop: spacing.lg }}>
          <View style={styles.profileRow}>
            <View style={styles.avatar} />
            <View style={{ flex: 1 }}>
              <Text style={styles.name}>Student</Text>
              <Text style={styles.meta}>Class: {classLevel ?? '—'}</Text>
            </View>
          </View>
        </Card>

        <Card style={{ marginTop: spacing.lg }}>
          <Text style={styles.sectionTitle}>Settings</Text>

          <Row title="Notifications" right={<Switch value={true} onValueChange={() => {}} />} />
          <Row title="Dark mode" right={<Switch value={false} onValueChange={() => {}} />} />
          <Row title="Privacy" right={<Text style={styles.link}>Manage</Text>} />

          <Button title="Edit Profile" variant="secondary" onPress={() => {}} style={{ marginTop: spacing.md }} />
          <Button title="Log Out" onPress={() => logout()} style={{ marginTop: spacing.sm }} />
        </Card>
      </View>
    </ScreenShell>
  );
}

function Row({ title, right }: { title: string; right: React.ReactNode }) {
  return (
    <View style={styles.row}>
      <Text style={styles.rowTitle}>{title}</Text>
      <View style={styles.rowRight}>{right}</View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: spacing.xl,
  },
  h1: {
    fontSize: typography.size.xl,
    fontFamily: typography.fontFamily.bold,
    color: colors.text,
  },
  sub: {
    marginTop: spacing.xs,
    color: colors.textMuted,
    fontSize: typography.size.md,
    lineHeight: typography.lineHeight.md,
  },
  profileRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
  },
  avatar: {
    width: 52,
    height: 52,
    borderRadius: 16,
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
    marginBottom: spacing.sm,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    borderTopWidth: 1,
    borderTopColor: colors.border,
  },
  rowTitle: {
    flex: 1,
    color: colors.text,
    fontSize: typography.size.md,
  },
  rowRight: {
    justifyContent: 'center',
    alignItems: 'flex-end',
  },
  link: {
    color: colors.primary,
    fontFamily: typography.fontFamily.semiBold,
  },
});
