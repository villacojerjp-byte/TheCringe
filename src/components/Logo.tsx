import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { colors, font } from '../theme';

// The brand mark: a rounded green square with a little "cringe" face.
export function LogoMark({ size = 26, radius }: { size?: number; radius?: number }) {
  const r = radius ?? size * 0.32;
  const eyeW = size * 0.1;
  const eyeH = size * 0.22;
  return (
    <LinearGradient
      colors={['#27E06E', '#12B354']}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      style={[styles.mark, { width: size, height: size, borderRadius: r }]}
    >
      <View style={[styles.face, { gap: size * 0.18 }]}>
        <View
          style={{
            width: eyeW,
            height: eyeH,
            borderRadius: eyeW,
            backgroundColor: '#0A3F22',
          }}
        />
        <View
          style={{
            width: eyeW,
            height: eyeH,
            borderRadius: eyeW,
            backgroundColor: '#0A3F22',
          }}
        />
      </View>
      <View
        style={{
          width: size * 0.34,
          height: size * 0.085,
          borderRadius: size,
          backgroundColor: '#0A3F22',
          marginTop: size * 0.06,
        }}
      />
    </LinearGradient>
  );
}

export function LogoRow({ size = 26 }: { size?: number }) {
  return (
    <View style={styles.row}>
      <LogoMark size={size} />
      <Text style={[styles.word, { fontSize: size * 0.74 }]}>The Cringe</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  mark: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  face: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  word: {
    fontFamily: font.display,
    color: colors.green,
    letterSpacing: -0.4,
  },
});
