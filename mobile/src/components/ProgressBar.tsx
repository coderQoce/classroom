import React from 'react';
import { StyleSheet, View } from 'react-native';

import { colors } from '../theme';
import { radius } from '../theme/radius';

type Props = {
  value: number;
};

export function ProgressBar({ value }: Props) {
  const clamped = Math.max(0, Math.min(1, value));
  return (
    <View style={styles.track}>
      <View style={[styles.fill, { width: `${clamped * 100}%` }]} />
    </View>
  );
}

const styles = StyleSheet.create({
  track: {
    height: 10,
    backgroundColor: '#EEF2F7',
    borderRadius: radius.pill,
    overflow: 'hidden',
  },
  fill: {
    height: 10,
    backgroundColor: colors.primary,
    borderRadius: radius.pill,
  },
});
