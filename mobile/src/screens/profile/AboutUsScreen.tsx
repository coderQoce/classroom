import React from 'react';
import { Linking, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

import { ScreenShell } from '../ScreenShell';
import { Card } from '../../components/Card';
import { colors } from '../../theme';
import { radius } from '../../theme/radius';
import { spacing } from '../../theme/spacing';
import { typography } from '../../theme/typography';

export function AboutUsScreen() {
  return (
    <ScreenShell>
      <ScrollView contentContainerStyle={styles.container} showsVerticalScrollIndicator={false}>
        <Text style={styles.title}>About Us</Text>
        <Card>
          <Text style={styles.h}>Classroom</Text>
          <Text style={styles.meta}>
            Classroom helps students learn faster with subjects, practice tests, class discussions, and smart study advice.
          </Text>
          <View style={{ height: 12 }} />
          <Text style={styles.meta}>Version: 1.0.0</Text>
        </Card>

        <Text style={styles.sectionLabel}>Connect</Text>
        <Card style={styles.groupCard}>
          <LinkRow icon="globe-outline" title="Website" url="https://example.com" />
          <LinkRow icon="logo-instagram" title="Instagram" url="https://instagram.com" />
          <LinkRow icon="logo-x" title="X (Twitter)" url="https://x.com" />
          <LinkRow icon="logo-facebook" title="Facebook" url="https://facebook.com" />
          <LinkRow icon="mail-outline" title="Email" url="mailto:support@classroom.app" />
        </Card>
      </ScrollView>
    </ScreenShell>
  );
}

function LinkRow({
  icon,
  title,
  url,
}: {
  icon: keyof typeof Ionicons.glyphMap;
  title: string;
  url: string;
}) {
  return (
    <Pressable
      onPress={() => Linking.openURL(url)}
      style={({ pressed }) => [styles.row, pressed && { backgroundColor: colors.chatOtherBubble }]}
    >
      <View style={styles.iconWrap}>
        <Ionicons name={icon} size={18} color={colors.text} />
      </View>
      <Text style={styles.rowTitle}>{title}</Text>
      <View style={{ flex: 1 }} />
      <Ionicons name="chevron-forward" size={18} color={colors.textMuted} />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    padding: spacing.xl,
    paddingBottom: spacing.xl + 32,
    backgroundColor: colors.background,
  },
  title: {
    color: colors.text,
    fontSize: typography.size.lg,
    fontFamily: typography.fontFamily.semiBold,
    marginBottom: spacing.lg,
  },
  h: {
    color: colors.text,
    fontSize: typography.size.lg,
    fontFamily: typography.fontFamily.bold,
  },
  meta: {
    marginTop: 6,
    color: colors.textMuted,
    fontSize: typography.size.sm,
    lineHeight: 18,
  },
  sectionLabel: {
    marginTop: spacing.lg,
    marginBottom: spacing.sm,
    color: colors.textMuted,
    fontSize: typography.size.sm,
    fontFamily: typography.fontFamily.semiBold,
  },
  groupCard: {
    paddingVertical: 2,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    paddingVertical: 14,
    paddingHorizontal: 12,
    borderRadius: 12,
  },
  iconWrap: {
    width: 30,
    height: 30,
    borderRadius: radius.md,
    backgroundColor: colors.chatOtherBubble,
    borderWidth: 1,
    borderColor: colors.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  rowTitle: {
    color: colors.text,
    fontSize: typography.size.md,
    fontFamily: typography.fontFamily.semiBold,
  },
});
