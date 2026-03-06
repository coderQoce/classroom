import React, { useMemo, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';

import { ScreenShell } from '../ScreenShell';
import { Card } from '../../components/Card';
import { colors } from '../../theme';
import { radius } from '../../theme/radius';
import { spacing } from '../../theme/spacing';
import { typography } from '../../theme/typography';
import { useSession } from '../../state/session';

export function ArchivedChatsScreen() {
  const navigation = useNavigation<any>();
  const { chats, unarchiveChat, deleteChat } = useSession();
  const [q, setQ] = useState('');
  const [menuChatId, setMenuChatId] = useState<string | null>(null);

  const archived = useMemo(() => chats.filter((c) => c.archived), [chats]);
  const visible = useMemo(() => {
    const query = q.trim().toLowerCase();
    if (!query) return archived;
    return archived.filter((c) => c.title.toLowerCase().includes(query) || c.lastMessage.toLowerCase().includes(query));
  }, [archived, q]);

  return (
    <ScreenShell>
      <ScrollView contentContainerStyle={styles.container} showsVerticalScrollIndicator={false}>
        <View style={styles.searchWrap}>
          <Ionicons name="search-outline" size={18} color={colors.textMuted} />
          <TextInput value={q} onChangeText={setQ} placeholder="Search archived" placeholderTextColor={colors.textMuted} style={styles.search} />
        </View>

        <View style={{ marginTop: spacing.md, gap: spacing.sm }}>
          {visible.map((c) => (
            <Card key={c.id}>
              <View style={styles.row}>
                <Pressable
                  onPress={() => navigation.navigate('ChatThread', { chatId: c.id, title: c.title })}
                  style={({ pressed }) => [styles.rowMain, pressed && { opacity: 0.92 }]}
                >
                  <View style={[styles.avatar, { backgroundColor: c.avatarColor }]} />
                  <View style={{ flex: 1 }}>
                    <View style={styles.rowTop}>
                      <Text style={styles.name} numberOfLines={1}>
                        {c.title}
                      </Text>
                      <Text style={styles.time}>{c.time}</Text>
                    </View>
                    <Text style={styles.preview} numberOfLines={1}>
                      {c.lastMessage}
                    </Text>
                  </View>
                </Pressable>

                <Pressable onPress={() => setMenuChatId(c.id)} hitSlop={10} style={({ pressed }) => [styles.menuBtn, pressed && { opacity: 0.85 }]}>
                  <Ionicons name="ellipsis-vertical" size={16} color={colors.textMuted} />
                </Pressable>
              </View>

              {menuChatId === c.id ? (
                <View style={styles.menu}>
                  <Pressable
                    onPress={() => {
                      unarchiveChat(c.id);
                      setMenuChatId(null);
                    }}
                    style={({ pressed }) => [styles.menuItem, pressed && { opacity: 0.85 }]}
                  >
                    <Text style={styles.menuText}>Unarchive</Text>
                  </Pressable>
                  <Pressable
                    onPress={() => {
                      deleteChat(c.id);
                      setMenuChatId(null);
                    }}
                    style={({ pressed }) => [styles.menuItem, pressed && { opacity: 0.85 }]}
                  >
                    <Text style={[styles.menuText, { color: colors.danger }]}>Delete</Text>
                  </Pressable>
                </View>
              ) : null}
            </Card>
          ))}

          {!visible.length ? (
            <Card>
              <Text style={styles.empty}>No archived chats</Text>
            </Card>
          ) : null}
        </View>
      </ScrollView>
    </ScreenShell>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    padding: spacing.xl,
    paddingBottom: spacing.xl + 32,
    backgroundColor: colors.background,
  },
  searchWrap: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    paddingHorizontal: 12,
    height: 48,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surface,
  },
  search: {
    flex: 1,
    color: colors.text,
    fontSize: typography.size.md,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
  },
  rowMain: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
  },
  avatar: {
    width: 44,
    height: 44,
    borderRadius: 14,
  },
  rowTop: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
  },
  name: {
    flex: 1,
    color: colors.text,
    fontSize: typography.size.md,
    fontFamily: typography.fontFamily.semiBold,
  },
  time: {
    color: colors.textMuted,
    fontSize: typography.size.sm,
  },
  preview: {
    marginTop: 4,
    color: colors.textMuted,
    fontSize: typography.size.sm,
  },
  menuBtn: {
    width: 34,
    height: 34,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surface,
  },
  menu: {
    marginTop: spacing.sm,
    borderTopWidth: 1,
    borderTopColor: colors.border,
    paddingTop: spacing.sm,
    flexDirection: 'row',
    gap: spacing.sm,
  },
  menuItem: {
    paddingVertical: 10,
    paddingHorizontal: 12,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surface,
  },
  menuText: {
    color: colors.text,
    fontSize: typography.size.sm,
    fontFamily: typography.fontFamily.semiBold,
  },
  empty: {
    color: colors.textMuted,
    fontSize: typography.size.sm,
    textAlign: 'center',
  },
});
