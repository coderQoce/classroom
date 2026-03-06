import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useNavigation } from '@react-navigation/native';

import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import type { AuthStackParamList } from '../../navigation/types';
import { Button } from '../../components/Button';
import { colors, gradients } from '../../theme';
import { radius } from '../../theme/radius';
import { spacing } from '../../theme/spacing';
import { typography } from '../../theme/typography';

type Nav = NativeStackNavigationProp<AuthStackParamList>;

export function WelcomeScreen() {
  const navigation = useNavigation<Nav>();

  return (
    <View style={styles.root}>
      <LinearGradient colors={gradients.analytics} style={styles.hero}>
        <View style={styles.heroInner}>
          <View style={styles.logoBadge}>
            <Text style={styles.logoText}>Classroom</Text>
          </View>
          <Text style={styles.title}>The Complete Online School App</Text>
          <Text style={styles.subtitle}>
            Learn faster. Practice smarter. Track progress. Built for Nigerian students.
          </Text>
        </View>
      </LinearGradient>

      <View style={styles.body}>
        <View style={styles.illustration} />

        <View style={styles.ctaRow}>
          <Button title="Log In" onPress={() => navigation.navigate('Login')} />
          <Button
            title="Create Account"
            variant="secondary"
            onPress={() => navigation.navigate('Signup')}
            style={{ marginTop: spacing.sm }}
          />
        </View>

        <Text style={styles.smallPrint}>
          By continuing, you agree to our Terms and Privacy Policy.
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: colors.background,
  },
  hero: {
    paddingTop: 54,
    paddingHorizontal: spacing.xl,
    paddingBottom: spacing.xl,
    borderBottomLeftRadius: radius.lg,
    borderBottomRightRadius: radius.lg,
  },
  heroInner: {
    gap: spacing.sm,
  },
  logoBadge: {
    alignSelf: 'flex-start',
    paddingVertical: 10,
    paddingHorizontal: 14,
    borderRadius: radius.pill,
    backgroundColor: 'rgba(255,255,255,0.16)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.22)',
  },
  logoText: {
    color: '#FFFFFF',
    fontFamily: typography.fontFamily.bold,
    fontSize: typography.size.md,
    letterSpacing: 0.2,
  },
  title: {
    color: '#FFFFFF',
    fontSize: typography.size.xxl,
    lineHeight: 34,
    fontFamily: typography.fontFamily.bold,
  },
  subtitle: {
    color: 'rgba(255,255,255,0.88)',
    fontSize: typography.size.md,
    lineHeight: typography.lineHeight.md,
    fontFamily: typography.fontFamily.regular,
  },
  body: {
    flex: 1,
    paddingHorizontal: spacing.xl,
    paddingTop: spacing.xl,
  },
  illustration: {
    height: 180,
    borderRadius: radius.lg,
    backgroundColor: '#EEF6FF',
    borderWidth: 1,
    borderColor: '#D6E9FF',
    marginBottom: spacing.xl,
  },
  ctaRow: {
    marginTop: spacing.md,
  },
  smallPrint: {
    marginTop: spacing.lg,
    color: colors.textMuted,
    fontSize: typography.size.sm,
    lineHeight: 18,
  },
});
