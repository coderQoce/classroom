import React, { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Switch, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';

import { ScreenShell } from '../ScreenShell';
import { Card } from '../../components/Card';
import { colors } from '../../theme';
import { radius } from '../../theme/radius';
import { spacing } from '../../theme/spacing';
import { typography } from '../../theme/typography';
import { useSession } from '../../state/session';
import { useThemeMode } from '../../theme/ThemeProvider';

export function SettingsScreen() {
  const navigation = useNavigation<any>();
  const { logout } = useSession();
  const { mode, setMode } = useThemeMode();

  const [notifications, setNotifications] = useState(true);
  const darkMode = mode === 'dark';

  return (
    <ScreenShell>
      <ScrollView
        contentContainerStyle={styles.container}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.topBar}>
          <Pressable
            onPress={() => {
              if (navigation.canGoBack()) navigation.goBack();
            }}
            style={({ pressed }) => [styles.backBtn, pressed && { opacity: 0.85 }]}
            hitSlop={10}
          >
            <Ionicons name="chevron-back" size={22} color={colors.text} />
          </Pressable>
          <View style={{ flex: 1 }} />
        </View>

        <Text style={styles.title}>Profile</Text>

        <Card style={styles.profileCard}>
          <View style={styles.avatar} />
          <View style={{ flex: 1 }}>
            <Text style={styles.name}>Ronald Richards</Text>
            <Text style={styles.email}>ronaldrichards@gmail.com</Text>
          </View>
        </Card>

        <Text style={styles.sectionLabel}>Account</Text>
        <Card style={styles.groupCard}>
          <SettingRow icon="person-outline" title="Manage Profile" onPress={() => navigation.navigate('EditProfile')} />
          <SettingRow icon="lock-closed-outline" title="Password & Security" onPress={() => navigation.navigate('PasswordSecurity')} />
          <SettingRow
            icon="notifications-outline"
            title="Notifications"
            right={<Switch value={notifications} onValueChange={setNotifications} />}
            onPress={() => undefined}
          />
          <SettingRow icon="language-outline" title="Language" value="English" onPress={() => navigation.navigate('Language')} />
          <SettingRow icon="library-outline" title="Manage Subjects" onPress={() => navigation.navigate('ManageSubjects')} />
        </Card>

        <Text style={styles.sectionLabel}>Preferences</Text>
        <Card style={styles.groupCard}>
          <SettingRow icon="information-circle-outline" title="About Us" onPress={() => navigation.navigate('AboutUs')} />
          <SettingRow
            icon="color-palette-outline"
            title="Theme"
            value={darkMode ? 'Dark' : 'Light'}
            right={<Switch value={darkMode} onValueChange={(v) => setMode(v ? 'dark' : 'light')} />}
            onPress={() => undefined}
          />
        </Card>

        <Text style={styles.sectionLabel}>Support</Text>
        <Card style={styles.groupCard}>
          <SettingRow icon="help-circle-outline" title="Help Center" onPress={() => navigation.navigate('HelpCenter')} />
          <SettingRow icon="log-out-outline" title="Log out" destructive onPress={() => logout()} />
        </Card>
      </ScrollView>
    </ScreenShell>
  );
}

function SettingRow({
  icon,
  title,
  value,
  right,
  destructive,
  onPress,
}: {
  icon: keyof typeof Ionicons.glyphMap;
  title: string;
  value?: string;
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
      <Text style={[styles.rowTitle, { color: titleColor }]}>{title}</Text>

      <View style={{ flex: 1 }} />

      {typeof value === 'string' ? <Text style={styles.value}>{value}</Text> : null}
      {right ? <View style={styles.rowRight}>{right}</View> : null}
      <Ionicons name="chevron-forward" size={18} color={colors.textMuted} />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    padding: spacing.xl,
    paddingBottom: spacing.xl + 40,
    backgroundColor: colors.background,
  },
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.sm,
  },
  backBtn: {
    width: 40,
    height: 40,
    borderRadius: 999,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
  },
  title: {
    textAlign: 'center',
    color: colors.text,
    fontSize: typography.size.lg,
    fontFamily: typography.fontFamily.semiBold,
    marginBottom: spacing.lg,
  },
  profileCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    paddingVertical: 14,
  },
  avatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: colors.chatOtherBubble,
  },
  name: {
    color: colors.text,
    fontSize: typography.size.md,
    fontFamily: typography.fontFamily.semiBold,
  },
  email: {
    marginTop: 2,
    color: colors.textMuted,
    fontSize: typography.size.sm,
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
  value: {
    color: colors.textMuted,
    fontSize: typography.size.sm,
    marginRight: 6,
  },
  rowRight: {
    justifyContent: 'center',
    alignItems: 'flex-end',
    marginRight: 6,
  },
});
