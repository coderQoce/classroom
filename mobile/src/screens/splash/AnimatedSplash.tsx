import React, { useEffect, useRef } from 'react';
import { Animated, Easing, Image, StyleSheet, View } from 'react-native';

import { colors } from '../../theme';
import { typography } from '../../theme/typography';

export function AnimatedSplash({ onDone }: { onDone: () => void }) {
  const opacity = useRef(new Animated.Value(1)).current;
  const y = useRef(new Animated.Value(8)).current;
  const wordOpacity = useRef(new Animated.Value(0)).current;
  const capY = useRef(new Animated.Value(-70)).current;
  const capRotate = useRef(new Animated.Value(0)).current;
  const capBounce = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const danceStep = Animated.sequence([
      Animated.parallel([
        Animated.timing(capRotate, {
          toValue: 1,
          duration: 140,
          easing: Easing.out(Easing.quad),
          useNativeDriver: true,
        }),
        Animated.timing(capBounce, {
          toValue: -1,
          duration: 140,
          easing: Easing.out(Easing.quad),
          useNativeDriver: true,
        }),
      ]),
      Animated.parallel([
        Animated.timing(capRotate, {
          toValue: -1,
          duration: 140,
          easing: Easing.inOut(Easing.quad),
          useNativeDriver: true,
        }),
        Animated.timing(capBounce, {
          toValue: 1,
          duration: 140,
          easing: Easing.inOut(Easing.quad),
          useNativeDriver: true,
        }),
      ]),
      Animated.parallel([
        Animated.timing(capRotate, {
          toValue: 0,
          duration: 140,
          easing: Easing.in(Easing.quad),
          useNativeDriver: true,
        }),
        Animated.timing(capBounce, {
          toValue: 0,
          duration: 140,
          easing: Easing.in(Easing.quad),
          useNativeDriver: true,
        }),
      ]),
    ]);

    Animated.sequence([
      Animated.parallel([
        Animated.timing(wordOpacity, {
          toValue: 1,
          duration: 760,
          easing: Easing.out(Easing.cubic),
          useNativeDriver: true,
        }),
        Animated.timing(y, {
          toValue: 0,
          duration: 760,
          easing: Easing.out(Easing.cubic),
          useNativeDriver: true,
        }),
        Animated.timing(capY, {
          toValue: -70,
          duration: 760,
          easing: Easing.out(Easing.cubic),
          useNativeDriver: true,
        }),
      ]),
      Animated.sequence([danceStep, danceStep, danceStep]),
      Animated.timing(capY, {
        toValue: -18,
        duration: 650,
        easing: Easing.in(Easing.cubic),
        useNativeDriver: true,
      }),
      Animated.delay(850),
      Animated.timing(opacity, {
        toValue: 0,
        duration: 650,
        easing: Easing.in(Easing.cubic),
        useNativeDriver: true,
      }),
    ]).start(() => onDone());

    return () => undefined;
  }, [capBounce, capRotate, capY, onDone, opacity, wordOpacity, y]);

  const capSpin = capRotate.interpolate({
    inputRange: [-1, 0, 1],
    outputRange: ['-10deg', '0deg', '10deg'],
  });

  const capBob = capBounce.interpolate({
    inputRange: [-1, 0, 1],
    outputRange: [-3, 0, 3],
  });

  return (
    <Animated.View style={[styles.root, { opacity }]}>
      <View style={styles.bg} />
      <View style={styles.center}>
        <Animated.View style={[styles.logoWrap, { transform: [{ translateY: y }] }]}>
          <View style={styles.wordmarkRow}>
            <View style={styles.markWrap}>
              <Image source={require('../../../assets/c.jpg')} style={styles.cMark} />
              <Animated.Image
                source={require('../../../assets/cap.jpg')}
                style={[
                  styles.capMark,
                  {
                    transform: [{ translateY: capY }, { translateY: capBob }, { rotate: capSpin }],
                  },
                ]}
              />
            </View>
            <Animated.Text style={[styles.logoText, { opacity: wordOpacity }]}>lassroom</Animated.Text>
          </View>
          <Animated.Text style={[styles.tagline, { opacity: wordOpacity }]}>The Complete Online School App</Animated.Text>
        </Animated.View>
      </View>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  root: {
    ...StyleSheet.absoluteFillObject,
    zIndex: 999,
  },
  bg: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: '#FFFFFF',
  },
  center: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 24,
  },
  logoWrap: {
    alignItems: 'center',
  },
  wordmarkRow: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    gap: 4,
  },
  markWrap: {
    width: 40,
    height: 56,
    position: 'relative',
    justifyContent: 'flex-end',
    alignItems: 'center',
  },
  cMark: {
    width: 40,
    height: 40,
    resizeMode: 'contain',
  },
  capMark: {
    position: 'absolute',
    top: 0,
    width: 36,
    height: 36,
    resizeMode: 'contain',
  },
  logoText: {
    color: colors.text,
    fontSize: 34,
    fontFamily: typography.fontFamily.bold,
    letterSpacing: 0.2,
    marginLeft: -2,
  },
  tagline: {
    marginTop: 8,
    color: colors.textMuted,
    fontSize: 14,
    lineHeight: 20,
    fontFamily: typography.fontFamily.regular,
    textAlign: 'center',
  },
});
