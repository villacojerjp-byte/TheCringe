import React, { useRef } from 'react';
import {
  Text,
  StyleSheet,
  Pressable,
  Animated,
  ViewStyle,
  View,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, font, radii, shadow } from '../theme';

type Variant = 'primary' | 'dark' | 'ghost' | 'soft';

export function Button({
  label,
  onPress,
  variant = 'primary',
  icon,
  style,
  disabled,
}: {
  label: string;
  onPress?: () => void;
  variant?: Variant;
  icon?: keyof typeof Ionicons.glyphMap;
  style?: ViewStyle;
  disabled?: boolean;
}) {
  const scale = useRef(new Animated.Value(1)).current;
  const spring = (to: number) =>
    Animated.spring(scale, {
      toValue: to,
      useNativeDriver: true,
      speed: 40,
      bounciness: 6,
    }).start();

  const palette: Record<Variant, { bg: string; fg: string }> = {
    primary: { bg: colors.green, fg: '#063318' },
    dark: { bg: colors.ink, fg: '#FFFFFF' },
    ghost: { bg: 'transparent', fg: colors.ink },
    soft: { bg: colors.bgSoft, fg: colors.ink },
  };
  const p = palette[variant];

  return (
    <Animated.View
      style={[
        { transform: [{ scale }], width: '100%' },
        variant !== 'ghost' && variant !== 'soft' ? shadow.soft : null,
        style,
      ]}
    >
      <Pressable
        disabled={disabled}
        onPressIn={() => spring(0.97)}
        onPressOut={() => spring(1)}
        onPress={onPress}
        style={[
          styles.btn,
          { backgroundColor: p.bg, opacity: disabled ? 0.45 : 1 },
          variant === 'ghost' && styles.ghostBorder,
        ]}
      >
        <View style={styles.inner}>
          {icon ? <Ionicons name={icon} size={19} color={p.fg} /> : null}
          <Text style={[styles.label, { color: p.fg }]}>{label}</Text>
        </View>
      </Pressable>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  btn: {
    height: 56,
    borderRadius: radii.pill,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 22,
  },
  ghostBorder: {
    borderWidth: 1.5,
    borderColor: colors.line,
  },
  inner: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 9,
  },
  label: {
    fontFamily: font.heavy,
    fontSize: 16.5,
    letterSpacing: -0.2,
  },
});
