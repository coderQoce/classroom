import React, { useState } from 'react';
import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import * as ImagePicker from 'expo-image-picker';

import { ScreenShell } from '../ScreenShell';
import { Card } from '../../components/Card';
import { Button } from '../../components/Button';
import { colors } from '../../theme';
import { radius } from '../../theme/radius';
import { spacing } from '../../theme/spacing';
import { typography } from '../../theme/typography';

export function EditProfileScreen() {
  const [fullName, setFullName] = useState('Student');
  const [school, setSchool] = useState('');
  const [guardianPhone, setGuardianPhone] = useState('');
  const [avatarUri, setAvatarUri] = useState<string | null>(null);

  async function pickAvatar() {
    const perm = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (!perm.granted) return;

    const res = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ['images'],
      quality: 0.8,
      allowsEditing: true,
      aspect: [1, 1],
    });

    if (!res.canceled) {
      setAvatarUri(res.assets[0]?.uri ?? null);
    }
  }

  return (
    <ScreenShell>
      <View style={styles.container}>
        <Card>
          <Text style={styles.sectionTitle}>Profile photo</Text>
          <Pressable onPress={pickAvatar} style={styles.avatarPicker}>
            <View style={styles.avatar}>
              {avatarUri ? <Text style={styles.avatarText}>Selected</Text> : <Text style={styles.avatarText}>Tap to upload</Text>}
            </View>
          </Pressable>

          <Text style={[styles.label, { marginTop: spacing.lg }]}>Full name</Text>
          <TextInput value={fullName} onChangeText={setFullName} style={styles.input} />

          <Text style={[styles.label, { marginTop: spacing.md }]}>School (optional)</Text>
          <TextInput value={school} onChangeText={setSchool} placeholder="Your school" placeholderTextColor={colors.textMuted} style={styles.input} />

          <Text style={[styles.label, { marginTop: spacing.md }]}>Guardian phone (optional)</Text>
          <TextInput value={guardianPhone} onChangeText={setGuardianPhone} keyboardType="phone-pad" placeholder="080..." placeholderTextColor={colors.textMuted} style={styles.input} />

          <Button title="Save" onPress={() => {}} style={{ marginTop: spacing.lg }} />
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
  sectionTitle: {
    color: colors.text,
    fontSize: typography.size.md,
    fontFamily: typography.fontFamily.semiBold,
  },
  avatarPicker: {
    marginTop: spacing.md,
    alignSelf: 'flex-start',
  },
  avatar: {
    width: 96,
    height: 96,
    borderRadius: 28,
    backgroundColor: '#EEF6FF',
    borderWidth: 1,
    borderColor: '#D6E9FF',
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: {
    color: colors.primary,
    fontFamily: typography.fontFamily.semiBold,
    fontSize: typography.size.sm,
  },
  label: {
    color: colors.textMuted,
    fontSize: typography.size.sm,
    marginBottom: spacing.xs,
  },
  input: {
    height: 48,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.border,
    paddingHorizontal: 12,
    color: colors.text,
    backgroundColor: '#FFFFFF',
  },
});
