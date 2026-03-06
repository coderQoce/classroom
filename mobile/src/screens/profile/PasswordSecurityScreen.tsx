import React, { useState } from 'react';
import { Alert, Pressable, ScrollView, StyleSheet, Switch, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';

import { ScreenShell } from '../ScreenShell';
import { Card } from '../../components/Card';
import { colors } from '../../theme';
import { radius } from '../../theme/radius';
import { spacing } from '../../theme/spacing';
import { typography } from '../../theme/typography';

export function PasswordSecurityScreen() {
  const navigation = useNavigation<any>();
  const [autoLogin, setAutoLogin] = useState(true);
  const [faceId, setFaceId] = useState(false);

  return (
    <ScreenShell>
      <ScrollView contentContainerStyle={styles.container} showsVerticalScrollIndicator={false}>
        <Text style={styles.title}>Password & Security</Text>

        <Text style={styles.sectionLabel}>Password</Text>
        <Card style={styles.groupCard}>
          <Row icon="key-outline" title="Change password" onPress={() => navigation.navigate('ChangePassword')} />
        </Card>

        <Text style={styles.sectionLabel}>Login</Text>
        <Card style={styles.groupCard}>
          <Row
            icon="log-in-outline"
            title="Auto login"
            subtitle="Keep you signed in on this device"
            right={<Switch value={autoLogin} onValueChange={setAutoLogin} />}
            onPress={() => setAutoLogin((v) => !v)}
          />
          <Row
            icon="scan-outline"
            title="Login with Face ID"
            subtitle="Use biometrics to unlock"
            right={<Switch value={faceId} onValueChange={setFaceId} />}
            onPress={() => setFaceId((v) => !v)}
          />
        </Card>

        <Text style={styles.sectionLabel}>Sessions</Text>
        <Card style={styles.groupCard}>
          <Row
            icon="exit-outline"
            title="Log out from all devices"
            destructive
            onPress={() => Alert.alert('Logged out', 'You have been logged out from all devices.')}
          />
        </Card>
      </ScrollView>
    </ScreenShell>
  );
}

function Row({
  icon,
  title,
  subtitle,
  right,
  destructive,
  onPress,
}: {
  icon: keyof typeof Ionicons.glyphMap;
  title: string;
  subtitle?: string;
  right?: React.ReactNode;
  destructive?: boolean;
  onPress: () => void;
}) {
  const titleColor = destructive ? colors.danger : colors.text;
  const iconColor = destructive ? colors.danger : colors.text;

  return (
    <Pressable onPress={onPress} style={({ pressed }) => [styles.row, pressed && { backgroundColor: colors.chatOtherBubble }]}>
      <View style={styles.iconWrap}>
        <Ionicons name={icon} size={18} color={iconColor} />
      </View>
      <View style={{ flex: 1 }}>
        <Text style={[styles.rowTitle, { color: titleColor }]}>{title}</Text>
        {subtitle ? <Text style={styles.rowSub}>{subtitle}</Text> : null}
      </View>
      {right ? <View style={styles.rowRight}>{right}</View> : <Ionicons name="chevron-forward" size={18} color={colors.textMuted} />}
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
  rowSub: {
    marginTop: 3,
    color: colors.textMuted,
    fontSize: typography.size.sm,
    lineHeight: 18,
  },
  rowRight: {
    justifyContent: 'center',
    alignItems: 'flex-end',
  },
});
