import React, { useMemo, useState } from 'react';
import { FlatList, Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { useRoute } from '@react-navigation/native';

import { ScreenShell } from '../ScreenShell';
import { colors } from '../../theme';
import { radius } from '../../theme/radius';
import { spacing } from '../../theme/spacing';
import { typography } from '../../theme/typography';

type Msg = {
  id: string;
  fromMe: boolean;
  text: string;
  time: string;
};

export function ChatThreadScreen() {
  const route = useRoute<any>();
  const chatId = String(route.params?.chatId ?? '');

  const seed = useMemo<Msg[]>(() => {
    if (chatId.startsWith('g')) {
      return [
        { id: 'm1', fromMe: false, text: 'Who understands Algebra topic 2?', time: '23:10' },
        { id: 'm2', fromMe: true, text: 'I can explain it. Which part?', time: '23:11' },
        { id: 'm3', fromMe: false, text: 'Transposing and simplifying', time: '23:12' },
      ];
    }

    return [
      { id: 'm1', fromMe: false, text: 'Hi! How was your day?', time: '18:04' },
      { id: 'm2', fromMe: true, text: 'Good. I’m revising now.', time: '18:05' },
    ];
  }, [chatId]);

  const [text, setText] = useState('');
  const [messages, setMessages] = useState(seed);

  function send() {
    const t = text.trim();
    if (!t) return;
    setMessages((prev) => [...prev, { id: String(Date.now()), fromMe: true, text: t, time: 'now' }]);
    setText('');
  }

  return (
    <ScreenShell>
      <View style={styles.container}>
        <FlatList
          style={{ flex: 1 }}
          contentContainerStyle={{ padding: spacing.xl, paddingBottom: spacing.lg, gap: spacing.sm }}
          data={messages}
          keyExtractor={(m) => m.id}
          renderItem={({ item }) => (
            <View style={[styles.bubble, item.fromMe ? styles.bubbleMe : styles.bubbleOther]}>
              <Text style={[styles.bubbleText, item.fromMe ? styles.bubbleTextMe : styles.bubbleTextOther]}>{item.text}</Text>
              <Text style={[styles.time, item.fromMe ? styles.timeMe : styles.timeOther]}>{item.time}</Text>
            </View>
          )}
        />

        <View style={styles.composer}>
          <TextInput
            value={text}
            onChangeText={setText}
            placeholder="Message"
            placeholderTextColor={colors.textMuted}
            style={styles.input}
          />
          <Pressable onPress={send} style={({ pressed }) => [styles.sendBtn, pressed && { opacity: 0.9 }]}>
            <Text style={styles.sendText}>Send</Text>
          </Pressable>
        </View>
      </View>
    </ScreenShell>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  bubble: {
    maxWidth: '82%',
    borderRadius: radius.lg,
    paddingVertical: 10,
    paddingHorizontal: 12,
    borderWidth: 1,
  },
  bubbleMe: {
    alignSelf: 'flex-end',
    backgroundColor: colors.chatOtherBubble,
    borderColor: colors.border,
  },
  bubbleOther: {
    alignSelf: 'flex-start',
    backgroundColor: colors.surface,
    borderColor: colors.border,
  },
  bubbleText: {
    fontSize: typography.size.md,
    lineHeight: 22,
  },
  bubbleTextMe: {
    color: colors.text,
  },
  bubbleTextOther: {
    color: colors.text,
  },
  time: {
    marginTop: 6,
    fontSize: 11,
  },
  timeMe: {
    color: colors.textMuted,
    textAlign: 'right',
  },
  timeOther: {
    color: colors.textMuted,
  },
  composer: {
    flexDirection: 'row',
    gap: spacing.sm,
    padding: spacing.md,
    borderTopWidth: 1,
    borderTopColor: colors.border,
    backgroundColor: colors.background,
  },
  input: {
    flex: 1,
    height: 46,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.border,
    paddingHorizontal: 12,
    backgroundColor: colors.surface,
    color: colors.text,
    fontSize: typography.size.md,
  },
  sendBtn: {
    height: 46,
    paddingHorizontal: 16,
    borderRadius: radius.lg,
    backgroundColor: colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
  },
  sendText: {
    color: '#FFFFFF',
    fontFamily: typography.fontFamily.semiBold,
    fontSize: typography.size.md,
  },
});
