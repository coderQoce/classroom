import React, { useMemo, useState } from 'react';
import { FlatList, Pressable, StyleSheet, Text, View } from 'react-native';
import { useRoute } from '@react-navigation/native';

import { ScreenShell } from '../ScreenShell';
import { Card } from '../../components/Card';
import { ProgressBar } from '../../components/ProgressBar';
import { Button } from '../../components/Button';
import { colors } from '../../theme';
import { spacing } from '../../theme/spacing';
import { typography } from '../../theme/typography';

export function SubjectLearningScreen() {
  const route = useRoute<any>();
  const subjectName = route.params?.subjectName ?? 'Subject';

  const topics = useMemo(
    () => [
      { id: 't1', title: 'Introduction', done: true },
      { id: 't2', title: 'Core concepts', done: false },
      { id: 't3', title: 'Practice questions', done: false },
    ],
    []
  );

  const [doneCount, setDoneCount] = useState(topics.filter((t) => t.done).length);
  const progress = topics.length ? doneCount / topics.length : 0;

  return (
    <ScreenShell>
      <View style={styles.container}>
        <Card>
          <Text style={styles.h1}>{subjectName}</Text>
          <Text style={styles.sub}>Course-style lessons, notes, and practice.</Text>
          <View style={{ marginTop: spacing.md }}>
            <ProgressBar value={progress} />
            <Text style={styles.meta}>{Math.round(progress * 100)}% completed</Text>
          </View>

          <View style={{ marginTop: spacing.md, flexDirection: 'row', gap: spacing.sm }}>
            <Button title="Continue" onPress={() => {}} style={{ flex: 1 }} />
            <Button title="Take quiz" variant="secondary" onPress={() => {}} style={{ flex: 1 }} />
          </View>
        </Card>

        <Text style={styles.sectionTitle}>Lessons</Text>

        <FlatList
          contentContainerStyle={{ paddingBottom: 16, paddingTop: spacing.md }}
          data={topics}
          keyExtractor={(t) => t.id}
          ItemSeparatorComponent={() => <View style={{ height: spacing.sm }} />}
          renderItem={({ item }) => (
            <Pressable
              onPress={() => {
                if (!item.done) setDoneCount((c) => Math.min(topics.length, c + 1));
              }}
              style={({ pressed }) => [pressed && { opacity: 0.92, transform: [{ scale: 0.99 }] }]}
            >
              <Card style={styles.lessonRow}>
                <View style={[styles.dot, { backgroundColor: item.done ? colors.success : '#E3F2FD' }]} />
                <View style={{ flex: 1 }}>
                  <Text style={styles.lessonTitle}>{item.title}</Text>
                  <Text style={styles.meta}>{item.done ? 'Completed' : 'Tap to start'}</Text>
                </View>
              </Card>
            </Pressable>
          )}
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
    color: colors.text,
    fontSize: typography.size.xl,
    fontFamily: typography.fontFamily.bold,
  },
  sub: {
    marginTop: 6,
    color: colors.textMuted,
    fontSize: typography.size.md,
    lineHeight: typography.lineHeight.md,
  },
  meta: {
    marginTop: 6,
    color: colors.textMuted,
    fontSize: typography.size.sm,
    lineHeight: 18,
  },
  sectionTitle: {
    marginTop: spacing.lg,
    color: colors.text,
    fontSize: typography.size.md,
    fontFamily: typography.fontFamily.semiBold,
  },
  lessonRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
  },
  dot: {
    width: 12,
    height: 12,
    borderRadius: 6,
  },
  lessonTitle: {
    color: colors.text,
    fontSize: typography.size.md,
    fontFamily: typography.fontFamily.semiBold,
  },
});
