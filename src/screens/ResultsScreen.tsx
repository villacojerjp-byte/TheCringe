import React from 'react';
import { View, Text, StyleSheet, ScrollView, Pressable } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Screen, TopBar, insetBottom } from '../components/Screen';
import { Avatar } from '../components/Avatar';
import { DuoStat, SingleStat } from '../components/StatCard';
import { Button } from '../components/Button';
import { colors, font, radii, shadow } from '../theme';
import { contacts } from '../data';
import { useNav } from '../navigation';

export function ResultsScreen() {
  const { pop, popToTop, push, current, unlocked } = useNav();
  const contact = current.params.contact ?? contacts[0];
  const s = contact.stats;

  return (
    <Screen>
      <TopBar
        onBack={pop}
        onClose={popToTop}
        showLogo
        right={
          <Pressable hitSlop={10} style={{ padding: 2 }}>
            <Ionicons name="share-outline" size={22} color={colors.ink} />
          </Pressable>
        }
      />
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingHorizontal: 18, paddingBottom: insetBottom + 96 }}
      >
        <View style={styles.namesRow}>
          <View style={styles.avatars}>
            <Avatar initials="Y" c1="#B9C2CC" c2="#6B7682" size={42} ring="#fff" />
            <Avatar
              initials={contact.initials}
              c1={contact.avatar}
              c2={contact.avatar2}
              size={42}
              ring="#fff"
              style={{ marginLeft: -14 }}
            />
          </View>
          <Text style={styles.names}>
            <Text style={{ color: colors.green }}>You</Text>
            <Text style={{ color: colors.ink }}> & </Text>
            <Text style={{ color: '#2C7BE5' }}>{contact.name}</Text>
            {contact.heart ? <Text> {contact.heart}</Text> : null}
          </Text>
        </View>

        <DuoStat
          color={colors.mint}
          title="Messages"
          leftLabel="You"
          leftValue={String(s.yourMessages)}
          rightLabel={contact.name}
          rightValue={String(s.theirMessages)}
          textColor={colors.mintDeep}
          leftAccent={colors.greenDeep}
          rightAccent="#0C7A47"
          style={styles.card}
        />
        <DuoStat
          color={colors.purple}
          title="Average response time"
          leftLabel="You"
          leftValue={s.yourResponse}
          rightLabel={contact.name}
          rightValue={s.theirResponse}
          textColor={colors.purpleDeep}
          leftAccent="#6E51CC"
          rightAccent="#6E51CC"
          style={styles.card}
        />
        <SingleStat
          color={colors.pink}
          title={`${contact.name} blocked you`}
          value={String(s.blockedCount)}
          suffix="times"
          textColor={colors.pinkDeep}
          style={styles.card}
        />
        <SingleStat
          color={colors.yellow}
          title="First message"
          value={s.firstMessage}
          textColor={colors.yellowDeep}
          style={styles.card}
        />

        <Text style={styles.sectionLabel}>THE FULL READ</Text>

        <LockCard
          color="#FFE0E2"
          accent={colors.red}
          icon="flag"
          title="Red flags detected"
          value={`${s.redFlags}`}
          unlocked={unlocked}
          onLocked={() => push('paywall', { contact })}
          onOpen={() => push('report', { contact })}
        />
        <LockCard
          color="#EFE7FE"
          accent={colors.purpleDeep}
          icon="trending-down"
          title="Their interest in you"
          value={`${s.interestScore}/100`}
          unlocked={unlocked}
          onLocked={() => push('paywall', { contact })}
          onOpen={() => push('timeline', { contact })}
        />
        <LockCard
          color="#FCE3A1"
          accent={colors.yellowDeep}
          icon="moon"
          title="Times you got ghosted"
          value={`${s.ghostedCount}`}
          unlocked={unlocked}
          onLocked={() => push('paywall', { contact })}
          onOpen={() => push('timeline', { contact })}
        />
      </ScrollView>

      <View style={[styles.footer, { paddingBottom: insetBottom + 8 }]}>
        {unlocked ? (
          <Button label="See full breakdown" icon="stats-chart" onPress={() => push('report', { contact })} />
        ) : (
          <Button label="Unlock the full report" icon="lock-open" onPress={() => push('paywall', { contact })} />
        )}
      </View>
    </Screen>
  );
}

function LockCard({
  color,
  accent,
  icon,
  title,
  value,
  unlocked,
  onLocked,
  onOpen,
}: {
  color: string;
  accent: string;
  icon: keyof typeof Ionicons.glyphMap;
  title: string;
  value: string;
  unlocked: boolean;
  onLocked: () => void;
  onOpen: () => void;
}) {
  return (
    <Pressable
      onPress={unlocked ? onOpen : onLocked}
      style={({ pressed }) => [
        styles.lockCard,
        { backgroundColor: color },
        pressed && { opacity: 0.94 },
      ]}
    >
      <View style={[styles.lockIcon, { backgroundColor: 'rgba(255,255,255,0.6)' }]}>
        <Ionicons name={icon} size={20} color={accent} />
      </View>
      <View style={{ flex: 1 }}>
        <Text style={[styles.lockTitle, { color: accent }]}>{title}</Text>
        <Text style={[styles.lockValue, { color: accent }]}>
          {unlocked ? value : '•• ••'}
        </Text>
      </View>
      {unlocked ? (
        <Ionicons name="chevron-forward" size={20} color={accent} />
      ) : (
        <View style={[styles.lockPill, { backgroundColor: accent }]}>
          <Ionicons name="lock-closed" size={13} color="#fff" />
          <Text style={styles.lockPillText}>Unlock</Text>
        </View>
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  namesRow: { flexDirection: 'row', alignItems: 'center', gap: 12, marginTop: 2, marginBottom: 16 },
  avatars: { flexDirection: 'row' },
  names: { fontFamily: font.display, fontSize: 21, letterSpacing: -0.6 },
  card: { marginBottom: 11 },
  sectionLabel: {
    fontFamily: font.bodyBold,
    fontSize: 11.5,
    letterSpacing: 1,
    color: colors.mutedSoft,
    marginTop: 22,
    marginBottom: 11,
    marginLeft: 4,
  },
  lockCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 13,
    borderRadius: radii.lg,
    padding: 15,
    marginBottom: 11,
  },
  lockIcon: {
    width: 40,
    height: 40,
    borderRadius: 13,
    alignItems: 'center',
    justifyContent: 'center',
  },
  lockTitle: { fontFamily: font.bodySemi, fontSize: 14 },
  lockValue: { fontFamily: font.display, fontSize: 23, letterSpacing: -0.6, marginTop: 1 },
  lockPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    borderRadius: radii.pill,
    paddingHorizontal: 11,
    paddingVertical: 7,
  },
  lockPillText: { fontFamily: font.bodyBold, fontSize: 12, color: '#fff' },
  footer: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    paddingHorizontal: 18,
    paddingTop: 12,
    backgroundColor: 'rgba(255,255,255,0.92)',
    borderTopWidth: 1,
    borderTopColor: colors.line,
    ...shadow.lift,
  },
});
