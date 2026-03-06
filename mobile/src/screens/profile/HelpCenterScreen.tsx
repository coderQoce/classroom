import React, { useMemo, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';

import { ScreenShell } from '../ScreenShell';
import { Card } from '../../components/Card';
import { colors } from '../../theme';
import { spacing } from '../../theme/spacing';
import { typography } from '../../theme/typography';

type Item = { q: string; a: string };

export function HelpCenterScreen() {
  const data = useMemo<Item[]>(
    () => [
      { q: 'How do I change my class level?', a: 'Go to Settings and update your class when this option is available.' },
      { q: 'How is my position calculated?', a: 'Your position is estimated from your last test score within your class level.' },
      { q: 'How do I download my results?', a: 'Open Dashboard > Last term result > Download.' },
    ],
    []
  );

  const [q, setQ] = useState('');
  const visible = data.filter((i) => i.q.toLowerCase().includes(q.trim().toLowerCase()));

  return (
    <ScreenShell>
      <ScrollView contentContainerStyle={styles.container} showsVerticalScrollIndicator={false}>
        <Text style={styles.title}>Help Center</Text>
        <TextInput
          value={q}
          onChangeText={setQ}
          placeholder="Search help"
          placeholderTextColor={colors.textMuted}
          style={styles.input}
        />

        <View style={{ marginTop: spacing.lg, gap: spacing.sm }}>
          {visible.map((i) => (
            <Card key={i.q}>
              <Text style={styles.q}>{i.q}</Text>
              <Text style={styles.a}>{i.a}</Text>
              <Pressable style={({ pressed }) => [styles.btn, pressed && { opacity: 0.9 }]}>
                <Text style={styles.btnText}>Contact support</Text>
              </Pressable>
            </Card>
          ))}
        </View>
      </ScrollView>
    </ScreenShell>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: spacing.xl,
    paddingBottom: 24,
  },
  title: {
    color: colors.text,
    fontSize: typography.size.lg,
    fontFamily: typography.fontFamily.semiBold,
    marginBottom: spacing.lg,
  },
  input: {
    height: 46,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: colors.border,
    paddingHorizontal: 12,
    color: colors.text,
    backgroundColor: '#FFFFFF',
  },
  q: {
    color: colors.text,
    fontSize: typography.size.md,
    fontFamily: typography.fontFamily.semiBold,
  },
  a: {
    marginTop: 8,
    color: colors.textMuted,
    fontSize: typography.size.sm,
    lineHeight: 18,
  },
  btn: {
    marginTop: spacing.md,
    height: 40,
    borderRadius: 999,
    backgroundColor: '#111827',
    alignItems: 'center',
    justifyContent: 'center',
  },
  btnText: {
    color: '#FFFFFF',
    fontSize: typography.size.sm,
    fontFamily: typography.fontFamily.semiBold,
  },
});
