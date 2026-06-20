import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Screen, TopBar, insetBottom } from '../components/Screen';
import { ProgressBar } from '../components/ProgressBar';
import { Button } from '../components/Button';
import { colors, font, radii, shadow } from '../theme';
import { contacts } from '../data';
import { useNav } from '../navigation';

export function TimelineScreen() {
  const { pop, popToTop, current } = useNav();
  const contact = current.params.contact ?? contacts[0];
  const s = contact.stats;
  const mult = (s.theirResponseMin / Math.max(1, s.yourResponseMin)).toFixed(1);

  const trendColor =
    s.interestTrend === 'DROPPED' ? colors.red : s.interestTrend === 'RISING' ? colors.green : colors.amber;

  return (
    <Screen bg={colors.bg}>
      <TopBar onBack={pop} onClose={popToTop} title="Timeline" />
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingHorizontal: 20, paddingBottom: insetBottom + 96 }}
      >
        {/* Their interest */}
        <View style={styles.interestHead}>
          <Text style={styles.interestLabel}>THEIR INTEREST IN YOU</Text>
          <View style={[styles.trendPill, { backgroundColor: trendColor + '22' }]}>
            <Text style={[styles.trendText, { color: trendColor }]}>{s.interestTrend}</Text>
          </View>
        </View>
        <View style={styles.scoreRow}>
          <Text style={[styles.bigScore, { color: trendColor }]}>{s.interestScore}</Text>
          <Text style={styles.scoreMax}>/100</Text>
        </View>
        <View style={{ marginTop: 6 }}>
          <ProgressBar
            progress={s.interestScore / 100}
            height={12}
            colorsArr={['#FF6A6F', '#FB2C36']}
            track="#F0E7E7"
          />
        </View>
        <Text style={styles.interestNote}>{s.interestNote}</Text>

        {/* Response time */}
        <View style={[styles.card, { ...shadow.soft }]}>
          <View style={styles.cardHead}>
            <Text style={[styles.cardLabel, { color: colors.amber }]}>RESPONSE TIME</Text>
            <View style={styles.slowerPill}>
              <Text style={styles.slowerText}>SLOWER</Text>
            </View>
          </View>
          <View style={styles.multRow}>
            <Text style={styles.mult}>{mult}x</Text>
            <Text style={styles.multSub}>slower{'\n'}than you</Text>
            <View style={styles.miniBoxes}>
              <View style={[styles.miniBox, { borderColor: '#D7EFDD' }]}>
                <Text style={[styles.miniLabel, { color: colors.green }]}>YOU</Text>
                <Text style={styles.miniVal}>{s.yourResponse}</Text>
              </View>
              <View style={[styles.miniBox, { borderColor: '#F2E0E1' }]}>
                <Text style={[styles.miniLabel, { color: colors.red }]}>THEM</Text>
                <Text style={styles.miniVal}>{s.theirResponse}</Text>
              </View>
            </View>
          </View>
        </View>

        {/* Being ghosted */}
        <View style={[styles.ghostCard]}>
          <View style={styles.ghostNum}>
            <Text style={styles.ghostNumText}>{s.ghostedCount}</Text>
          </View>
          <View style={{ flex: 1 }}>
            <View style={styles.ghostTitleRow}>
              <Text style={styles.ghostTitle}>{s.ghostedCount} times being ghosted</Text>
              <Ionicons name="planet-outline" size={16} color="#fff" />
            </View>
            <Text style={styles.ghostNote}>{s.ghostNote}</Text>
          </View>
        </View>

        {/* Your position */}
        <View style={[styles.card, { backgroundColor: colors.purple }]}>
          <Text style={[styles.cardLabel, { color: colors.purpleDeep }]}>YOUR POSITION</Text>
          <View style={styles.posRow}>
            <View style={{ flex: 1 }}>
              <Text style={styles.posBig}>Backup plan</Text>
              <Text style={styles.posSub}>
                They reply faster to 3 other people in their chats.
              </Text>
            </View>
            <View style={styles.posBadge}>
              <Text style={styles.posBadgeRank}>#4</Text>
              <Text style={styles.posBadgeLabel}>priority</Text>
            </View>
          </View>
        </View>
      </ScrollView>

      <View style={[styles.footer, { paddingBottom: insetBottom + 8 }]}>
        <Button label="Back to your wrapped" icon="albums" variant="dark" onPress={pop} />
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  interestHead: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 8,
  },
  interestLabel: { fontFamily: font.bodyBold, fontSize: 12, letterSpacing: 0.6, color: colors.red },
  trendPill: { borderRadius: radii.pill, paddingHorizontal: 11, paddingVertical: 5 },
  trendText: { fontFamily: font.bodyBold, fontSize: 11, letterSpacing: 0.5 },
  scoreRow: { flexDirection: 'row', alignItems: 'flex-end', marginTop: 8 },
  bigScore: { fontFamily: font.display, fontSize: 72, letterSpacing: -3, lineHeight: 74 },
  scoreMax: { fontFamily: font.heavy, fontSize: 22, color: colors.muted, marginBottom: 12, marginLeft: 4 },
  interestNote: { fontFamily: font.bodyMed, fontSize: 14, color: colors.inkSoft, marginTop: 12 },
  card: { borderRadius: radii.lg, padding: 16, marginTop: 18, backgroundColor: colors.surface },
  cardHead: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 },
  cardLabel: { fontFamily: font.bodyBold, fontSize: 11, letterSpacing: 0.7 },
  slowerPill: { backgroundColor: '#FCEFC9', borderRadius: radii.pill, paddingHorizontal: 9, paddingVertical: 4 },
  slowerText: { fontFamily: font.bodyBold, fontSize: 9.5, letterSpacing: 0.5, color: '#8A6A12' },
  multRow: { flexDirection: 'row', alignItems: 'center' },
  mult: { fontFamily: font.display, fontSize: 40, color: colors.amber, letterSpacing: -2 },
  multSub: { fontFamily: font.bodyMed, fontSize: 12, color: colors.muted, marginLeft: 8, lineHeight: 15 },
  miniBoxes: { flexDirection: 'row', gap: 8, marginLeft: 'auto' },
  miniBox: {
    borderWidth: 1.5,
    borderRadius: 12,
    paddingHorizontal: 11,
    paddingVertical: 7,
    alignItems: 'center',
    minWidth: 58,
  },
  miniLabel: { fontFamily: font.bodyBold, fontSize: 9.5, letterSpacing: 0.4 },
  miniVal: { fontFamily: font.heavy, fontSize: 14, color: colors.ink, marginTop: 2 },
  ghostCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    backgroundColor: '#FB4A57',
    borderRadius: radii.lg,
    padding: 16,
    marginTop: 18,
  },
  ghostNum: {
    width: 48,
    height: 48,
    borderRadius: 14,
    backgroundColor: 'rgba(255,255,255,0.25)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  ghostNumText: { fontFamily: font.display, fontSize: 24, color: '#fff' },
  ghostTitleRow: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  ghostTitle: { fontFamily: font.heavy, fontSize: 15.5, color: '#fff' },
  ghostNote: { fontFamily: font.bodyMed, fontSize: 12.5, color: 'rgba(255,255,255,0.92)', marginTop: 3, lineHeight: 17 },
  posRow: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  posBig: { fontFamily: font.display, fontSize: 22, color: colors.purpleDeep, letterSpacing: -0.6 },
  posSub: { fontFamily: font.bodyMed, fontSize: 12.5, color: '#6E51CC', marginTop: 4, lineHeight: 17 },
  posBadge: {
    width: 62,
    height: 62,
    borderRadius: radii.pill,
    backgroundColor: 'rgba(255,255,255,0.6)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  posBadgeRank: { fontFamily: font.display, fontSize: 22, color: colors.purpleDeep },
  posBadgeLabel: { fontFamily: font.bodySemi, fontSize: 9, color: '#6E51CC' },
  footer: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    paddingHorizontal: 20,
    paddingTop: 12,
    backgroundColor: 'rgba(255,255,255,0.94)',
    borderTopWidth: 1,
    borderTopColor: colors.line,
  },
});
