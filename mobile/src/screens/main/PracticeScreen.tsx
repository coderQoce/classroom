import React, { useMemo, useState } from 'react';
import { FlatList, Pressable, StyleSheet, Text, View } from 'react-native';

import { ScreenShell } from '../ScreenShell';
import { Card } from '../../components/Card';
import { Button } from '../../components/Button';
import { colors } from '../../theme';
import { spacing } from '../../theme/spacing';
import { typography } from '../../theme/typography';

type ExamType = 'WAEC' | 'NECO' | 'JAMB' | 'School';

type PracticeSet = {
  id: string;
  title: string;
  subject: string;
  year: string;
  examType: ExamType;
  mode: 'Practice' | 'Exam';
  durationMin: number;
};

export function PracticeScreen() {
  const [filter, setFilter] = useState<ExamType>('WAEC');

  const sets = useMemo<PracticeSet[]>(
    () => [
      {
        id: '1',
        title: 'Mathematics Past Questions',
        subject: 'Mathematics',
        year: '2022',
        examType: 'WAEC',
        mode: 'Exam',
        durationMin: 60,
      },
      {
        id: '2',
        title: 'English Language Practice',
        subject: 'English',
        year: '2021',
        examType: 'WAEC',
        mode: 'Practice',
        durationMin: 35,
      },
      {
        id: '3',
        title: 'Biology Objective Test',
        subject: 'Biology',
        year: '2020',
        examType: 'NECO',
        mode: 'Practice',
        durationMin: 30,
      },
    ],
    []
  );

  const visible = sets.filter((s) => s.examType === filter);

  return (
    <ScreenShell>
      <View style={styles.container}>
        <Text style={styles.h1}>Practice</Text>
        <Text style={styles.sub}>Past questions, timed exams, instant feedback.</Text>

        <View style={styles.filters}>
          {(['WAEC', 'NECO', 'JAMB', 'School'] as ExamType[]).map((t) => {
            const active = t === filter;
            return (
              <Pressable
                key={t}
                onPress={() => setFilter(t)}
                style={[styles.filterPill, active && styles.filterPillActive]}
              >
                <Text style={[styles.filterText, active && styles.filterTextActive]}>{t}</Text>
              </Pressable>
            );
          })}
        </View>

        <FlatList
          contentContainerStyle={{ paddingTop: spacing.md, paddingBottom: 16 }}
          data={visible}
          keyExtractor={(s) => s.id}
          ItemSeparatorComponent={() => <View style={{ height: spacing.sm }} />}
          renderItem={({ item }) => (
            <Card>
              <Text style={styles.cardTitle}>{item.title}</Text>
              <Text style={styles.meta}>
                {item.subject} • {item.year} • {item.mode} • {item.durationMin} mins
              </Text>
              <View style={{ marginTop: spacing.md, flexDirection: 'row', gap: spacing.sm }}>
                <Button title="Start" onPress={() => {}} style={{ flex: 1 }} />
                <Button title="Review" variant="secondary" onPress={() => {}} style={{ flex: 1 }} />
              </View>
            </Card>
          )}
          ListEmptyComponent={
            <Card>
              <Text style={styles.meta}>No sets found for this filter yet.</Text>
            </Card>
          }
        />
      </View>
    </ScreenShell>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: spacing.xl,
  },
  h1: {
    fontSize: typography.size.xl,
    fontFamily: typography.fontFamily.bold,
    color: colors.text,
  },
  sub: {
    marginTop: spacing.xs,
    color: colors.textMuted,
    fontSize: typography.size.md,
    lineHeight: typography.lineHeight.md,
  },
  filters: {
    marginTop: spacing.lg,
    flexDirection: 'row',
    gap: spacing.sm,
    flexWrap: 'wrap',
  },
  filterPill: {
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: '#FFFFFF',
  },
  filterPillActive: {
    borderColor: '#BBD7F5',
    backgroundColor: '#E3F2FD',
  },
  filterText: {
    color: colors.textMuted,
    fontSize: typography.size.sm,
  },
  filterTextActive: {
    color: colors.primary,
    fontFamily: typography.fontFamily.semiBold,
  },
  cardTitle: {
    color: colors.text,
    fontSize: typography.size.lg,
    fontFamily: typography.fontFamily.semiBold,
  },
  meta: {
    marginTop: 4,
    color: colors.textMuted,
    fontSize: typography.size.sm,
    lineHeight: 18,
  },
});
