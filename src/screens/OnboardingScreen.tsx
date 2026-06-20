import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { MaterialCommunityIcons, Ionicons } from '@expo/vector-icons';
import { Screen, insetTop, insetBottom } from '../components/Screen';
import { LogoRow } from '../components/Logo';
import { Button } from '../components/Button';
import { DuoStat, SingleStat } from '../components/StatCard';
import { colors, font } from '../theme';
import { useNav } from '../navigation';

export function OnboardingScreen() {
  const { reset, push } = useNav();

  return (
    <Screen>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingHorizontal: 24, paddingTop: insetTop + 8 }}
      >
        <View style={styles.logoWrap}>
          <LogoRow size={24} />
        </View>

        <View style={styles.proof}>
          <MaterialCommunityIcons name="leaf" size={22} color={colors.green} style={{ transform: [{ scaleX: -1 }] }} />
          <View style={{ alignItems: 'center' }}>
            <Text style={styles.proofBig}>100 000+</Text>
            <Text style={styles.proofSmall}>conversations analyzed</Text>
          </View>
          <MaterialCommunityIcons name="leaf" size={22} color={colors.green} />
        </View>

        <Text style={styles.h1}>
          Your conversation.{'\n'}
          The whole <Text style={{ color: colors.greenBright }}>truth.</Text>
        </Text>
        <Text style={styles.sub}>
          Drop in a chat and get the brutally honest wrapped — red flags,
          ghosting, who actually cares.
        </Text>

        <View style={styles.teaser}>
          <View style={styles.teaserHead}>
            <LogoRow size={18} />
          </View>
          <View style={styles.namesRow}>
            <Text style={styles.youName}>You</Text>
            <Text style={styles.amp}> & </Text>
            <Text style={styles.themName}>Gigi</Text>
          </View>
          <DuoStat
            color={colors.mint}
            title="Messages"
            leftLabel="you"
            leftValue="587"
            rightLabel="gigi"
            rightValue="640"
            textColor={colors.mintDeep}
            leftAccent={colors.greenDeep}
            rightAccent="#D8588A"
            style={{ marginBottom: 10 }}
          />
          <DuoStat
            color={colors.yellow}
            title="Average response time"
            leftLabel="you"
            leftValue="4h 12m"
            rightLabel="gigi"
            rightValue="8h 45m"
            textColor={colors.yellowDeep}
            leftAccent="#C58A1E"
            rightAccent="#D8588A"
            style={{ marginBottom: 10 }}
          />
          <SingleStat
            color={colors.pink}
            title="Gigi blocked you"
            value="4"
            suffix="times"
            textColor={colors.pinkDeep}
          />
        </View>
      </ScrollView>

      <View style={[styles.footer, { paddingBottom: insetBottom + 8 }]}>
        <Button label="Get started" icon="arrow-forward" onPress={() => reset('home')} />
        <View style={styles.trust}>
          <Ionicons name="lock-closed" size={13} color={colors.muted} />
          <Text style={styles.trustText}>Private · Stays on your phone · No data kept</Text>
        </View>
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  logoWrap: { alignItems: 'center', marginBottom: 18 },
  proof: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 14,
    marginBottom: 18,
  },
  proofBig: {
    fontFamily: font.display,
    fontSize: 22,
    color: colors.ink,
    letterSpacing: -0.5,
  },
  proofSmall: {
    fontFamily: font.bodyMed,
    fontSize: 12.5,
    color: colors.muted,
  },
  h1: {
    fontFamily: font.display,
    fontSize: 33,
    lineHeight: 38,
    color: colors.ink,
    textAlign: 'center',
    letterSpacing: -1,
  },
  sub: {
    fontFamily: font.body,
    fontSize: 14.5,
    lineHeight: 21,
    color: colors.muted,
    textAlign: 'center',
    marginTop: 12,
    paddingHorizontal: 6,
  },
  teaser: {
    backgroundColor: '#FBFCFB',
    borderRadius: 28,
    borderWidth: 1,
    borderColor: colors.line,
    padding: 16,
    marginTop: 22,
    marginBottom: 10,
  },
  teaserHead: { marginBottom: 12 },
  namesRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 14 },
  youName: { fontFamily: font.heavy, fontSize: 18, color: colors.green },
  amp: { fontFamily: font.heavy, fontSize: 18, color: colors.ink },
  themName: { fontFamily: font.heavy, fontSize: 18, color: '#E0608F' },
  footer: {
    paddingHorizontal: 24,
    paddingTop: 8,
    backgroundColor: colors.bg,
  },
  trust: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    marginTop: 14,
  },
  trustText: {
    fontFamily: font.bodyMed,
    fontSize: 12,
    color: colors.muted,
  },
});
