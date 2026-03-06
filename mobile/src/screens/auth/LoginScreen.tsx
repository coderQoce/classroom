import React, { useState } from 'react';
import { Image, Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';

import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import type { AuthStackParamList } from '../../navigation/types';
import { Button } from '../../components/Button';
import { ScreenShell } from '../ScreenShell';
import { colors } from '../../theme';
import { spacing } from '../../theme/spacing';
import { typography } from '../../theme/typography';
import { useSession } from '../../state/session';

type Nav = NativeStackNavigationProp<AuthStackParamList>;

export function LoginScreen() {
  const navigation = useNavigation<Nav>();
  const { classLevel, login, setClassLevel } = useSession();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  return (
    <ScreenShell>
      <View style={styles.container}>
        <View style={styles.illustrationsWrap}>
          <View style={[styles.ill, styles.ill1]}>
            <Image source={require('../../../assets/logo.jpg')} style={styles.illImg} />
          </View>
          <View style={[styles.ill, styles.ill2]}>
            <Image source={require('../../../assets/logo.jpg')} style={styles.illImg} />
          </View>
          <View style={[styles.ill, styles.ill3]}>
            <Image source={require('../../../assets/logo.jpg')} style={styles.illImg} />
          </View>
          <View style={[styles.ill, styles.ill4]}>
            <Image source={require('../../../assets/logo.jpg')} style={styles.illImg} />
          </View>
        </View>

        <Text style={styles.h1}>Log in to continue your{`\n`}learning journey</Text>

        <View style={{ marginTop: spacing.xl }}>
          <Text style={styles.label}>Email</Text>
          <TextInput
            value={email}
            onChangeText={setEmail}
            autoCapitalize="none"
            keyboardType="email-address"
            placeholder=""
            placeholderTextColor={colors.textMuted}
            style={styles.underline}
          />

          <Text style={[styles.label, { marginTop: spacing.lg }]}>Password</Text>
          <TextInput
            value={password}
            onChangeText={setPassword}
            secureTextEntry
            placeholder=""
            placeholderTextColor={colors.textMuted}
            style={styles.underline}
          />

          <Button
            title="Log in"
            onPress={() => {
              if (!classLevel) setClassLevel('JSS1');
              login();
            }}
            style={{ marginTop: spacing.xl }}
          />

          <View style={styles.dividerRow}>
            <View style={styles.divider} />
            <Text style={styles.dividerText}>Other login options</Text>
            <View style={styles.divider} />
          </View>

          <View style={styles.socialRow}>
            <Pressable style={({ pressed }) => [styles.socialBtn, pressed && { opacity: 0.85 }]}>
              <Text style={styles.socialText}>G</Text>
            </Pressable>
            <Pressable style={({ pressed }) => [styles.socialBtn, pressed && { opacity: 0.85 }]}>
              <Text style={styles.socialText}>f</Text>
            </Pressable>
            <Pressable style={({ pressed }) => [styles.socialBtn, pressed && { opacity: 0.85 }]}>
              <Text style={styles.socialText}></Text>
            </Pressable>
          </View>
        </View>

        <View style={{ flex: 1 }} />

        <View style={styles.bottomRow}>
          <Text style={styles.bottom}>Don't have an account?</Text>
          <Pressable onPress={() => navigation.navigate('Signup')} hitSlop={6}>
            <Text style={styles.link}>Sign up</Text>
          </Pressable>
        </View>
      </View>
    </ScreenShell>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: spacing.xl,
    backgroundColor: colors.background,
  },
  illustrationsWrap: {
    height: 74,
    marginTop: spacing.md,
    marginBottom: spacing.xl,
    alignSelf: 'center',
    width: 220,
  },
  ill: {
    width: 44,
    height: 44,
    borderRadius: 14,
    backgroundColor: colors.chatOtherBubble,
    borderWidth: 1,
    borderColor: colors.border,
    overflow: 'hidden',
    alignItems: 'center',
    justifyContent: 'center',
    position: 'absolute',
  },
  ill1: {
    left: 12,
    top: 10,
    transform: [{ rotate: '-8deg' }],
  },
  ill2: {
    left: 74,
    top: 0,
    transform: [{ rotate: '10deg' }],
  },
  ill3: {
    left: 128,
    top: 18,
    transform: [{ rotate: '-4deg' }],
  },
  ill4: {
    left: 176,
    top: 6,
    transform: [{ rotate: '6deg' }],
  },
  illImg: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  h1: {
    textAlign: 'center',
    fontSize: 22,
    lineHeight: 30,
    fontFamily: typography.fontFamily.semiBold,
    color: colors.text,
  },
  label: {
    color: colors.textMuted,
    fontSize: typography.size.md,
    marginBottom: 8,
  },
  underline: {
    height: 44,
    paddingHorizontal: 0,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
    color: colors.text,
    fontSize: typography.size.md,
  },
  dividerRow: {
    marginTop: spacing.xl,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
  },
  divider: {
    flex: 1,
    height: 1,
    backgroundColor: colors.border,
  },
  dividerText: {
    color: colors.textMuted,
    fontSize: typography.size.sm,
  },
  socialRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: spacing.md,
    marginTop: spacing.lg,
  },
  socialBtn: {
    width: 54,
    height: 44,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: colors.border,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.surface,
  },
  socialText: {
    color: colors.text,
    fontSize: 18,
    fontFamily: typography.fontFamily.semiBold,
  },
  bottomRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 6,
    paddingVertical: spacing.lg,
  },
  bottom: {
    textAlign: 'center',
    color: colors.textMuted,
    fontSize: typography.size.sm,
  },
  link: {
    color: colors.primary,
    fontFamily: typography.fontFamily.semiBold,
  },
});
