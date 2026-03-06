import React, { useMemo, useState } from 'react';
import { Animated, FlatList, Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';

import { ScreenShell } from '../ScreenShell';
import { Card } from '../../components/Card';
import { colors } from '../../theme';
import { radius } from '../../theme/radius';
import { spacing } from '../../theme/spacing';
import { typography } from '../../theme/typography';
import { useSession } from '../../state/session';

export function ClassroomScreen() {
  const navigation = useNavigation<any>();
  const { chats, archiveChat, deleteChat } = useSession();

  const [q, setQ] = useState('');
  const [menuChatId, setMenuChatId] = useState<string | null>(null);
  const pull = React.useRef(new Animated.Value(0)).current;
  const lastY = React.useRef(0);
  const [archivedPinned, setArchivedPinned] = useState(false);

  const archivedCount = useMemo(() => chats.filter((c) => c.archived).length, [chats]);
  const visible = useMemo(() => {
    const query = q.trim().toLowerCase();
    const list = chats.filter((c) => !c.archived);
    if (!query) return list;
    return list.filter((c) => c.title.toLowerCase().includes(query) || c.lastMessage.toLowerCase().includes(query));
  }, [chats, q]);

  return (
    <ScreenShell>
      <View style={styles.container}>
        <View style={styles.topRow}>
          <Text style={styles.h1}>Chats</Text>
          <Pressable
            onPress={() => navigation.navigate('Friends')}
            style={({ pressed }) => [styles.friendsBtn, pressed && { opacity: 0.9 }]}
            hitSlop={8}
          >
            <Ionicons name="person-add-outline" size={18} color={colors.text} />
          </Pressable>
        </View>

        <View style={styles.searchWrap}>
          <Ionicons name="search-outline" size={18} color={colors.textMuted} />
          <TextInput value={q} onChangeText={setQ} placeholder="Search" placeholderTextColor={colors.textMuted} style={styles.search} />
        </View>

        <Animated.FlatList
          contentContainerStyle={{ paddingTop: spacing.md, paddingBottom: 16 }}
          data={visible}
          keyExtractor={(i) => i.id}
          ItemSeparatorComponent={() => <View style={styles.sep} />}
          onScrollBeginDrag={() => setMenuChatId(null)}
          onScrollEndDrag={() => {
            if (lastY.current < -44) setArchivedPinned(true);
            if (archivedPinned && lastY.current > 6) setArchivedPinned(false);
          }}
          onMomentumScrollBegin={() => setMenuChatId(null)}
          onScroll={Animated.event(
            [{ nativeEvent: { contentOffset: { y: pull } } }],
            {
              useNativeDriver: false,
              listener: (e: any) => {
                const y = e?.nativeEvent?.contentOffset?.y ?? 0;
                lastY.current = y;
                if (y > 0 && menuChatId) setMenuChatId(null);
              },
            }
          )}
          scrollEventThrottle={16}
          ListHeaderComponent={() => {
            const h = archivedPinned
              ? 56
              : pull.interpolate({
                inputRange: [-90, -48, -20, 0],
                outputRange: [72, 56, 16, 0],
                extrapolate: 'clamp',
              });
            const o = archivedPinned
              ? 1
              : pull.interpolate({
                inputRange: [-60, -20, 0],
                outputRange: [1, 0.25, 0],
                extrapolate: 'clamp',
              });

            return (
              <Animated.View style={[styles.archivedReveal, { height: h as any, opacity: o as any }]}>
                <Pressable
                  onPress={() => {
                    setMenuChatId(null);
                    navigation.navigate('ArchivedChats');
                  }}
                  style={({ pressed }) => [styles.archivedRow, pressed && { opacity: 0.92 }]}
                >
                  <View style={styles.archivedIcon}>
                    <Ionicons name="archive-outline" size={18} color={colors.text} />
                  </View>
                  <Text style={styles.archivedText}>Archived</Text>
                  <View style={{ flex: 1 }} />
                  <Text style={styles.archivedCount}>{archivedCount ? String(archivedCount) : ''}</Text>
                  <Ionicons name="chevron-forward" size={18} color={colors.textMuted} />
                </Pressable>
              </Animated.View>
            );
          }}
          renderItem={({ item }) => (
            <Card>
              <View style={styles.row}>
                <Pressable
                  onPress={() => {
                    setMenuChatId(null);
                    navigation.navigate('ChatThread', { chatId: item.id, title: item.title });
                  }}
                  style={({ pressed }) => [styles.rowMain, pressed && { opacity: 0.92 }]}
                >
                  <View style={[styles.avatar, { backgroundColor: item.avatarColor }]}>
                    <Text style={styles.avatarText}>{item.title.slice(0, 1).toUpperCase()}</Text>
                  </View>
                  <View style={{ flex: 1 }}>
                    <View style={styles.rowTop}>
                      <Text style={styles.name} numberOfLines={1}>
                        {item.title}
                      </Text>
                      <Text style={styles.time}>{item.time}</Text>
                    </View>
                    <Text style={styles.preview} numberOfLines={1}>
                      {item.lastMessage}
                    </Text>
                  </View>
                  {item.unread ? (
                    <View style={styles.unread}>
                      <Text style={styles.unreadText}>{item.unread}</Text>
                    </View>
                  ) : null}
                </Pressable>

                <Pressable
                  onPress={() => setMenuChatId((prev) => (prev === item.id ? null : item.id))}
                  hitSlop={10}
                  style={({ pressed }) => [styles.menuBtn, pressed && { opacity: 0.85 }]}
                >
                  <Ionicons name="ellipsis-vertical" size={16} color={colors.textMuted} />
                </Pressable>
              </View>

              {menuChatId === item.id ? (
                <View style={styles.menu}>
                  <Pressable
                    onPress={() => {
                      archiveChat(item.id);
                      setMenuChatId(null);
                    }}
                    style={({ pressed }) => [styles.menuItem, pressed && { opacity: 0.85 }]}
                  >
                    <Text style={styles.menuText}>Archive</Text>
                  </Pressable>
                  <Pressable
                    onPress={() => {
                      deleteChat(item.id);
                      setMenuChatId(null);
                    }}
                    style={({ pressed }) => [styles.menuItem, pressed && { opacity: 0.85 }]}
                  >
                    <Text style={[styles.menuText, { color: colors.danger }]}>Delete</Text>
                  </Pressable>
                </View>
              ) : null}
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
  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    marginBottom: spacing.md,
  },
  h1: {
    flex: 1,
    fontSize: typography.size.xl,
    fontFamily: typography.fontFamily.bold,
    color: colors.text,
  },
  friendsBtn: {
    width: 40,
    height: 40,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surface,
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
  archivedReveal: {
    marginTop: spacing.md,
    overflow: 'hidden',
    marginBottom: spacing.sm,
  },
  archivedRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    paddingVertical: 12,
    paddingHorizontal: 10,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  archivedIcon: {
    width: 34,
    height: 34,
    borderRadius: 14,
    backgroundColor: colors.surface,
    alignItems: 'center',
    justifyContent: 'center',
  },
  archivedText: {
    color: colors.text,
    fontSize: typography.size.md,
    fontFamily: typography.fontFamily.semiBold,
  },
  archivedCount: {
    color: colors.textMuted,
    fontSize: typography.size.sm,
    marginRight: 4,
  },
  sep: {
    height: spacing.sm,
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
    width: 46,
    height: 46,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: {
    color: '#FFFFFF',
    fontFamily: typography.fontFamily.bold,
    fontSize: typography.size.md,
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
  unread: {
    marginLeft: spacing.sm,
    minWidth: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: colors.success,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 6,
  },
  unreadText: {
    color: '#FFFFFF',
    fontSize: 11,
    fontFamily: typography.fontFamily.semiBold,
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
});
