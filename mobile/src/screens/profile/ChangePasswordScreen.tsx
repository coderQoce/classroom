import React, { useState } from 'react';
import { Alert, StyleSheet, Text, TextInput, View } from 'react-native';

import { ScreenShell } from '../ScreenShell';
import { Card } from '../../components/Card';
import { Button } from '../../components/Button';
import { colors } from '../../theme';
import { radius } from '../../theme/radius';
import { spacing } from '../../theme/spacing';
import { typography } from '../../theme/typography';

export function ChangePasswordScreen() {
  const [current, setCurrent] = useState('');
  const [next, setNext] = useState('');
  const [confirm, setConfirm] = useState('');

  const canSubmit = current.trim().length > 0 && next.trim().length >= 6 && next === confirm;

  return (
    <ScreenShell>
      <View style={styles.container}>
        <Text style={styles.title}>Change Password</Text>

        <Card>
          <Text style={styles.label}>Current password</Text>
          <TextInput value={current} onChangeText={setCurrent} secureTextEntry style={styles.input} />

          <Text style={[styles.label, { marginTop: spacing.md }]}>New password</Text>
          <TextInput value={next} onChangeText={setNext} secureTextEntry style={styles.input} />

          <Text style={[styles.label, { marginTop: spacing.md }]}>Confirm password</Text>
          <TextInput value={confirm} onChangeText={setConfirm} secureTextEntry style={styles.input} />

          <Button
            title="Update password"
            variant={canSubmit ? 'primary' : 'secondary'}
            onPress={() => {
              if (!canSubmit) {
                Alert.alert('Check details', 'Passwords must match and be at least 6 characters.');
                return;
              }
              Alert.alert('Password updated', 'Your password has been updated successfully.');
              setCurrent('');
              setNext('');
              setConfirm('');
            }}
            style={{ marginTop: spacing.lg }}
          />
        </Card>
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
  title: {
    color: colors.text,
    fontSize: typography.size.lg,
    fontFamily: typography.fontFamily.semiBold,
    marginBottom: spacing.lg,
  },
  label: {
    color: colors.textMuted,
    fontSize: typography.size.sm,
    fontFamily: typography.fontFamily.semiBold,
    marginBottom: 8,
  },
  input: {
    height: 46,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.border,
    paddingHorizontal: 12,
    color: colors.text,
    backgroundColor: colors.surface,
  },
});
