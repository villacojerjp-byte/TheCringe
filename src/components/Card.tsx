import React from 'react';
import { View, StyleSheet, ViewStyle, ViewProps } from 'react-native';
import { colors, radii, shadow } from '../theme';

export function Card({
  children,
  style,
  flat,
  ...rest
}: ViewProps & { style?: ViewStyle; flat?: boolean }) {
  return (
    <View style={[styles.card, !flat && shadow.card, style]} {...rest}>
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.surface,
    borderRadius: radii.lg,
    padding: 18,
  },
});
