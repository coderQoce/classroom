import React, { useMemo, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

import { ScreenShell } from '../ScreenShell';
import { Card } from '../../components/Card';
import { colors } from '../../theme';
import { spacing } from '../../theme/spacing';
import { typography } from '../../theme/typography';

type Notice = {
  id: string;
  title: string;
  body: string;
  time: string;
};

export function NotificationsScreen() {
  const initial = useMemo<Notice[]>(
    () => [
      {
        id: 'n1',
        title: 'New practice set available',
        body: 'Try the 10-minute Mathematics quiz to improve your speed.',
        time: 'Today',
      },
      {
        id: 'n2',
        title: 'Result sheet ready',
        body: 'Your last term result PDF is available in Progress.',
        time: 'Yesterday',
      },
      {
        id: 'n3',
        title: 'Study reminder',
        body: 'Consistency wins. Do 15 questions before bed.',
        time: '2 days ago',
      },
    ],
    []
  );

  const [readIds, setReadIds] = useState<string[]>([]);
  const [items, setItems] = useState(initial);

  return (
    <ScreenShell>
      <ScrollView contentContainerStyle={styles.container} showsVerticalScrollIndicator={false}>
        <View style={styles.headerRow}>
          <Text style={styles.title}>Notifications</Text>
          <Pressable
            onPress={() => {
              setItems([]);
              setReadIds([]);
            }}
            style={({ pressed }) => [styles.clearBtn, pressed && { opacity: 0.85 }]}
            hitSlop={8}
          >
            <Text style={styles.clearText}>Clear</Text>
          </Pressable>
        </View>

        {items.length ? (
          <View style={{ gap: spacing.sm, marginTop: spacing.md }}>
            {items.map((n) => {
              const read = readIds.includes(n.id);
              return (
                <Pressable
                  key={n.id}
                  onPress={() => setReadIds((prev) => (prev.includes(n.id) ? prev : [...prev, n.id]))}
                  style={({ pressed }) => [pressed && { opacity: 0.92 }]}
                >
                  <Card>
                    <View style={styles.row}>
                      <View style={[styles.dot, read && { backgroundColor: colors.border }]} />
                      <View style={{ flex: 1 }}>
                        <View style={styles.rowTop}>
                          <Text style={[styles.rowTitle, read && { color: colors.textMuted }]} numberOfLines={1}>
                            {n.title}
                          </Text>
                          <Text style={styles.time}>{n.time}</Text>
                        </View>
                        <Text style={[styles.body, read && { color: colors.textMuted }]} numberOfLines={2}>
                          {n.body}
                        </Text>
                      </View>
                      <Ionicons name="chevron-forward" size={18} color={colors.textMuted} />
                    </View>
                  </Card>
                </Pressable>
              );
            })}
          </View>
        ) : (
          <Card style={{ marginTop: spacing.lg }}>
            <View style={styles.empty}>
              <Ionicons name="notifications-off-outline" size={18} color={colors.textMuted} />
              <Text style={styles.emptyTitle}>You’re all caught up</Text>
              <Text style={styles.emptyMeta}>New updates will show here.</Text>
            </View>
          </Card>
        )}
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
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
  },
  title: {
    flex: 1,
    color: colors.text,
    fontSize: typography.size.lg,
    fontFamily: typography.fontFamily.semiBold,
  },
  clearBtn: {
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surface,
  },
  clearText: {
    color: colors.text,
    fontSize: typography.size.sm,
    fontFamily: typography.fontFamily.semiBold,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
  },
  dot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: colors.primary,
    marginTop: 2,
  },
  rowTop: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
  },
  rowTitle: {
    flex: 1,
    color: colors.text,
    fontSize: typography.size.md,
    fontFamily: typography.fontFamily.semiBold,
  },
  time: {
    color: colors.textMuted,
    fontSize: typography.size.sm,
  },
  body: {
    marginTop: 6,
    color: colors.textMuted,
    fontSize: typography.size.sm,
    lineHeight: 18,
  },
  empty: {
    alignItems: 'center',
    paddingVertical: spacing.lg,
  },
  emptyTitle: {
    marginTop: spacing.sm,
    color: colors.text,
    fontSize: typography.size.md,
    fontFamily: typography.fontFamily.semiBold,
  },
  emptyMeta: {
    marginTop: 6,
    color: colors.textMuted,
    fontSize: typography.size.sm,
  },
});
