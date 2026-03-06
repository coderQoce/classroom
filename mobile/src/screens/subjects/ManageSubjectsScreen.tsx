import React, { useMemo, useState } from 'react';
import { Alert, FlatList, Pressable, StyleSheet, Text, TextInput, View } from 'react-native';

import { ScreenShell } from '../ScreenShell';
import { Card } from '../../components/Card';
import { Button } from '../../components/Button';
import { colors } from '../../theme';
import { radius } from '../../theme/radius';
import { spacing } from '../../theme/spacing';
import { typography } from '../../theme/typography';

type SubjectItem = {
  id: string;
  name: string;
  selected: boolean;
};

export function ManageSubjectsScreen() {
  const allowedSubjects = useMemo(
    () => [
      'Mathematics',
      'English Language',
      'Biology',
      'Chemistry',
      'Physics',
      'Civic Education',
      'Economics',
      'Government',
      'Literature in English',
      'Agricultural Science',
      'Further Mathematics',
      'Computer Studies',
      'Basic Science',
      'Basic Technology',
    ],
    []
  );

  const base = useMemo<SubjectItem[]>(
    () => [
      { id: 'math', name: 'Mathematics', selected: true },
      { id: 'eng', name: 'English Language', selected: true },
      { id: 'bio', name: 'Biology', selected: false },
      { id: 'chem', name: 'Chemistry', selected: false },
      { id: 'phy', name: 'Physics', selected: false },
      { id: 'civic', name: 'Civic Education', selected: true },
    ],
    []
  );

  const [query, setQuery] = useState('');
  const [items, setItems] = useState(base);
  const [manual, setManual] = useState('');

  const visible = items.filter((s) => s.name.toLowerCase().includes(query.trim().toLowerCase()));

  function toggle(id: string) {
    setItems((prev) => prev.map((p) => (p.id === id ? { ...p, selected: !p.selected } : p)));
  }

  function normalize(name: string) {
    return name.trim().replace(/\s+/g, ' ');
  }

  function slug(name: string) {
    return normalize(name).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
  }

  function addManual() {
    const name = normalize(manual);
    if (!name) return;

    const allowed = allowedSubjects.find((s) => s.toLowerCase() === name.toLowerCase());
    if (!allowed) {
      Alert.alert('Subject not available', 'This subject is not in the approved subject list.');
      return;
    }

    const exists = items.some((i) => i.name.toLowerCase() === allowed.toLowerCase());
    if (exists) {
      Alert.alert('Already added', 'This subject is already in your list.');
      return;
    }

    const id = slug(allowed);
    setItems((prev) => [{ id, name: allowed, selected: true }, ...prev]);
    setManual('');
  }

  const selectedCount = items.filter((i) => i.selected).length;

  return (
    <ScreenShell>
      <View style={styles.container}>
        <Card>
          <Text style={styles.h1}>Your subjects</Text>
          <Text style={styles.sub}>Add or remove subjects for your learning plan.</Text>

          <TextInput
            value={query}
            onChangeText={setQuery}
            placeholder="Search subjects"
            placeholderTextColor={colors.textMuted}
            style={styles.input}
          />

          <Text style={styles.meta}>{selectedCount} selected</Text>
        </Card>

        <Card style={{ marginTop: spacing.md }}>
          <Text style={styles.title}>Add a subject</Text>
          <Text style={styles.meta}>Type a subject name exactly and we will verify it.</Text>
          <View style={styles.manualRow}>
            <TextInput
              value={manual}
              onChangeText={setManual}
              placeholder="e.g. Economics"
              placeholderTextColor={colors.textMuted}
              style={[styles.input, { flex: 1, marginTop: 0 }]}
            />
            <Button title="Add" onPress={addManual} style={{ height: 46, paddingHorizontal: 14 }} />
          </View>
        </Card>

        <FlatList
          style={{ marginTop: spacing.lg }}
          contentContainerStyle={{ paddingBottom: 16 }}
          data={visible}
          keyExtractor={(i) => i.id}
          ItemSeparatorComponent={() => <View style={{ height: spacing.sm }} />}
          renderItem={({ item }) => (
            <Pressable
              onPress={() => toggle(item.id)}
              style={({ pressed }) => [pressed && { opacity: 0.92, transform: [{ scale: 0.99 }] }]}
            >
              <Card style={styles.row}>
                <View style={{ flex: 1 }}>
                  <Text style={styles.title}>{item.name}</Text>
                  <Text style={styles.meta}>{item.selected ? 'Included' : 'Not included'}</Text>
                </View>
                <View
                  style={[
                    styles.badge,
                    { backgroundColor: item.selected ? '#E3F2FD' : '#F3F6FB' },
                    { borderColor: item.selected ? '#BBD7F5' : colors.border },
                  ]}
                >
                  <Text style={[styles.badgeText, { color: item.selected ? colors.primary : colors.textMuted }]}>
                    {item.selected ? 'Remove' : 'Add'}
                  </Text>
                </View>
              </Card>
            </Pressable>
          )}
          ListEmptyComponent={
            <Card>
              <Text style={styles.meta}>No subjects found.</Text>
            </Card>
          }
        />

        <Button title="Save" onPress={() => { }} style={{ marginTop: spacing.sm }} />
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
    fontSize: typography.size.lg,
    fontFamily: typography.fontFamily.bold,
  },
  sub: {
    marginTop: 6,
    color: colors.textMuted,
    fontSize: typography.size.md,
    lineHeight: typography.lineHeight.md,
  },
  input: {
    marginTop: spacing.md,
    height: 46,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.border,
    paddingHorizontal: 12,
    color: colors.text,
    backgroundColor: '#FFFFFF',
  },
  manualRow: {
    marginTop: spacing.md,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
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
  badge: {
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 14,
    borderWidth: 1,
  },
  badgeText: {
    fontSize: typography.size.sm,
    fontFamily: typography.fontFamily.semiBold,
  },
});
