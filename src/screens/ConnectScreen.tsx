import React from 'react';
import { View, Text, StyleSheet, ScrollView, Pressable } from 'react-native';
import { FontAwesome, Ionicons } from '@expo/vector-icons';
import { Screen, TopBar, insetBottom } from '../components/Screen';
import { colors, font, radii, shadow } from '../theme';
import { platforms, Platform as Plat } from '../data';
import { useNav } from '../navigation';

export function ConnectScreen() {
  const { pop, push } = useNav();

  return (
    <Screen>
      <TopBar onBack={pop} title="Connect a chat" />
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingHorizontal: 22, paddingBottom: insetBottom + 24 }}
      >
        <Text style={styles.h1}>
          Add the chats{'\n'}you want to <Text style={{ color: colors.greenBright }}>scan</Text>
        </Text>
        <Text style={styles.sub}>
          Pick where the conversation lives. We'll walk you through the export.
        </Text>

        {platforms.map((p, i) => (
          <PlatformTile
            key={p.id}
            platform={p}
            recommended={i === 0}
            onPress={() => push('exportGuide', { platform: p })}
          />
        ))}

        <View style={styles.privacy}>
          <Ionicons name="shield-checkmark" size={18} color={colors.green} />
          <Text style={styles.privacyText}>
            Chats are processed on-device and never stored. We can't read them.
          </Text>
        </View>
      </ScrollView>
    </Screen>
  );
}

function PlatformTile({
  platform,
  recommended,
  onPress,
}: {
  platform: Plat;
  recommended?: boolean;
  onPress: () => void;
}) {
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [styles.tile, pressed && { transform: [{ scale: 0.99 }], opacity: 0.96 }]}
    >
      <View style={[styles.tileIcon, { backgroundColor: platform.color }]}>
        <FontAwesome name={platform.icon as any} size={24} color="#FFFFFF" />
      </View>
      <View style={{ flex: 1 }}>
        <View style={styles.tileTitleRow}>
          <Text style={styles.tileName}>{platform.name}</Text>
          {recommended ? (
            <View style={styles.recBadge}>
              <Text style={styles.recText}>RECOMMENDED</Text>
            </View>
          ) : null}
        </View>
        <Text style={styles.tileTag}>{platform.tagline}</Text>
      </View>
      <Ionicons name="chevron-forward" size={20} color={colors.mutedSoft} />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  h1: {
    fontFamily: font.display,
    fontSize: 30,
    lineHeight: 35,
    color: colors.ink,
    letterSpacing: -1,
    marginTop: 6,
  },
  sub: {
    fontFamily: font.body,
    fontSize: 14.5,
    lineHeight: 21,
    color: colors.muted,
    marginTop: 10,
    marginBottom: 22,
  },
  tile: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    backgroundColor: colors.surface,
    borderRadius: radii.lg,
    padding: 14,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: colors.line,
    ...shadow.soft,
  },
  tileIcon: {
    width: 50,
    height: 50,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  tileTitleRow: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  tileName: {
    fontFamily: font.heavy,
    fontSize: 17,
    color: colors.ink,
    letterSpacing: -0.3,
  },
  recBadge: {
    backgroundColor: '#E4F8EA',
    borderRadius: radii.pill,
    paddingHorizontal: 8,
    paddingVertical: 2,
  },
  recText: {
    fontFamily: font.bodyBold,
    fontSize: 9,
    letterSpacing: 0.5,
    color: colors.greenDeep,
  },
  tileTag: {
    fontFamily: font.bodyMed,
    fontSize: 12.5,
    color: colors.muted,
    marginTop: 3,
  },
  privacy: {
    flexDirection: 'row',
    gap: 10,
    alignItems: 'flex-start',
    backgroundColor: '#F3FAF5',
    borderRadius: radii.md,
    padding: 14,
    marginTop: 12,
  },
  privacyText: {
    flex: 1,
    fontFamily: font.bodyMed,
    fontSize: 12.5,
    lineHeight: 18,
    color: colors.greenInk,
  },
});
