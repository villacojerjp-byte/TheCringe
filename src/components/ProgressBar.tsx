import React, { useEffect, useRef } from 'react';
import { View, StyleSheet, Animated, DimensionValue } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { colors, radii } from '../theme';

const AnimatedGradient = Animated.createAnimatedComponent(LinearGradient);

export function ProgressBar({
  progress,
  height = 12,
  track = '#E6EBE5',
  colorsArr = ['#27E06E', '#12B354'],
  animated = true,
}: {
  progress: number; // 0..1
  height?: number;
  track?: string;
  colorsArr?: string[];
  animated?: boolean;
}) {
  const w = useRef(new Animated.Value(animated ? 0 : progress)).current;

  useEffect(() => {
    if (!animated) {
      w.setValue(progress);
      return;
    }
    Animated.timing(w, {
      toValue: progress,
      duration: 650,
      useNativeDriver: false,
    }).start();
  }, [progress, animated, w]);

  const width = w.interpolate({
    inputRange: [0, 1],
    outputRange: ['0%', '100%'],
  }) as unknown as DimensionValue;

  return (
    <View style={[styles.track, { height, backgroundColor: track }]}>
      <Animated.View style={{ width, height: '100%' }}>
        <LinearGradient
          colors={colorsArr as [string, string]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 0 }}
          style={{ flex: 1, borderRadius: radii.pill }}
        />
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  track: {
    width: '100%',
    borderRadius: radii.pill,
    overflow: 'hidden',
  },
});
