import React from 'react';
import { Modal, Pressable, StyleSheet, Text, View } from 'react-native';

import { Button } from './Button';
import { colors } from '../theme';
import { radius } from '../theme/radius';
import { spacing } from '../theme/spacing';
import { typography } from '../theme/typography';

export type SortOption = 'recommended' | 'rating' | 'progress';

export function FilterModal({
  visible,
  onClose,
  sort,
  setSort,
}: {
  visible: boolean;
  onClose: () => void;
  sort: SortOption;
  setSort: (v: SortOption) => void;
}) {
  return (
    <Modal transparent visible={visible} animationType="fade" onRequestClose={onClose}>
      <Pressable style={styles.backdrop} onPress={onClose}>
        <Pressable style={styles.sheet} onPress={() => undefined}>
          <Text style={styles.title}>Filter & Sort</Text>
          <Text style={styles.sub}>Choose how courses are ordered.</Text>

          <View style={{ marginTop: spacing.md, gap: spacing.sm }}>
            <Pill title="Recommended" active={sort === 'recommended'} onPress={() => setSort('recommended')} />
            <Pill title="Highest rating" active={sort === 'rating'} onPress={() => setSort('rating')} />
            <Pill title="In progress" active={sort === 'progress'} onPress={() => setSort('progress')} />
          </View>

          <Button title="Done" onPress={onClose} style={{ marginTop: spacing.lg }} />
        </Pressable>
      </Pressable>
    </Modal>
  );
}

function Pill({
  title,
  active,
  onPress,
}: {
  title: string;
  active: boolean;
  onPress: () => void;
}) {
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        styles.pill,
        active && styles.pillActive,
        pressed && { opacity: 0.92 },
      ]}
    >
      <Text style={[styles.pillText, active && styles.pillTextActive]}>{title}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    backgroundColor: 'rgba(11,18,32,0.5)',
    padding: spacing.xl,
    justifyContent: 'flex-end',
  },
  sheet: {
    backgroundColor: '#FFFFFF',
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.border,
    padding: spacing.lg,
  },
  title: {
    color: colors.text,
    fontSize: typography.size.lg,
    fontFamily: typography.fontFamily.bold,
  },
  sub: {
    marginTop: 6,
    color: colors.textMuted,
    fontSize: typography.size.sm,
    lineHeight: 18,
  },
  pill: {
    paddingVertical: 12,
    paddingHorizontal: 14,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: '#FFFFFF',
  },
  pillActive: {
    borderColor: '#BBD7F5',
    backgroundColor: '#E3F2FD',
  },
  pillText: {
    color: colors.text,
    fontSize: typography.size.md,
  },
  pillTextActive: {
    color: colors.primary,
    fontFamily: typography.fontFamily.semiBold,
  },
});
