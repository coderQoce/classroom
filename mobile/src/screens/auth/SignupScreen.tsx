import React, { useState } from 'react';
import { Image, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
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

export function SignupScreen() {
  const navigation = useNavigation<Nav>();
  const { login, setClassLevel: setClassLevelInSession } = useSession();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [schoolName, setSchoolName] = useState('');
  const [classLevel, setClassLevel] = useState('');
  const [state, setState] = useState('');
  const [studentId, setStudentId] = useState('');
  const [phone, setPhone] = useState('');

  return (
    <ScreenShell>
      <ScrollView contentContainerStyle={styles.container} keyboardShouldPersistTaps="handled" showsVerticalScrollIndicator={false}>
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

        <Text style={styles.h1}>Create your account</Text>

        <View style={{ marginTop: spacing.xl }}>
          <View style={styles.twoColRow}>
            <View style={styles.fieldHalf}>
              <Text style={styles.label}>Full name</Text>
              <TextInput value={name} onChangeText={setName} placeholder="" placeholderTextColor={colors.textMuted} style={styles.underline} />
            </View>
            <View style={styles.fieldHalf}>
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
            </View>
          </View>

          <View style={[styles.twoColRow, { marginTop: spacing.lg }]}>
            <View style={styles.fieldHalf}>
              <Text style={styles.label}>Phone number</Text>
              <TextInput
                value={phone}
                onChangeText={setPhone}
                autoCapitalize="none"
                keyboardType="phone-pad"
                placeholder=""
                placeholderTextColor={colors.textMuted}
                style={styles.underline}
              />
            </View>
            <View style={styles.fieldHalf}>
              <Text style={styles.label}>State</Text>
              <TextInput value={state} onChangeText={setState} placeholder="" placeholderTextColor={colors.textMuted} style={styles.underline} />
            </View>
          </View>

          <View style={[styles.twoColRow, { marginTop: spacing.lg }]}>
            <View style={styles.fieldHalf}>
              <Text style={styles.label}>School name</Text>
              <TextInput
                value={schoolName}
                onChangeText={setSchoolName}
                placeholder=""
                placeholderTextColor={colors.textMuted}
                style={styles.underline}
              />
            </View>
            <View style={styles.fieldHalf}>
              <Text style={styles.label}>Class level</Text>
              <TextInput
                value={classLevel}
                onChangeText={setClassLevel}
                autoCapitalize="characters"
                placeholder=""
                placeholderTextColor={colors.textMuted}
                style={styles.underline}
              />
            </View>
          </View>

          <Text style={[styles.label, { marginTop: spacing.lg }]}>Student ID (optional)</Text>
          <TextInput
            value={studentId}
            onChangeText={setStudentId}
            autoCapitalize="none"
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
            title="Sign up"
            onPress={() => {
              const normalized = classLevel.trim().toUpperCase();
              const allowed = ['JSS1', 'JSS2', 'JSS3', 'SSS1', 'SSS2', 'SSS3', 'WAEC', 'NECO', 'JAMB'] as const;
              const next = (allowed as readonly string[]).includes(normalized) ? (normalized as any) : 'JSS1';
              setClassLevelInSession(next);
              login();
            }}
            style={{ marginTop: spacing.xl }}
          />
        </View>

        <View style={styles.bottomRow}>
          <Text style={styles.bottom}>Already have an account?</Text>
          <Pressable onPress={() => navigation.navigate('Login')} hitSlop={6}>
            <Text style={styles.link}>Log in</Text>
          </Pressable>
        </View>
      </ScrollView>
    </ScreenShell>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    padding: spacing.xl,
    paddingBottom: spacing.xl + 28,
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
    backgroundColor: '#F3F6FB',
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
  twoColRow: {
    flexDirection: 'row',
    gap: spacing.lg,
  },
  fieldHalf: {
    flex: 1,
    minWidth: 0,
  },
  underline: {
    height: 44,
    paddingHorizontal: 0,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
    color: colors.text,
    fontSize: typography.size.md,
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
