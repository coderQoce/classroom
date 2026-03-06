import React, { useMemo, useState } from 'react';
import {
  FlatList,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useNavigation } from '@react-navigation/native';

import { ScreenShell } from '../ScreenShell';
import { Card } from '../../components/Card';
import { Button } from '../../components/Button';
import { FilterModal, type SortOption } from '../../components/FilterModal';
import { ProgressBar } from '../../components/ProgressBar';
import { colors, gradients } from '../../theme';
import { radius } from '../../theme/radius';
import { spacing } from '../../theme/spacing';
import { typography } from '../../theme/typography';
import { useSession } from '../../state/session';

type Course = {
  id: string;
  title: string;
  subtitle: string;
  progress: number;
  rating: number;
  learners: string;
};

export function DashboardScreen() {
  const navigation = useNavigation<any>();
  const { classLevel, likedCourseIds, toggleLikedCourse } = useSession();
  const [query, setQuery] = useState('');
  const [filterVisible, setFilterVisible] = useState(false);
  const [sort, setSort] = useState<SortOption>('recommended');

  const featured = useMemo(
    () => ({
      title: 'Mathematics Mastery',
      subtitle: 'Learn step-by-step with practice tests',
      cta: 'Start Learning',
      subjectId: 'math',
    }),
    []
  );

  const popular = useMemo<Course[]>(
    () => [
      { id: 'math', title: 'Mathematics', subtitle: 'Algebra • Geometry', progress: 0.62, rating: 4.7, learners: '12k' },
      { id: 'eng', title: 'English Language', subtitle: 'Comprehension • Grammar', progress: 0.28, rating: 4.6, learners: '9k' },
      { id: 'bio', title: 'Biology', subtitle: 'Cell • Ecology', progress: 0.12, rating: 4.5, learners: '7k' },
    ],
    []
  );

  const filteredPopular = useMemo(() => {
    const q = query.trim().toLowerCase();
    const base = q
      ? popular.filter(
        (c) =>
          c.title.toLowerCase().includes(q) ||
          c.subtitle.toLowerCase().includes(q)
      )
      : popular;

    const sorted = [...base];
    if (sort === 'rating') sorted.sort((a, b) => b.rating - a.rating);
    if (sort === 'progress') sorted.sort((a, b) => b.progress - a.progress);
    return sorted;
  }, [popular, query, sort]);

  const continueList = filteredPopular.filter((c) => c.progress > 0 && c.progress < 1);

  const courseCatalog = useMemo(
    () =>
      ({
        math: { id: 'math', title: 'Mathematics Mastery', subtitle: 'Classroom Academy | 150,000+ Enrollments Worldwide' },
        eng: { id: 'eng', title: 'English Language Complete Course', subtitle: 'JSS/SSS | Grammar, Comprehension, Essay' },
        bio: { id: 'bio', title: 'Biology: Cell & Life Processes', subtitle: 'SSS | WAEC / NECO Focus' },
        chem: { id: 'chem', title: 'Chemistry: From Basics to Exams', subtitle: 'SSS | Organic & Inorganic' },
        phy: { id: 'phy', title: 'Physics: Mechanics & Electricity', subtitle: 'SSS | WAEC / JAMB drills' },
        gov: { id: 'gov', title: 'Government & Civic Education', subtitle: 'SSS | Constitution, citizenship & governance' },
        eco: { id: 'eco', title: 'Economics Essentials', subtitle: 'SSS | Micro & macro simplified' },
        lit: { id: 'lit', title: 'Literature-in-English', subtitle: 'SSS | Set books, themes & poetry' },
        crs: { id: 'crs', title: 'CRS/IRS Study Pack', subtitle: 'JSS/SSS | Key stories, meanings & practice' },
        civic: { id: 'civic', title: 'Civic Education', subtitle: 'Rights, responsibilities & leadership' },
      }) as const,
    []
  );

  const likedList = useMemo(() => {
    const dedup = Array.from(new Set(likedCourseIds));
    return dedup
      .map((id) => courseCatalog[id as keyof typeof courseCatalog])
      .filter(Boolean);
  }, [courseCatalog, likedCourseIds]);

  return (
    <ScreenShell>
      <ScrollView contentContainerStyle={styles.container} showsVerticalScrollIndicator={false}>
        <View style={styles.top}>
          <View style={styles.topRow}>
            <View style={{ flex: 1 }}>
              <Text style={styles.welcome}>Welcome!</Text>
              <Text style={styles.name}>Student</Text>
              <Text style={styles.meta}>Class: {classLevel ?? '—'}</Text>
            </View>

            <Pressable
              onPress={() => navigation.navigate('Notifications')}
              style={({ pressed }) => [styles.notifBtn, pressed && { opacity: 0.9 }]}
              hitSlop={8}
            >
              <Ionicons name="notifications-outline" size={18} color={colors.text} />
            </Pressable>

            <Pressable
              onPress={() => navigation.navigate('Settings')}
              style={({ pressed }) => [styles.avatarBtn, pressed && { opacity: 0.9 }]}
            >
              <View style={styles.avatar} />
            </Pressable>
          </View>

          <View style={styles.searchWrap}>
            <Ionicons name="search-outline" size={18} color={colors.textMuted} />
            <TextInput
              value={query}
              onChangeText={setQuery}
              placeholder="Search for courses"
              placeholderTextColor={colors.textMuted}
              style={styles.search}
            />
            <Pressable
              onPress={() => setFilterVisible(true)}
              style={({ pressed }) => [styles.searchIconRight, pressed && { opacity: 0.86 }]}
              hitSlop={8}
            >
              <Ionicons name="options-outline" size={18} color={colors.textMuted} />
            </Pressable>
          </View>
        </View>

        <View style={styles.sectionPad}>
          <LinearGradient colors={gradients.primary} style={styles.featured}>
            <View style={{ flex: 1 }}>
              <Text style={styles.featuredTitle}>{featured.title}</Text>
              <Text style={styles.featuredSub}>{featured.subtitle}</Text>
              <View style={{ marginTop: spacing.md, alignSelf: 'flex-start' }}>
                <Button
                  title={featured.cta}
                  variant="secondary"
                  onPress={() =>
                    navigation.navigate('SubjectLearning', {
                      subjectId: featured.subjectId,
                      subjectName: 'Mathematics',
                    })
                  }
                />
              </View>
            </View>
            <View style={styles.featuredArt} />
          </LinearGradient>

          <View style={styles.actionsGrid}>
            <ActionTile
              title="My Learning"
              icon="play-circle-outline"
              onPress={() => navigation.navigate('Learning')}
            />
            <ActionTile
              title="Take Test"
              icon="timer-outline"
              onPress={() => navigation.navigate('TakeTest')}
            />
            <ActionTile
              title="Assignments"
              icon="document-text-outline"
              onPress={() => navigation.navigate('Assignments')}
            />
          </View>

          <SectionHeader title="Popular Courses" action="View all" onPress={() => navigation.navigate('Learning')} />

          <FlatList
            horizontal
            showsHorizontalScrollIndicator={false}
            data={filteredPopular}
            keyExtractor={(i) => i.id}
            contentContainerStyle={{ paddingVertical: spacing.sm }}
            ItemSeparatorComponent={() => <View style={{ width: spacing.sm }} />}
            renderItem={({ item }) => (
              <CourseCard
                course={item}
                onPress={() =>
                  navigation.navigate('SubjectLearning', { subjectId: item.id, subjectName: item.title })
                }
              />
            )}
          />

          <SectionHeader title="Continue Learning" action="Open" onPress={() => navigation.navigate('Learning')} />
          <View style={{ gap: spacing.sm, marginTop: spacing.sm }}>
            {continueList.map((c) => (
              <Pressable
                key={c.id}
                onPress={() =>
                  navigation.navigate('SubjectLearning', { subjectId: c.id, subjectName: c.title })
                }
                style={({ pressed }) => [pressed && { opacity: 0.92, transform: [{ scale: 0.99 }] }]}
              >
                <Card>
                  <View style={styles.rowCard}>
                    <View style={styles.thumb} />
                    <View style={{ flex: 1 }}>
                      <Text style={styles.courseTitle}>{c.title}</Text>
                      <Text style={styles.courseMeta}>{c.subtitle}</Text>
                      <View style={{ marginTop: 10 }}>
                        <ProgressBar value={c.progress} />
                      </View>
                    </View>
                    <Text style={styles.percent}>{Math.round(c.progress * 100)}%</Text>
                  </View>
                </Card>
              </Pressable>
            ))}
          </View>

          <SectionHeader title="Liked Courses" action="Open" onPress={() => navigation.navigate('Learning')} />
          <View style={{ gap: spacing.sm, marginTop: spacing.sm }}>
            {likedList.length ? (
              likedList.map((c) => (
                <Card key={c.id}>
                  <View style={styles.rowCard}>
                    <Pressable
                      onPress={() => navigation.navigate('SubjectLearning', { subjectId: c.id, subjectName: c.title })}
                      style={({ pressed }) => [styles.rowMainPress, pressed && { opacity: 0.92 }]}
                    >
                      <View style={styles.thumb} />
                      <View style={{ flex: 1 }}>
                        <Text style={styles.courseTitle}>{c.title}</Text>
                        <Text style={styles.courseMeta}>{c.subtitle}</Text>
                      </View>
                    </Pressable>

                    <Pressable
                      onPress={() => toggleLikedCourse(c.id)}
                      hitSlop={10}
                      style={({ pressed }) => [styles.likeIconBtn, pressed && { opacity: 0.85 }]}
                    >
                      <Ionicons name="heart" size={18} color={colors.danger} />
                    </Pressable>
                  </View>
                </Card>
              ))
            ) : (
              <Card>
                <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
                  <View style={[styles.thumb, { width: 44, height: 44, borderRadius: 14 }]} />
                  <View style={{ flex: 1 }}>
                    <Text style={styles.courseTitle}>No liked courses yet</Text>
                    <Text style={styles.courseMeta}>Tap the heart on a course in My Learning.</Text>
                  </View>
                </View>
              </Card>
            )}
          </View>
        </View>

        <View style={{ height: 18 }} />
      </ScrollView>

      <FilterModal
        visible={filterVisible}
        onClose={() => setFilterVisible(false)}
        sort={sort}
        setSort={setSort}
      />
    </ScreenShell>
  );
}

function SectionHeader({
  title,
  action,
  onPress,
}: {
  title: string;
  action: string;
  onPress: () => void;
}) {
  return (
    <View style={styles.sectionHeader}>
      <Text style={styles.sectionTitle}>{title}</Text>
      <Pressable onPress={onPress} style={({ pressed }) => [pressed && { opacity: 0.8 }]}>
        <Text style={styles.sectionAction}>{action}</Text>
      </Pressable>
    </View>
  );
}

function ActionTile({
  title,
  icon,
  onPress,
}: {
  title: string;
  icon: keyof typeof Ionicons.glyphMap;
  onPress: () => void;
}) {
  return (
    <Pressable onPress={onPress} style={({ pressed }) => [styles.actionTile, pressed && { opacity: 0.92 }]}>
      <View style={styles.actionIconWrap}>
        <Ionicons name={icon} size={18} color={colors.primary} />
      </View>
      <Text style={styles.actionTitle}>{title}</Text>
    </Pressable>
  );
}

function CourseCard({ course, onPress }: { course: Course; onPress: () => void }) {
  return (
    <Pressable onPress={onPress} style={({ pressed }) => [pressed && { opacity: 0.92, transform: [{ scale: 0.99 }] }]}>
      <Card style={styles.courseCard}>
        <View style={styles.courseThumb} />
        <Text style={styles.courseTitle}>{course.title}</Text>
        <Text style={styles.courseMeta}>{course.subtitle}</Text>
        <View style={styles.ratingRow}>
          <Ionicons name="star" size={14} color="#F59E0B" />
          <Text style={styles.ratingText}>{course.rating.toFixed(1)}</Text>
          <Text style={styles.ratingMeta}>({course.learners} learners)</Text>
        </View>
      </Card>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingBottom: 24,
  },
  top: {
    paddingHorizontal: spacing.xl,
    paddingTop: spacing.xl,
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
  },
  welcome: {
    color: colors.textMuted,
    fontSize: typography.size.sm,
  },
  name: {
    marginTop: 2,
    color: colors.text,
    fontSize: 20,
    lineHeight: 26,
    fontFamily: typography.fontFamily.bold,
  },
  meta: {
    marginTop: 2,
    color: colors.textMuted,
    fontSize: typography.size.sm,
  },
  avatarBtn: {
    width: 46,
    height: 46,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: colors.border,
  },
  notifBtn: {
    width: 46,
    height: 46,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: colors.border,
  },
  avatar: {
    width: 30,
    height: 30,
    borderRadius: 12,
    backgroundColor: '#D6E9FF',
    borderWidth: 1,
    borderColor: '#BBD7F5',
  },
  searchWrap: {
    marginTop: spacing.lg,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    paddingHorizontal: 12,
    height: 48,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: '#FFFFFF',
  },
  search: {
    flex: 1,
    color: colors.text,
    fontSize: typography.size.md,
  },
  searchIconRight: {
    width: 32,
    height: 32,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#F3F6FB',
    borderWidth: 1,
    borderColor: colors.border,
  },
  sectionPad: {
    paddingHorizontal: spacing.xl,
    paddingTop: spacing.lg,
  },
  featured: {
    borderRadius: radius.lg,
    padding: spacing.lg,
    flexDirection: 'row',
    gap: spacing.md,
    overflow: 'hidden',
  },
  featuredTitle: {
    color: '#FFFFFF',
    fontSize: 18,
    lineHeight: 24,
    fontFamily: typography.fontFamily.bold,
  },
  featuredSub: {
    marginTop: 6,
    color: 'rgba(255,255,255,0.88)',
    fontSize: typography.size.sm,
    lineHeight: 18,
  },
  featuredArt: {
    width: 88,
    height: 88,
    borderRadius: 22,
    backgroundColor: 'rgba(255,255,255,0.18)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.28)',
    alignSelf: 'flex-end',
  },
  actionsGrid: {
    flexDirection: 'row',
    gap: spacing.sm,
    marginTop: spacing.lg,
  },
  actionTile: {
    flex: 1,
    paddingVertical: 14,
    paddingHorizontal: 12,
    borderRadius: radius.lg,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: colors.border,
  },
  actionIconWrap: {
    width: 34,
    height: 34,
    borderRadius: 14,
    backgroundColor: '#E3F2FD',
    borderWidth: 1,
    borderColor: '#BBD7F5',
    alignItems: 'center',
    justifyContent: 'center',
  },
  actionTitle: {
    marginTop: 10,
    color: colors.text,
    fontSize: typography.size.sm,
    fontFamily: typography.fontFamily.semiBold,
  },
  sectionHeader: {
    marginTop: spacing.lg,
    flexDirection: 'row',
    alignItems: 'center',
  },
  sectionTitle: {
    flex: 1,
    color: colors.text,
    fontSize: typography.size.md,
    fontFamily: typography.fontFamily.semiBold,
  },
  sectionAction: {
    color: colors.primary,
    fontSize: typography.size.sm,
    fontFamily: typography.fontFamily.semiBold,
  },
  courseCard: {
    width: 190,
  },
  courseThumb: {
    height: 86,
    borderRadius: radius.md,
    backgroundColor: '#EEF6FF',
    borderWidth: 1,
    borderColor: '#D6E9FF',
    marginBottom: 10,
  },
  courseTitle: {
    color: colors.text,
    fontSize: typography.size.md,
    fontFamily: typography.fontFamily.semiBold,
  },
  courseMeta: {
    marginTop: 4,
    color: colors.textMuted,
    fontSize: typography.size.sm,
    lineHeight: 18,
  },
  ratingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginTop: 10,
  },
  ratingText: {
    color: colors.text,
    fontSize: typography.size.sm,
    fontFamily: typography.fontFamily.semiBold,
  },
  ratingMeta: {
    color: colors.textMuted,
    fontSize: typography.size.sm,
  },
  rowCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
  },
  rowMainPress: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
  },
  likeIconBtn: {
    width: 34,
    height: 34,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surface,
  },
  thumb: {
    width: 56,
    height: 56,
    borderRadius: 16,
    backgroundColor: '#EEF6FF',
    borderWidth: 1,
    borderColor: '#D6E9FF',
  },
  percent: {
    marginLeft: 8,
    color: colors.textMuted,
    fontSize: typography.size.sm,
    fontFamily: typography.fontFamily.semiBold,
  },
});

export default DashboardScreen;
