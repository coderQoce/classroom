import React, { useMemo } from 'react';
import { Alert, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';

import { ScreenShell } from '../ScreenShell';
import { Card } from '../../components/Card';
import { Button } from '../../components/Button';
import { colors } from '../../theme';
import { radius } from '../../theme/radius';
import { spacing } from '../../theme/spacing';
import { typography } from '../../theme/typography';
import { useSession } from '../../state/session';

export function ProgressScreen() {
  const navigation = useNavigation<any>();
  const { classLevel, lastTestScore } = useSession();

  const weekly = useMemo(() => [0.5, 1.5, 2.5, 1, 4, 3, 2], []);

  const topLikedSubjects = useMemo(
    () => [
      { id: 'math', title: 'Mathematics', topic: 'Algebra, Geometry', likes: 1240, time: '8 lessons' },
      { id: 'eng', title: 'English Language', topic: 'Grammar, Comprehension', likes: 980, time: '6 lessons' },
      { id: 'bio', title: 'Biology', topic: 'Cells, Ecology', likes: 860, time: '7 lessons' },
      { id: 'chem', title: 'Chemistry', topic: 'Mole concept, Acids', likes: 790, time: '5 lessons' },
      { id: 'phy', title: 'Physics', topic: 'Motion, Electricity', likes: 720, time: '5 lessons' },
    ],
    []
  );

  const position = useMemo(() => {
    const score = typeof lastTestScore === 'number' ? lastTestScore : null;
    if (score === null) return null;

    const classSizes: Record<string, number> = {
      JSS1: 60,
      JSS2: 58,
      JSS3: 55,
      SSS1: 50,
      SSS2: 48,
      SSS3: 46,
      WAEC: 120,
      NECO: 110,
      JAMB: 140,
    };

    const classSize = classSizes[classLevel ?? ''] ?? 50;
    const rank = Math.max(1, Math.min(classSize, Math.round(((100 - score) / 100) * (classSize - 1) + 1)));
    return { rank, classSize };
  }, [classLevel, lastTestScore]);

  const aiAdvice = useMemo(() => {
    const score = typeof lastTestScore === 'number' ? lastTestScore : null;
    if (score === null) {
      return {
        title: 'AI Study Coach',
        text: 'Take a short practice test so I can recommend the best topics to study today.',
        focus: ['Try a 10-minute quiz', 'Revise yesterday\'s notes'],
      };
    }

    if (score >= 80) {
      return {
        title: 'AI Study Coach',
        text: 'Great work. Maintain your momentum with spaced revision and timed practice.',
        focus: ['Do 20 timed questions', 'Revise formulas & definitions'],
      };
    }

    if (score >= 55) {
      return {
        title: 'AI Study Coach',
        text: 'You\'re improving. Focus on weak topics and do short daily practice for consistency.',
        focus: ['Review 2 weak topics', 'Practice 15 questions'],
      };
    }

    return {
      title: 'AI Study Coach',
      text: 'Let\'s rebuild your foundation. Start with basics, then do guided practice.',
      focus: ['Relearn basics (30 mins)', 'Practice 10 easy questions'],
    };
  }, [lastTestScore]);

  const downloadLastTermPdf = async () => {
    try {
      const Print = require('expo-print');
      const Sharing = require('expo-sharing');

      const html = `
        <html>
          <head><meta name="viewport" content="width=device-width, initial-scale=1.0" /></head>
          <body style="font-family: -apple-system, Segoe UI, Roboto, Arial; padding: 18px;">
            <h2 style="margin:0;">Last Term Result</h2>
            <p style="margin:6px 0 18px 0; color:#5B6475;">Student: Student • Class: ${classLevel ?? '-'} </p>
            <table style="width:100%; border-collapse: collapse;">
              <tr>
                <th style="text-align:left; padding:10px; border:1px solid #E6EAF2;">Subject</th>
                <th style="text-align:left; padding:10px; border:1px solid #E6EAF2;">Score</th>
                <th style="text-align:left; padding:10px; border:1px solid #E6EAF2;">Grade</th>
              </tr>
              <tr><td style="padding:10px; border:1px solid #E6EAF2;">Mathematics</td><td style="padding:10px; border:1px solid #E6EAF2;">78</td><td style="padding:10px; border:1px solid #E6EAF2;">B</td></tr>
              <tr><td style="padding:10px; border:1px solid #E6EAF2;">English</td><td style="padding:10px; border:1px solid #E6EAF2;">83</td><td style="padding:10px; border:1px solid #E6EAF2;">A</td></tr>
              <tr><td style="padding:10px; border:1px solid #E6EAF2;">Biology</td><td style="padding:10px; border:1px solid #E6EAF2;">74</td><td style="padding:10px; border:1px solid #E6EAF2;">B</td></tr>
              <tr><td style="padding:10px; border:1px solid #E6EAF2;">Chemistry</td><td style="padding:10px; border:1px solid #E6EAF2;">69</td><td style="padding:10px; border:1px solid #E6EAF2;">B</td></tr>
            </table>
          </body>
        </html>
      `;

      const result = await Print.printToFileAsync({ html, base64: false });
      if (await Sharing.isAvailableAsync()) {
        await Sharing.shareAsync(result.uri, { mimeType: 'application/pdf' });
        return;
      }

      Alert.alert('Download', 'Sharing is not available on this device.');
    } catch (e) {
      Alert.alert(
        'PDF download not ready',
        'To enable PDF download, install expo-print and expo-sharing, then restart the app.'
      );
    }
  };

  return (
    <ScreenShell>
      <ScrollView contentContainerStyle={styles.container} showsVerticalScrollIndicator={false}>
        <View style={styles.headerRow}>
          <View style={styles.searchWrap}>
            <Ionicons name="search-outline" size={18} color={colors.textMuted} />
            <TextInput placeholder="Search" placeholderTextColor={colors.textMuted} style={styles.search} />
          </View>

          <Pressable
            onPress={() => navigation.navigate('Notifications')}
            style={({ pressed }) => [styles.iconBtn, pressed && { opacity: 0.85 }]}
          >
            <Ionicons name="notifications-outline" size={18} color={colors.text} />
            <View style={styles.badge} />
          </Pressable>

          <Pressable
            onPress={() => navigation.navigate('Settings')}
            style={({ pressed }) => [styles.avatarBtn, pressed && { opacity: 0.85 }]}
          >
            <View style={styles.avatar} />
          </Pressable>
        </View>

        <Card style={styles.helloCard}>
          <View style={{ flex: 1 }}>
            <Text style={styles.hello}>Hello Student!</Text>
            <Text style={styles.helloSub}>Class: {classLevel ?? '—'} • {typeof lastTestScore === 'number' ? `Last test: ${lastTestScore}%` : 'Take a test to get your rank.'}</Text>
          </View>
          <View style={styles.helloIll} />
        </Card>

        <View style={styles.statRow}>
          <Card style={styles.statCard}>
            <Text style={styles.statValue}>{position ? `${position.rank}` : '—'}</Text>
            <Text style={styles.statLabel}>
              Position in {classLevel ?? 'class'}{`\n`}
              {position ? `out of ${position.classSize}` : 'Based on last test'}
            </Text>
          </Card>
          <Card style={styles.statCard}>
            <Text style={styles.statValue}>{typeof lastTestScore === 'number' ? `${lastTestScore}%` : '—'}</Text>
            <Text style={styles.statLabel}>Last test score{`\n`}Most recent attempt</Text>
          </Card>
        </View>

        <Card style={styles.aiCard}>
          <View style={styles.aiTopRow}>
            <Text style={styles.sectionH}>{aiAdvice.title}</Text>
            <View style={styles.aiBadge}>
              <Text style={styles.aiBadgeText}>AI</Text>
            </View>
          </View>
          <Text style={styles.aiText}>{aiAdvice.text}</Text>
          <View style={styles.aiList}>
            {aiAdvice.focus.map((t) => (
              <View key={t} style={styles.aiItem}>
                <View style={styles.aiDot} />
                <Text style={styles.aiItemText}>{t}</Text>
              </View>
            ))}
          </View>
          <Button title="Open Practice" onPress={() => navigation.navigate('Practice')} style={{ marginTop: spacing.md, height: 40 }} />
        </Card>

        <Card style={styles.resultsCard}>
          <View style={styles.resultsRow}>
            <View style={{ flex: 1 }}>
              <Text style={styles.sectionH}>Last term result</Text>
              <Text style={styles.resultsSub}>Tap to download your PDF result sheet.</Text>
            </View>
            <Pressable onPress={downloadLastTermPdf} style={({ pressed }) => [styles.downloadBtn, pressed && { opacity: 0.88 }]}>
              <Ionicons name="download-outline" size={18} color="#FFFFFF" />
              <Text style={styles.downloadText}>Download</Text>
            </Pressable>
          </View>

          <View style={styles.resultsPreview}>
            <View style={styles.previewRow}>
              <Text style={styles.previewSubject}>Mathematics</Text>
              <Text style={styles.previewScore}>78</Text>
            </View>
            <View style={styles.previewRow}>
              <Text style={styles.previewSubject}>English</Text>
              <Text style={styles.previewScore}>83</Text>
            </View>
            <View style={styles.previewRow}>
              <Text style={styles.previewSubject}>Biology</Text>
              <Text style={styles.previewScore}>74</Text>
            </View>
          </View>
        </Card>

        <View style={styles.splitRow}>
          <Text style={styles.sectionH}>Top liked subjects</Text>
          <Text style={styles.smallMuted}>Based on likes from students in your class level.</Text>

          <View style={{ gap: spacing.sm, marginTop: spacing.md }}>
            {topLikedSubjects.map((s) => (
              <Card key={s.id} style={styles.courseRow}>
                <View style={styles.courseIcon} />
                <View style={{ flex: 1 }}>
                  <Text style={styles.courseTitle2}>{s.title}</Text>
                  <Text style={styles.courseMeta}>{s.topic}</Text>
                  <View style={styles.courseInfoRow}>
                    <View style={styles.metaChip}>
                      <Ionicons name="heart" size={14} color="#111827" />
                      <Text style={styles.metaChipText}>{s.likes.toLocaleString()}</Text>
                    </View>
                    <View style={styles.metaChip}>
                      <Ionicons name="book-outline" size={14} color={colors.textMuted} />
                      <Text style={styles.metaChipText}>{s.time}</Text>
                    </View>
                  </View>
                </View>
                <View style={styles.viewBtn}>
                  <Text style={styles.viewBtnText}>View</Text>
                </View>
              </Card>
            ))}
          </View>

          <Card style={[styles.statsCard, { marginTop: spacing.xl }]}>
            <View style={styles.statsHeader}>
              <Text style={styles.sectionH}>Your statistics</Text>
              <View style={styles.dropdown}>
                <Text style={styles.dropdownText}>Weekly</Text>
                <Ionicons name="chevron-down" size={16} color={colors.textMuted} />
              </View>
            </View>
            <View style={styles.statsTabs}>
              <Text style={styles.statsTabActive}>Study Hours</Text>
              <Text style={styles.statsTab}>Tests</Text>
            </View>
            <LineChart values={weekly} />
          </Card>
        </View>
      </ScrollView>
    </ScreenShell>
  );
}

function LineChart({ values }: { values: number[] }) {
  const max = Math.max(...values, 1);
  const points = values.map((v) => (v / max) * 92);
  const days = ['mon', 'tue', 'wed', 'thu', 'fri', 'sat', 'sun'];

  return (
    <View style={styles.chartWrap}>
      <View style={styles.chartGrid}>
        {[0, 1, 2, 3, 4].map((i) => (
          <View key={i} style={styles.chartLine} />
        ))}
      </View>
      <View style={styles.chartRow}>
        {points.map((p, idx) => (
          <View key={idx} style={styles.chartCol}>
            <View style={styles.chartInner}>
              <View style={[styles.chartDot, { bottom: p }]} />
              {idx > 0 ? (
                <View
                  style={[
                    styles.chartSegment,
                    {
                      bottom: Math.min(points[idx - 1], p),
                      height: Math.abs(p - points[idx - 1]) + 2,
                    },
                  ]}
                />
              ) : null}
            </View>
            <Text style={styles.day}>{days[idx]}</Text>
          </View>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: spacing.xl,
    paddingBottom: 24,
    backgroundColor: '#FFFFFF',
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    marginBottom: spacing.lg,
  },
  searchWrap: {
    flex: 1,
    height: 44,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: colors.border,
    paddingHorizontal: 12,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    backgroundColor: '#FFFFFF',
  },
  search: {
    flex: 1,
    color: colors.text,
    fontSize: typography.size.md,
  },
  iconBtn: {
    width: 44,
    height: 44,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: colors.border,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#FFFFFF',
  },
  badge: {
    position: 'absolute',
    top: 11,
    right: 12,
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: colors.danger,
  },
  avatarBtn: {
    width: 44,
    height: 44,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: colors.border,
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },
  avatar: {
    width: '100%',
    height: '100%',
    backgroundColor: '#E9EEF7',
  },
  helloCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    paddingVertical: 18,
  },
  helloIll: {
    width: 96,
    height: 72,
    borderRadius: 14,
    backgroundColor: '#F3F6FB',
    borderWidth: 1,
    borderColor: colors.border,
  },
  hello: {
    color: colors.text,
    fontSize: 22,
    lineHeight: 28,
    fontFamily: typography.fontFamily.bold,
  },
  helloSub: {
    marginTop: 6,
    color: colors.textMuted,
    fontSize: typography.size.md,
    lineHeight: typography.lineHeight.md,
  },
  statRow: {
    flexDirection: 'row',
    gap: spacing.md,
    marginTop: spacing.md,
  },
  statCard: {
    flex: 1,
    paddingVertical: 16,
  },
  statValue: {
    color: colors.text,
    fontSize: 28,
    fontFamily: typography.fontFamily.bold,
  },
  statLabel: {
    marginTop: 6,
    color: colors.textMuted,
    fontSize: typography.size.sm,
    lineHeight: 18,
  },
  currentRow: {
    marginTop: spacing.md,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    paddingVertical: 12,
  },
  flag: {
    width: 34,
    height: 24,
    borderRadius: 8,
    backgroundColor: '#FFE6E6',
    borderWidth: 1,
    borderColor: '#FFD0D0',
  },
  pill: {
    height: 28,
    paddingHorizontal: 10,
    borderRadius: radius.pill,
    backgroundColor: '#111827',
    alignItems: 'center',
    justifyContent: 'center',
  },
  pillText: {
    color: '#FFFFFF',
    fontSize: typography.size.sm,
    fontFamily: typography.fontFamily.semiBold,
  },
  splitRow: {
    marginTop: spacing.xl,
  },
  smallMuted: {
    marginTop: 6,
    color: colors.textMuted,
    fontSize: typography.size.sm,
  },
  sectionH: {
    color: colors.text,
    fontSize: typography.size.lg,
    fontFamily: typography.fontFamily.bold,
  },
  aiCard: {
    marginTop: spacing.md,
    paddingVertical: 16,
  },
  aiTopRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  aiBadge: {
    height: 26,
    paddingHorizontal: 10,
    borderRadius: radius.pill,
    backgroundColor: '#111827',
    alignItems: 'center',
    justifyContent: 'center',
  },
  aiBadgeText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontFamily: typography.fontFamily.semiBold,
  },
  aiText: {
    marginTop: 10,
    color: colors.textMuted,
    fontSize: typography.size.sm,
    lineHeight: 18,
  },
  aiList: {
    marginTop: spacing.md,
    gap: 10,
  },
  aiItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  aiDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: colors.primary,
  },
  aiItemText: {
    color: colors.text,
    fontSize: typography.size.sm,
    fontFamily: typography.fontFamily.semiBold,
  },
  resultsCard: {
    marginTop: spacing.md,
    paddingVertical: 16,
  },
  resultsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
  },
  resultsSub: {
    marginTop: 6,
    color: colors.textMuted,
    fontSize: typography.size.sm,
    lineHeight: 18,
  },
  downloadBtn: {
    height: 40,
    paddingHorizontal: 12,
    borderRadius: radius.pill,
    backgroundColor: '#111827',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  downloadText: {
    color: '#FFFFFF',
    fontSize: typography.size.sm,
    fontFamily: typography.fontFamily.semiBold,
  },
  resultsPreview: {
    marginTop: spacing.md,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.border,
    overflow: 'hidden',
  },
  previewRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 10,
    paddingHorizontal: 12,
    borderTopWidth: 1,
    borderTopColor: colors.border,
  },
  previewSubject: {
    color: colors.text,
    fontSize: typography.size.sm,
    fontFamily: typography.fontFamily.semiBold,
  },
  previewScore: {
    color: colors.text,
    fontSize: typography.size.sm,
    fontFamily: typography.fontFamily.semiBold,
  },
  courseRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    paddingVertical: 12,
  },
  courseIcon: {
    width: 44,
    height: 44,
    borderRadius: 14,
    backgroundColor: '#F3F6FB',
    borderWidth: 1,
    borderColor: colors.border,
  },
  courseTitle: {
    color: colors.text,
    fontSize: typography.size.md,
    fontFamily: typography.fontFamily.semiBold,
  },
  courseTitle2: {
    color: colors.text,
    fontSize: typography.size.md,
    fontFamily: typography.fontFamily.semiBold,
  },
  courseMeta: {
    marginTop: 2,
    color: colors.textMuted,
    fontSize: typography.size.sm,
  },
  courseInfoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    marginTop: 8,
  },
  metaChip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  metaChipText: {
    color: colors.textMuted,
    fontSize: typography.size.sm,
  },
  viewBtn: {
    height: 36,
    paddingHorizontal: 12,
    borderRadius: radius.pill,
    backgroundColor: '#111827',
    alignItems: 'center',
    justifyContent: 'center',
  },
  viewBtnText: {
    color: '#FFFFFF',
    fontSize: typography.size.sm,
    fontFamily: typography.fontFamily.semiBold,
  },
  statsCard: {
    paddingVertical: 16,
  },
  statsHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  dropdown: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingVertical: 6,
    paddingHorizontal: 10,
    borderRadius: radius.pill,
    backgroundColor: '#F3F4F6',
  },
  dropdownText: {
    color: colors.text,
    fontSize: typography.size.sm,
    fontFamily: typography.fontFamily.semiBold,
  },
  statsTabs: {
    flexDirection: 'row',
    gap: spacing.md,
    marginTop: spacing.md,
  },
  statsTabActive: {
    color: colors.text,
    fontSize: typography.size.sm,
    fontFamily: typography.fontFamily.semiBold,
  },
  statsTab: {
    color: colors.textMuted,
    fontSize: typography.size.sm,
    fontFamily: typography.fontFamily.semiBold,
  },
  chartWrap: {
    marginTop: spacing.md,
    height: 150,
  },
  chartGrid: {
    ...StyleSheet.absoluteFillObject,
    justifyContent: 'space-between',
  },
  chartLine: {
    height: 1,
    backgroundColor: '#EEF2F7',
  },
  chartRow: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'flex-end',
    gap: 10,
    paddingBottom: 18,
  },
  chartCol: {
    flex: 1,
    alignItems: 'center',
  },
  chartInner: {
    width: '100%',
    height: 110,
    position: 'relative',
  },
  chartDot: {
    position: 'absolute',
    left: '50%',
    marginLeft: -4,
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#111827',
  },
  chartSegment: {
    position: 'absolute',
    left: '50%',
    marginLeft: -1,
    width: 2,
    borderRadius: 2,
    backgroundColor: '#111827',
    opacity: 0.25,
  },
  day: {
    marginTop: 8,
    color: colors.textMuted,
    fontSize: 11,
  },
});
