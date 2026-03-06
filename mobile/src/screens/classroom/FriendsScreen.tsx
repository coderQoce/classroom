import React, { useMemo, useState } from 'react';
import { FlatList, Pressable, StyleSheet, Text, TextInput, View } from 'react-native';

import { ScreenShell } from '../ScreenShell';
import { Card } from '../../components/Card';
import { Button } from '../../components/Button';
import { colors } from '../../theme';
import { radius } from '../../theme/radius';
import { spacing } from '../../theme/spacing';
import { typography } from '../../theme/typography';
import { useSession } from '../../state/session';

export function FriendsScreen() {
  const { friends, toggleFriend, startPrivateChat } = useSession();
  const [query, setQuery] = useState('');
  const visible = friends.filter((p) => p.name.toLowerCase().includes(query.trim().toLowerCase()));

  const friendsList = useMemo(() => visible.filter((p) => p.isFriend), [visible]);
  const suggestedList = useMemo(() => visible.filter((p) => !p.isFriend), [visible]);

  const friendsCount = friends.filter((p) => p.isFriend).length;

  return (
    <ScreenShell>
      <View style={styles.container}>
        <Card>
          <Text style={styles.h1}>Friends</Text>
          <Text style={styles.sub}>Connect with classmates and study together.</Text>

          <View style={styles.searchWrap}>
            <TextInput
              value={query}
              onChangeText={setQuery}
              placeholder="Search"
              placeholderTextColor={colors.textMuted}
              style={styles.search}
            />
          </View>

          <Text style={styles.meta}>{friendsCount} friends</Text>
        </Card>

        <FlatList
          contentContainerStyle={{ paddingTop: spacing.lg, paddingBottom: 16 }}
          data={[...friendsList, ...suggestedList]}
          keyExtractor={(p) => p.id}
          ItemSeparatorComponent={() => <View style={{ height: spacing.sm }} />}
          ListHeaderComponent={() => (
            <View style={{ gap: spacing.sm }}>
              <Text style={styles.section}>My friends</Text>
              {!friendsList.length ? <Text style={styles.empty}>No friends yet. Add classmates below.</Text> : null}
              {!!suggestedList.length ? <Text style={[styles.section, { marginTop: spacing.lg }]}>Add new friends</Text> : null}
            </View>
          )}
          renderItem={({ item }) => (
            <Card>
              <View style={styles.row}>
                <View style={[styles.avatar, { backgroundColor: item.avatarColor }]}>
                  <Text style={styles.avatarText}>{item.name.slice(0, 1).toUpperCase()}</Text>
                </View>
                <View style={{ flex: 1 }}>
                  <Text style={styles.name}>{item.name}</Text>
                  <Text style={styles.meta}>{item.classLabel}</Text>
                </View>

                {item.isFriend ? (
                  <View style={{ flexDirection: 'row', gap: spacing.sm }}>
                    <Button
                      title="Message"
                      variant="secondary"
                      onPress={() => {
                        const chatId = startPrivateChat(item.id);
                        navigation.navigate('ChatThread', { chatId, title: item.name });
                      }}
                      style={{ minHeight: 40 }}
                    />
                    <Button title="Remove" variant="secondary" onPress={() => toggleFriend(item.id)} style={{ minHeight: 40 }} />
                  </View>
                ) : (
                  <Button title="Add" variant="primary" onPress={() => toggleFriend(item.id)} style={{ minHeight: 40 }} />
                )}
              </View>
            </Card>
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
    fontSize: typography.size.lg,
    fontFamily: typography.fontFamily.bold,
  },
  sub: {
    marginTop: 6,
    color: colors.textMuted,
    fontSize: typography.size.md,
    lineHeight: typography.lineHeight.md,
  },
  searchWrap: {
    marginTop: spacing.md,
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
  meta: {
    marginTop: 8,
    color: colors.textMuted,
    fontSize: typography.size.sm,
    lineHeight: 18,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
  },
  avatar: {
    width: 44,
    height: 44,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: {
    color: '#FFFFFF',
    fontFamily: typography.fontFamily.bold,
    fontSize: typography.size.md,
  },
  name: {
    color: colors.text,
    fontSize: typography.size.md,
    fontFamily: typography.fontFamily.semiBold,
  },
  section: {
    color: colors.textMuted,
    fontSize: typography.size.sm,
    fontFamily: typography.fontFamily.semiBold,
    marginLeft: 4,
  },
  empty: {
    color: colors.textMuted,
    fontSize: typography.size.sm,
    lineHeight: 18,
    marginLeft: 4,
  },
});
