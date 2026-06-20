import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Screen, TopBar, insetBottom } from '../components/Screen';
import { Gauge } from '../components/Gauge';
import { Button } from '../components/Button';
import { colors, font, radii, shadow } from '../theme';
import { contacts, MissedSignal } from '../data';
import { useNav } from '../navigation';

export function ReportScreen() {
  const { pop, popToTop, push, current } = useNav();
  const contact = current.params.contact ?? contacts[0];
  const s = contact.stats;
  const them = 100 - s.whoTextsFirstYou;

  const toneColor = (t: MissedSignal['tone']) =>
    t === 'red' ? colors.red : t === 'amber' ? colors.amber : colors.green;

  return (
    <Screen bg="#F2F5F1">
      <TopBar onBack={pop} onClose={popToTop} title="The breakdown" />
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingHorizontal: 16, paddingBottom: insetBottom + 96 }}
      >
        {/* Summary chips */}
        <View style={styles.summary}>
          <View style={styles.summaryAvatar}>
            <Text style={styles.summaryInitial}>{contact.initials}</Text>
          </View>
          <View style={[styles.chip, { backgroundColor: colors.red }]}>
            <Text style={styles.chipLabel}>RED FLAGS</Text>
            <View style={styles.chipValueRow}>
              <Text style={styles.chipValue}>{s.redFlags}</Text>
              <View style={styles.chipBadge}>
                <Text style={styles.chipBadgeText}>+{s.hiddenRedFlags}</Text>
              </View>
            </View>
          </View>
          <View style={[styles.chip, { backgroundColor: colors.teal }]}>
            <Text style={styles.chipLabel}>REPLIES</Text>
            <View style={styles.chipValueRow}>
              <Text style={styles.chipValue}>{s.theirResponse}</Text>
              <View style={styles.chipBadge}>
                <Text style={styles.chipBadgeText}>slow</Text>
              </View>
            </View>
          </View>
        </View>

        {/* Who texts first */}
        <View style={[styles.card, { backgroundColor: colors.mint }]}>
          <Text style={[styles.cardLabel, { color: colors.tealDeep }]}>WHO TEXTS FIRST</Text>
          <View style={styles.barsRow}>
            <BarCol name="YOU" pct={s.whoTextsFirstYou} color="#86D9B5" textColor={colors.tealDeep} align="flex-start" />
            <BarCol name={contact.name.toUpperCase()} pct={them} color="#3CAE92" textColor="#FFFFFF" align="flex-end" />
          </View>
        </View>

        {/* What have you missed */}
        <View style={[styles.card, { backgroundColor: colors.surface, ...shadow.soft }]}>
          <View style={styles.missedHead}>
            <Text style={[styles.cardLabel, { color: colors.amber, marginBottom: 0 }]}>WHAT HAVE YOU MISSED</Text>
            <View style={styles.keepEye}>
              <Text style={styles.keepEyeText}>KEEP AN EYE</Text>
            </View>
          </View>
          <View style={styles.missedBody}>
            <Gauge value={s.overallScore} color={colors.amber} />
            <View style={{ flex: 1, marginLeft: 16 }}>
              <Text style={styles.missedSummary}>{s.summary}</Text>
              <View style={{ marginTop: 12, gap: 11 }}>
                {s.missed.map((m) => (
                  <HBar key={m.label} label={m.label} value={m.value} color={toneColor(m.tone)} />
                ))}
              </View>
            </View>
          </View>
        </View>
      </ScrollView>

      <View style={[styles.footer, { paddingBottom: insetBottom + 8 }]}>
        <Button label="See when they lost interest" icon="time" onPress={() => push('timeline', { contact })} />
      </View>
    </Screen>
  );
}

function BarCol({
  name,
  pct,
  color,
  textColor,
  align,
}: {
  name: string;
  pct: number;
  color: string;
  textColor: string;
  align: 'flex-start' | 'flex-end';
}) {
  const h = 70 + (pct / 100) * 70;
  return (
    <View style={[styles.barCol, { alignItems: align }]}>
      <Text style={[styles.barName, { color: '#0B6C61', alignSelf: align }]} numberOfLines={1}>
        {name}
      </Text>
      <View style={[styles.bar, { height: h, backgroundColor: color, alignItems: align }]}>
        <Text style={[styles.barPct, { color: textColor }]}>{pct}%</Text>
      </View>
    </View>
  );
}

function HBar({ label, value, color }: { label: string; value: number; color: string }) {
  return (
    <View>
      <View style={styles.hbarTop}>
        <Text style={styles.hbarLabel}>{label.toUpperCase()}</Text>
        <Text style={styles.hbarVal}>{value}%</Text>
      </View>
      <View style={styles.hbarTrack}>
        <View style={[styles.hbarFill, { width: `${value}%`, backgroundColor: color }]} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  summary: {
    flexDirection: 'row',
    alignItems: 'stretch',
    gap: 10,
    backgroundColor: colors.surface,
    borderRadius: radii.lg,
    padding: 12,
    ...shadow.soft,
  },
  summaryAvatar: {
    width: 52,
    height: 52,
    borderRadius: radii.pill,
    backgroundColor: colors.green,
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'center',
  },
  summaryInitial: { fontFamily: font.heavy, fontSize: 22, color: '#fff' },
  chip: {
    flex: 1,
    borderRadius: radii.md,
    paddingVertical: 12,
    paddingHorizontal: 13,
    justifyContent: 'center',
  },
  chipLabel: { fontFamily: font.bodyBold, fontSize: 10.5, letterSpacing: 0.6, color: 'rgba(255,255,255,0.85)' },
  chipValueRow: { flexDirection: 'row', alignItems: 'center', gap: 6, marginTop: 3 },
  chipValue: { fontFamily: font.display, fontSize: 26, color: '#fff', letterSpacing: -1 },
  chipBadge: {
    backgroundColor: 'rgba(255,255,255,0.28)',
    borderRadius: radii.pill,
    paddingHorizontal: 7,
    paddingVertical: 2,
  },
  chipBadgeText: { fontFamily: font.bodyBold, fontSize: 10, color: '#fff' },
  card: {
    borderRadius: radii.lg,
    padding: 16,
    marginTop: 12,
  },
  cardLabel: {
    fontFamily: font.bodyBold,
    fontSize: 11,
    letterSpacing: 0.8,
    marginBottom: 14,
  },
  barsRow: { flexDirection: 'row', gap: 12, alignItems: 'flex-end' },
  barCol: { flex: 1 },
  barName: { fontFamily: font.bodyBold, fontSize: 11, letterSpacing: 0.5, marginBottom: 7 },
  bar: {
    width: '100%',
    borderRadius: 14,
    justifyContent: 'flex-end',
    padding: 12,
  },
  barPct: { fontFamily: font.display, fontSize: 24, letterSpacing: -1 },
  missedHead: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 },
  keepEye: { backgroundColor: '#FCEFC9', borderRadius: radii.pill, paddingHorizontal: 9, paddingVertical: 4 },
  keepEyeText: { fontFamily: font.bodyBold, fontSize: 9.5, letterSpacing: 0.5, color: '#8A6A12' },
  missedBody: { flexDirection: 'row', alignItems: 'center' },
  missedSummary: { fontFamily: font.bodySemi, fontSize: 14, lineHeight: 19, color: colors.ink },
  hbarTop: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 4 },
  hbarLabel: { fontFamily: font.bodyBold, fontSize: 10, letterSpacing: 0.4, color: colors.muted },
  hbarVal: { fontFamily: font.bodyBold, fontSize: 10.5, color: colors.ink },
  hbarTrack: { height: 7, borderRadius: radii.pill, backgroundColor: '#EFEFEA', overflow: 'hidden' },
  hbarFill: { height: '100%', borderRadius: radii.pill },
  footer: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    paddingHorizontal: 16,
    paddingTop: 12,
    backgroundColor: 'rgba(242,245,241,0.94)',
    borderTopWidth: 1,
    borderTopColor: '#E4E8E2',
  },
});
