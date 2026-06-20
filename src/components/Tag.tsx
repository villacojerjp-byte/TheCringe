import React from 'react';
import { Text, StyleSheet, View } from 'react-native';
import { font, radii, relationshipTags } from '../theme';

export function Tag({ relationship }: { relationship: string }) {
  const t = relationshipTags[relationship] ?? {
    label: relationship,
    bg: '#EEE',
    fg: '#555',
  };
  return (
    <View style={[styles.tag, { backgroundColor: t.bg }]}>
      <Text style={[styles.label, { color: t.fg }]}>{t.label}</Text>
    </View>
  );
}

export function Pill({
  text,
  bg,
  fg,
}: {
  text: string;
  bg: string;
  fg: string;
}) {
  return (
    <View style={[styles.tag, { backgroundColor: bg }]}>
      <Text style={[styles.label, { color: fg }]}>{text}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  tag: {
    alignSelf: 'flex-start',
    paddingHorizontal: 9,
    paddingVertical: 3,
    borderRadius: radii.pill,
  },
  label: {
    fontFamily: font.bodySemi,
    fontSize: 11,
    letterSpacing: 0.1,
  },
});
