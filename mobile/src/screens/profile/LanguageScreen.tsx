import React, { useMemo, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

import { ScreenShell } from '../ScreenShell';
import { Card } from '../../components/Card';
import { colors } from '../../theme';
import { spacing } from '../../theme/spacing';
import { typography } from '../../theme/typography';

type Lang = { id: string; label: string };

export function LanguageScreen() {
  const options = useMemo<Lang[]>(
    () => [
      { id: 'en', label: 'English' },
      { id: 'fr', label: 'French' },
      { id: 'es', label: 'Spanish' },
      { id: 'de', label: 'German' },
      { id: 'it', label: 'Italian' },
      { id: 'pt', label: 'Portuguese' },
      { id: 'ar', label: 'Arabic' },
      { id: 'ru', label: 'Russian' },
      { id: 'hi', label: 'Hindi' },
      { id: 'zh', label: 'Chinese (Simplified)' },
      { id: 'ja', label: 'Japanese' },
      { id: 'ko', label: 'Korean' },
      { id: 'tr', label: 'Turkish' },
      { id: 'nl', label: 'Dutch' },
      { id: 'sw', label: 'Swahili' },
      { id: 'yo', label: 'Yoruba' },
      { id: 'ig', label: 'Igbo' },
      { id: 'ha', label: 'Hausa' },
    ],
    []
  );
  const [selected, setSelected] = useState('en');

  return (
    <ScreenShell>
      <ScrollView contentContainerStyle={styles.container} showsVerticalScrollIndicator={false}>
        <Text style={styles.title}>Language</Text>
        <Card style={{ paddingVertical: 6 }}>
          {options.map((o) => (
            <Pressable
              key={o.id}
              onPress={() => setSelected(o.id)}
              style={({ pressed }) => [styles.row, pressed && { opacity: 0.9 }]}
            >
              <Text style={styles.rowText}>{o.label}</Text>
              {selected === o.id ? (
                <Ionicons name="checkmark" size={18} color={colors.primary} />
              ) : (
                <View style={{ width: 18, height: 18 }} />
              )}
            </Pressable>
          ))}
        </Card>
      </ScrollView>
    </ScreenShell>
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
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 14,
    paddingHorizontal: 12,
    borderRadius: 12,
  },
  rowText: {
    color: colors.text,
    fontSize: typography.size.md,
    fontFamily: typography.fontFamily.semiBold,
  },
});
