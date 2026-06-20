import React from 'react';
import { View, Text, StyleSheet, ViewStyle } from 'react-native';
import { font, radii } from '../theme';

// Two-sided stat card: "You 587  ·  Gigi 640"
export function DuoStat({
  color,
  title,
  leftLabel,
  leftValue,
  rightLabel,
  rightValue,
  textColor,
  leftAccent,
  rightAccent,
  style,
}: {
  color: string;
  title: string;
  leftLabel: string;
  leftValue: string;
  rightLabel: string;
  rightValue: string;
  textColor: string;
  leftAccent: string;
  rightAccent: string;
  style?: ViewStyle;
}) {
  return (
    <View style={[styles.card, { backgroundColor: color }, style]}>
      <Text style={[styles.title, { color: textColor }]}>{title}</Text>
      <View style={styles.row}>
        <View>
          <Text style={[styles.smallLabel, { color: leftAccent }]}>
            {leftLabel}
          </Text>
          <Text style={[styles.big, { color: textColor }]}>{leftValue}</Text>
        </View>
        <View style={{ alignItems: 'flex-end' }}>
          <Text style={[styles.smallLabel, { color: rightAccent }]}>
            {rightLabel}
          </Text>
          <Text style={[styles.big, { color: textColor }]}>{rightValue}</Text>
        </View>
      </View>
    </View>
  );
}

// Single big-value card: "blocked you 4 times" / "First message May 2"
export function SingleStat({
  color,
  title,
  value,
  suffix,
  textColor,
  accent,
  style,
}: {
  color: string;
  title: string;
  value: string;
  suffix?: string;
  textColor: string;
  accent?: string;
  style?: ViewStyle;
}) {
  return (
    <View style={[styles.card, { backgroundColor: color }, style]}>
      <Text style={[styles.title, { color: accent ?? textColor }]}>
        {title}
      </Text>
      <View style={styles.inline}>
        <Text style={[styles.big, { color: textColor }]}>{value}</Text>
        {suffix ? (
          <Text style={[styles.suffix, { color: textColor }]}>{suffix}</Text>
        ) : null}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: radii.lg,
    paddingHorizontal: 18,
    paddingVertical: 16,
  },
  title: {
    fontFamily: font.bodySemi,
    fontSize: 14.5,
    marginBottom: 8,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
  },
  smallLabel: {
    fontFamily: font.bodySemi,
    fontSize: 12.5,
    marginBottom: 2,
  },
  big: {
    fontFamily: font.display,
    fontSize: 34,
    letterSpacing: -1,
  },
  inline: {
    flexDirection: 'row',
    alignItems: 'baseline',
    gap: 8,
  },
  suffix: {
    fontFamily: font.semi,
    fontSize: 18,
  },
});
