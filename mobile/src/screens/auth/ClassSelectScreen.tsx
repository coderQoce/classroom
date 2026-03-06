import React, { useMemo } from 'react';
import { FlatList, Pressable, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';

import type { ClassLevel } from '../../navigation/types';
import { ScreenShell } from '../ScreenShell';
import { Card } from '../../components/Card';
import { Button } from '../../components/Button';
import { colors } from '../../theme';
import { radius } from '../../theme/radius';
import { spacing } from '../../theme/spacing';
import { typography } from '../../theme/typography';
import { useSession } from '../../state/session';

export function ClassSelectScreen() {
  const navigation = useNavigation<any>();
  const { setClassLevel, login } = useSession();

  const data = useMemo<ClassLevel[]>(
    () => ['JSS1', 'JSS2', 'JSS3', 'SSS1', 'SSS2', 'SSS3', 'WAEC', 'NECO', 'JAMB'],
    []
  );

  return (
    <ScreenShell>
      <View style={styles.container}>
        <View style={styles.topRow}>
          <Pressable
            onPress={() => {
              if (navigation.canGoBack()) navigation.goBack();
            }}
            style={({ pressed }) => [styles.close, pressed && { opacity: 0.7 }]}
          >
            <Ionicons name="chevron-back" size={22} color={colors.text} />
          </Pressable>
        </View>

        <Text style={styles.h1}>Select your class</Text>
        <Text style={styles.sub}>This personalizes subjects, notes, and practice.</Text>

        <FlatList
          contentContainerStyle={{ paddingTop: spacing.lg, paddingBottom: spacing.xl }}
          data={data}
          keyExtractor={(item) => item}
          numColumns={3}
          columnWrapperStyle={{ gap: spacing.sm }}
          renderItem={({ item }) => (
            <Pressable
              onPress={() => {
                setClassLevel(item);
                login();
              }}
              style={({ pressed }) => [
                styles.tile,
                pressed && { transform: [{ scale: 0.98 }], opacity: 0.9 },
              ]}
            >
              <Card style={styles.tileCard}>
                <Text style={styles.tileText}>{item}</Text>
              </Card>
            </Pressable>
          )}
        />

        <Button
          title="I’m not sure yet"
          variant="ghost"
          onPress={() => {
            setClassLevel('JSS1');
            login();
          }}
          style={{ marginBottom: spacing.xl }}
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
  topRow: {
    flexDirection: 'row',
    justifyContent: 'flex-start',
    alignItems: 'center',
    marginBottom: spacing.lg,
  },
  close: {
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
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
  tile: {
    flex: 1,
    marginBottom: spacing.sm,
  },
  tileCard: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 14,
    borderRadius: radius.lg,
  },
  tileText: {
    color: colors.text,
    fontFamily: typography.fontFamily.semiBold,
    fontSize: typography.size.md,
  },
});
