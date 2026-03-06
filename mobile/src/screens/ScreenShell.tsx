import React from 'react';
import { SafeAreaView, StyleSheet, View, ViewStyle } from 'react-native';

import { colors } from '../theme';

type Props = {
  children: React.ReactNode;
  style?: ViewStyle;
};

export function ScreenShell({ children, style }: Props) {
  return (
    <SafeAreaView style={styles.safe}>
      <View style={[styles.content, style]}>{children}</View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: colors.background,
  },
  content: {
    flex: 1,
    backgroundColor: colors.background,
  },
});
