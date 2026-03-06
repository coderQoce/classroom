import React, { useMemo } from 'react';
import { FlatList, StyleSheet, Text, View } from 'react-native';

import { ScreenShell } from '../ScreenShell';
import { Card } from '../../components/Card';
import { Button } from '../../components/Button';
import { colors } from '../../theme';
import { spacing } from '../../theme/spacing';
import { typography } from '../../theme/typography';

type Assignment = {
  id: string;
  title: string;
  subject: string;
  deadline: string;
  status: 'Pending' | 'Submitted' | 'Graded';
  score?: number;
};

export function AssignmentsScreen() {
  const data = useMemo<Assignment[]>(
    () => [
      { id: 'a1', title: 'Essay: My Holiday', subject: 'English', deadline: 'Tomorrow', status: 'Pending' },
      { id: 'a2', title: 'Algebra Worksheet', subject: 'Mathematics', deadline: 'Friday', status: 'Submitted' },
      { id: 'a3', title: 'Biology MCQs', subject: 'Biology', deadline: 'Last week', status: 'Graded', score: 78 },
    ],
    []
  );

  return (
    <ScreenShell>
      <View style={styles.container}>
        <FlatList
          contentContainerStyle={{ paddingBottom: 16 }}
          data={data}
          keyExtractor={(a) => a.id}
          ItemSeparatorComponent={() => <View style={{ height: spacing.sm }} />}
          renderItem={({ item }) => (
            <Card>
              <Text style={styles.title}>{item.title}</Text>
              <Text style={styles.meta}>
                {item.subject} • Deadline: {item.deadline}
              </Text>

              <View style={{ marginTop: spacing.md, flexDirection: 'row', gap: spacing.sm }}>
                <StatusChip status={item.status} score={item.score} />
                <View style={{ flex: 1 }} />
              </View>

              <View style={{ marginTop: spacing.md, flexDirection: 'row', gap: spacing.sm }}>
                <Button title={item.status === 'Pending' ? 'Submit' : 'View'} onPress={() => {}} style={{ flex: 1 }} />
                <Button title="Details" variant="secondary" onPress={() => {}} style={{ flex: 1 }} />
              </View>
            </Card>
          )}
        />
      </View>
    </ScreenShell>
  );
}

function StatusChip({ status, score }: { status: Assignment['status']; score?: number }) {
  const bg =
    status === 'Pending' ? '#FFF7ED' : status === 'Submitted' ? '#EEF2FF' : '#ECFDF5';
  const border =
    status === 'Pending' ? '#FED7AA' : status === 'Submitted' ? '#C7D2FE' : '#A7F3D0';
  const color =
    status === 'Pending' ? colors.warning : status === 'Submitted' ? colors.info : colors.success;

  return (
    <View style={[styles.chip, { backgroundColor: bg, borderColor: border }]}> 
      <Text style={[styles.chipText, { color }]}>
        {status}{status === 'Graded' && typeof score === 'number' ? ` • ${score}%` : ''}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: spacing.xl,
  },
  title: {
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
  chip: {
    paddingVertical: 6,
    paddingHorizontal: 10,
    borderRadius: 14,
    borderWidth: 1,
  },
  chipText: {
    fontSize: typography.size.sm,
    fontFamily: typography.fontFamily.semiBold,
  },
});
