import React from 'react';
import {
  View,
  StyleSheet,
  Pressable,
  Text,
  Platform,
  useWindowDimensions,
  StatusBar,
  ViewStyle,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, font } from '../theme';
import { LogoRow } from './Logo';

export const insetTop = Platform.OS === 'web' ? 16 : (StatusBar.currentHeight ?? 44) + 6;
export const insetBottom = Platform.OS === 'web' ? 10 : 18;

// Centers a phone-shaped column on wide screens; fills the screen on devices.
export function AppFrame({ children }: { children: React.ReactNode }) {
  const { width, height } = useWindowDimensions();
  const isWide = Platform.OS === 'web' && width >= 560;

  if (!isWide) {
    return <View style={styles.fill}>{children}</View>;
  }

  const h = Math.min(height - 48, 924);
  return (
    <View style={styles.page}>
      <View style={[styles.phone, { height: h }]}>{children}</View>
    </View>
  );
}

export function Screen({
  children,
  style,
  bg = colors.bg,
}: {
  children: React.ReactNode;
  style?: ViewStyle;
  bg?: string;
}) {
  return <View style={[styles.screen, { backgroundColor: bg }, style]}>{children}</View>;
}

export function TopBar({
  onBack,
  onClose,
  showLogo,
  title,
  right,
  tint = colors.ink,
}: {
  onBack?: () => void;
  onClose?: () => void;
  showLogo?: boolean;
  title?: string;
  right?: React.ReactNode;
  tint?: string;
}) {
  return (
    <View style={[styles.topbar, { paddingTop: insetTop }]}>
      <View style={styles.side}>
        {onBack ? (
          <Pressable onPress={onBack} hitSlop={12} style={styles.iconBtn}>
            <Ionicons name="chevron-back" size={26} color={tint} />
          </Pressable>
        ) : null}
      </View>
      <View style={styles.center}>
        {showLogo ? <LogoRow size={22} /> : null}
        {title ? <Text style={[styles.title, { color: tint }]}>{title}</Text> : null}
      </View>
      <View style={[styles.side, styles.rightSide]}>
        {right}
        {onClose ? (
          <Pressable onPress={onClose} hitSlop={12} style={styles.iconBtn}>
            <Ionicons name="close" size={26} color={tint} />
          </Pressable>
        ) : null}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  fill: { flex: 1, backgroundColor: colors.bg },
  page: {
    flex: 1,
    backgroundColor: '#E7ECE7',
    alignItems: 'center',
    justifyContent: 'center',
  },
  phone: {
    width: 414,
    borderRadius: 44,
    overflow: 'hidden',
    backgroundColor: colors.bg,
    shadowColor: '#0A2616',
    shadowOpacity: 0.25,
    shadowRadius: 50,
    shadowOffset: { width: 0, height: 24 },
  },
  screen: { flex: 1 },
  topbar: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 14,
    paddingBottom: 8,
    minHeight: 52,
  },
  side: { width: 72, justifyContent: 'center' },
  rightSide: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-end',
    gap: 10,
  },
  center: { flex: 1, alignItems: 'center' },
  iconBtn: { padding: 2 },
  title: {
    fontFamily: font.heavy,
    fontSize: 18,
    letterSpacing: -0.3,
  },
});
