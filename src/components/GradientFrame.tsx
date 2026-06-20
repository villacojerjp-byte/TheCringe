import React from 'react';
import { View, StyleSheet, ViewStyle } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { colors, radii } from '../theme';

// A soft multi-color gradient border wrapping white content — the signature
// "card" look used across the results / list screens.
export function GradientFrame({
  children,
  style,
  radius = radii.lg,
  borderWidth = 2,
  inset = colors.surface,
  gradient = ['#33D17A', '#3AC0E8', '#9B7BF0'],
}: {
  children: React.ReactNode;
  style?: ViewStyle;
  radius?: number;
  borderWidth?: number;
  inset?: string;
  gradient?: string[];
}) {
  return (
    <LinearGradient
      colors={gradient as [string, string, string]}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      style={[{ borderRadius: radius, padding: borderWidth }, style]}
    >
      <View
        style={[
          styles.inner,
          { borderRadius: radius - borderWidth, backgroundColor: inset },
        ]}
      >
        {children}
      </View>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  inner: {
    overflow: 'hidden',
  },
});
