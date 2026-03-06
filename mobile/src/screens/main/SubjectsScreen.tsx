import React, { useMemo, useState } from 'react';
import { FlatList, Pressable, StyleSheet, Text, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';

import { ScreenShell } from '../ScreenShell';
import { Card } from '../../components/Card';
import { Button } from '../../components/Button';
import { ProgressBar } from '../../components/ProgressBar';
import { colors } from '../../theme';
import { spacing } from '../../theme/spacing';
import { typography } from '../../theme/typography';

type Subject = {
  id: string;
  name: string;
  progress: number;
  topics: { title: string; done: boolean }[];
};

export function SubjectsScreen() {
  const navigation = useNavigation<any>();
  const [expanded, setExpanded] = useState<string | null>(null);

  const subjects = useMemo<Subject[]>(
    () => [
      {
        id: 'math',
        name: 'Mathematics',
        progress: 0.55,
        topics: [
          { title: 'Number & Numeration', done: true },
          { title: 'Algebra', done: false },
          { title: 'Geometry', done: false },
        ],
      },
      {
        id: 'eng',
        name: 'English Language',
        progress: 0.35,
        topics: [
          { title: 'Comprehension', done: false },
          { title: 'Grammar', done: true },
          { title: 'Essay Writing', done: false },
        ],
      },
      {
        id: 'bio',
        name: 'Biology',
        progress: 0.2,
        topics: [
          { title: 'Cell Structure', done: false },
          { title: 'Nutrition', done: false },
          { title: 'Ecology', done: false },
        ],
      },
    ],
    []
  );

  return (
    <ScreenShell>
      <View style={styles.container}>
        <View style={styles.headerRow}>
          <View style={{ flex: 1 }}>
            <Text style={styles.h1}>Subjects</Text>
            <Text style={styles.sub}>Your courses, progress, and syllabus.</Text>
          </View>
          <Button title="Manage" variant="secondary" onPress={() => navigation.navigate('ManageSubjects')} />
        </View>

        <FlatList
          contentContainerStyle={{ paddingTop: spacing.lg, paddingBottom: 16 }}
          data={subjects}
          keyExtractor={(s) => s.id}
          ItemSeparatorComponent={() => <View style={{ height: spacing.sm }} />}
          renderItem={({ item }) => {
            const isOpen = expanded === item.id;
            return (
              <Card>
                <Pressable
                  onPress={() => navigation.navigate('SubjectLearning', { subjectId: item.id, subjectName: item.name })}
                  onLongPress={() => setExpanded(isOpen ? null : item.id)}
                  delayLongPress={200}
                >
                  <View style={styles.subjectHeader}>
                    <View style={{ flex: 1 }}>
                      <Text style={styles.subjectTitle}>{item.name}</Text>
                      <Text style={styles.muted}>{Math.round(item.progress * 100)}% completed</Text>
                    </View>
                    <Text style={styles.chev}>›</Text>
                  </View>
                  <View style={{ marginTop: spacing.sm }}>
                    <ProgressBar value={item.progress} />
                  </View>
                </Pressable>

                {isOpen ? (
                  <View style={{ marginTop: spacing.md, gap: spacing.sm }}>
                    {item.topics.map((t) => (
                      <View key={t.title} style={styles.topicRow}>
                        <View
                          style={[
                            styles.check,
                            { backgroundColor: t.done ? colors.primary : '#FFFFFF' },
                          ]}
                        />
                        <Text style={styles.topicText}>{t.title}</Text>
                        <Text style={styles.topicMeta}>{t.done ? 'Done' : 'To do'}</Text>
                      </View>
                    ))}
                  </View>
                ) : null}
              </Card>
            );
          }}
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
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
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
  subjectHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
  },
  subjectTitle: {
    fontSize: typography.size.lg,
    fontFamily: typography.fontFamily.semiBold,
    color: colors.text,
  },
  muted: {
    marginTop: 4,
    color: colors.textMuted,
    fontSize: typography.size.sm,
  },
  chev: {
    color: colors.textMuted,
    fontSize: 20,
    width: 24,
    textAlign: 'center',
  },
  topicRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  check: {
    width: 16,
    height: 16,
    borderRadius: 5,
    borderWidth: 1,
    borderColor: colors.border,
  },
  topicText: {
    flex: 1,
    color: colors.text,
    fontSize: typography.size.md,
  },
  topicMeta: {
    color: colors.textMuted,
    fontSize: typography.size.sm,
  },
});
