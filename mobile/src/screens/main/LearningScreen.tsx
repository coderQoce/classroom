import React, { useMemo, useState } from 'react';
import { FlatList, Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

import { ScreenShell } from '../ScreenShell';
import { ProgressBar } from '../../components/ProgressBar';
import { colors } from '../../theme';
import { radius } from '../../theme/radius';
import { spacing } from '../../theme/spacing';
import { typography } from '../../theme/typography';
import { useNavigation } from '@react-navigation/native';
import { useSession } from '../../state/session';

type Course = {
  id: string;
  title: string;
  subtitle: string;
  progress: number;
  status: 'downloaded' | 'none';
};

export function LearningScreen() {
  const navigation = useNavigation<any>();
  const { isCourseLiked, toggleLikedCourse } = useSession();
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState<'All' | 'Downloaded' | 'Liked'>('All');

  const courses = useMemo<Course[]>(
    () => [
      {
        id: 'math',
        title: 'Mathematics Mastery',
        subtitle: 'Classroom Academy | 150,000+ Enrollments Worldwide',
        progress: 0.14,
        status: 'downloaded',
      },
      {
        id: 'eng',
        title: 'English Language Complete Course',
        subtitle: 'JSS/SSS | Grammar, Comprehension, Essay',
        progress: 0.12,
        status: 'downloaded',
      },
      {
        id: 'bio',
        title: 'Biology: Cell & Life Processes',
        subtitle: 'SSS | WAEC / NECO Focus',
        progress: 0,
        status: 'none',
      },
      {
        id: 'chem',
        title: 'Chemistry: From Basics to Exams',
        subtitle: 'SSS | Organic & Inorganic',
        progress: 0,
        status: 'none',
      },
      {
        id: 'phy',
        title: 'Physics: Mechanics & Electricity',
        subtitle: 'SSS | WAEC / JAMB drills',
        progress: 0.06,
        status: 'downloaded',
      },
      {
        id: 'gov',
        title: 'Government & Civic Education',
        subtitle: 'SSS | Constitution, citizenship & governance',
        progress: 0,
        status: 'none',
      },
      {
        id: 'eco',
        title: 'Economics Essentials',
        subtitle: 'SSS | Micro & macro simplified',
        progress: 0,
        status: 'none',
      },
      {
        id: 'lit',
        title: 'Literature-in-English',
        subtitle: 'SSS | Set books, themes & poetry',
        progress: 0,
        status: 'none',
      },
      {
        id: 'crs',
        title: 'CRS/IRS Study Pack',
        subtitle: 'JSS/SSS | Key stories, meanings & practice',
        progress: 0,
        status: 'none',
      },
      {
        id: 'civic',
        title: 'Civic Education',
        subtitle: 'Rights, responsibilities & leadership',
        progress: 0,
        status: 'none',
      },
    ],
    []
  );

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    const base = q
      ? courses.filter(
        (c) =>
          c.title.toLowerCase().includes(q) ||
          c.subtitle.toLowerCase().includes(q)
      )
      : courses;

    if (filter === 'Downloaded') return base.filter((c) => c.status === 'downloaded');
    if (filter === 'Liked') return base.filter((c) => isCourseLiked(c.id));
    return base;
  }, [courses, filter, isCourseLiked, query]);

  return (
    <ScreenShell>
      <View style={styles.container}>
        <Text style={styles.pageTitle}>My learning</Text>

        <View style={styles.searchWrap}>
          <TextInput
            value={query}
            onChangeText={setQuery}
            placeholder="Search"
            placeholderTextColor={colors.textMuted}
            style={styles.search}
          />
        </View>

        <View style={styles.filterRow}>
          {(['All', 'Downloaded', 'Liked'] as const).map((t) => {
            const active = t === filter;
            return (
              <Pressable
                key={t}
                onPress={() => setFilter(t)}
                style={({ pressed }) => [
                  styles.pill,
                  active && styles.pillActive,
                  pressed && { opacity: 0.92 },
                ]}
              >
                <Text style={[styles.pillText, active && styles.pillTextActive]}>{t}</Text>
              </Pressable>
            );
          })}
        </View>

        <FlatList
          contentContainerStyle={{ paddingTop: spacing.md, paddingBottom: 16 }}
          data={visible}
          keyExtractor={(c) => c.id}
          ItemSeparatorComponent={() => <View style={styles.sep} />}
          renderItem={({ item }) => (
            <View style={styles.row}>
              <Pressable
                onPress={() => navigation.navigate('SubjectLearning', { subjectId: item.id, subjectName: item.title })}
                style={({ pressed }) => [styles.rowMain, pressed && { opacity: 0.92 }]}
              >
                <View style={styles.thumb} />
                <View style={{ flex: 1 }}>
                  <Text style={styles.title} numberOfLines={2}>
                    {item.title}
                  </Text>
                  <Text style={styles.meta} numberOfLines={2}>
                    {item.subtitle}
                  </Text>

                  {item.progress > 0 ? (
                    <View style={{ marginTop: 10 }}>
                      <ProgressBar value={item.progress} />
                      <Text style={styles.progressText}>{Math.round(item.progress * 100)}% complete</Text>
                    </View>
                  ) : (
                    <Text style={styles.startCourse}>Start course</Text>
                  )}
                </View>
              </Pressable>

              <Pressable
                onPress={() => toggleLikedCourse(item.id)}
                hitSlop={10}
                style={({ pressed }) => [styles.likeBtn, pressed && { opacity: 0.85 }]}
              >
                <Ionicons
                  name={isCourseLiked(item.id) ? 'heart' : 'heart-outline'}
                  size={18}
                  color={isCourseLiked(item.id) ? colors.danger : colors.textMuted}
                />
              </Pressable>
            </View>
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
  pageTitle: {
    textAlign: 'center',
    color: colors.text,
    fontSize: typography.size.md,
    fontFamily: typography.fontFamily.semiBold,
  },
  searchWrap: {
    marginTop: spacing.lg,
    height: 46,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.border,
    paddingHorizontal: 12,
    justifyContent: 'center',
    backgroundColor: '#F3F6FB',
  },
  search: {
    color: colors.text,
    fontSize: typography.size.md,
  },
  filterRow: {
    flexDirection: 'row',
    gap: spacing.sm,
    marginTop: spacing.md,
    flexWrap: 'wrap',
  },
  pill: {
    paddingVertical: 10,
    paddingHorizontal: 14,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: '#FFFFFF',
  },
  pillActive: {
    backgroundColor: colors.text,
    borderColor: colors.text,
  },
  pillText: {
    color: colors.text,
    fontSize: typography.size.sm,
  },
  pillTextActive: {
    color: '#FFFFFF',
    fontFamily: typography.fontFamily.semiBold,
  },
  sep: {
    height: 1,
    backgroundColor: colors.border,
    marginLeft: 74,
  },
  row: {
    flexDirection: 'row',
    gap: spacing.md,
    paddingVertical: 14,
    alignItems: 'flex-start',
  },
  rowMain: {
    flex: 1,
    flexDirection: 'row',
    gap: spacing.md,
    alignItems: 'flex-start',
  },
  likeBtn: {
    width: 36,
    height: 36,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surface,
    alignItems: 'center',
    justifyContent: 'center',
  },
  thumb: {
    width: 56,
    height: 56,
    borderRadius: 14,
    backgroundColor: '#EEF6FF',
    borderWidth: 1,
    borderColor: '#D6E9FF',
  },
  title: {
    color: colors.text,
    fontSize: typography.size.md,
    fontFamily: typography.fontFamily.semiBold,
  },
  meta: {
    marginTop: 4,
    color: colors.textMuted,
    fontSize: typography.size.sm,
    lineHeight: 18,
  },
  progressText: {
    marginTop: 6,
    color: colors.textMuted,
    fontSize: typography.size.sm,
  },
  startCourse: {
    marginTop: 10,
    color: '#6D28D9',
    fontSize: typography.size.md,
    fontFamily: typography.fontFamily.semiBold,
  },
});
