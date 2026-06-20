import React from 'react';
import { View, Text, StyleSheet, ViewStyle } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { font } from '../theme';

export function Avatar({
  initials,
  c1,
  c2,
  size = 44,
  style,
  ring,
}: {
  initials: string;
  c1: string;
  c2: string;
  size?: number;
  style?: ViewStyle;
  ring?: string;
}) {
  return (
    <View
      style={[
        {
          width: size,
          height: size,
          borderRadius: size,
          padding: ring ? 2 : 0,
          backgroundColor: ring ?? 'transparent',
        },
        style,
      ]}
    >
      <LinearGradient
        colors={[c1, c2]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={[
          styles.av,
          { width: '100%', height: '100%', borderRadius: size },
        ]}
      >
        <Text style={[styles.initials, { fontSize: size * 0.42 }]}>
          {initials}
        </Text>
      </LinearGradient>
    </View>
  );
}

const styles = StyleSheet.create({
  av: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  initials: {
    fontFamily: font.heavy,
    color: '#FFFFFF',
  },
});
