import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, Pressable } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { Screen, TopBar, insetBottom } from '../components/Screen';
import { Button } from '../components/Button';
import { colors, font, radii, shadow } from '../theme';
import { contacts } from '../data';
import { useNav } from '../navigation';

const BENEFITS = [
  'Every red flag — including the hidden ones',
  'Their real interest score & when it dropped',
  'Ghosting timeline + who texts first',
  'Reliability, honesty & affection breakdown',
];

const PLANS = [
  { id: 'week', title: 'Weekly', price: '$4.99', per: '/week', note: '' },
  { id: 'year', title: 'Annual', price: '$29.99', per: '/year', note: 'BEST VALUE · 88% OFF' },
];

export function PaywallScreen() {
  const { pop, unlock, current } = useNav();
  const contact = current.params.contact ?? contacts[0];
  const [plan, setPlan] = useState('year');

  const purchase = () => {
    unlock();
    pop();
  };

  return (
    <Screen bg={colors.bg}>
      <TopBar onClose={pop} />
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingHorizontal: 22, paddingBottom: insetBottom + 150 }}
      >
        <LinearGradient
          colors={['#27E06E', '#12B354']}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.hero}
        >
          <View style={styles.heroIcon}>
            <Ionicons name="lock-open" size={28} color={colors.green} />
          </View>
          <Text style={styles.heroTitle}>Unlock the full read on {contact.name}</Text>
          <Text style={styles.heroSub}>You're one tap from the whole truth.</Text>
        </LinearGradient>

        <View style={styles.benefits}>
          {BENEFITS.map((b) => (
            <View key={b} style={styles.benefitRow}>
              <View style={styles.benefitCheck}>
                <Ionicons name="checkmark" size={15} color="#fff" />
              </View>
              <Text style={styles.benefitText}>{b}</Text>
            </View>
          ))}
        </View>

        <View style={styles.plans}>
          {PLANS.map((p) => {
            const active = plan === p.id;
            return (
              <Pressable
                key={p.id}
                onPress={() => setPlan(p.id)}
                style={[styles.plan, active ? styles.planActive : styles.planIdle]}
              >
                <View style={styles.planLeft}>
                  <View style={[styles.radio, active && styles.radioActive]}>
                    {active ? <View style={styles.radioDot} /> : null}
                  </View>
                  <View>
                    <Text style={styles.planTitle}>{p.title}</Text>
                    {p.note ? <Text style={styles.planNote}>{p.note}</Text> : null}
                  </View>
                </View>
                <View style={{ alignItems: 'flex-end' }}>
                  <Text style={styles.planPrice}>{p.price}</Text>
                  <Text style={styles.planPer}>{p.per}</Text>
                </View>
              </Pressable>
            );
          })}
        </View>
      </ScrollView>

      <View style={[styles.footer, { paddingBottom: insetBottom + 8 }]}>
        <Button label="Unlock everything" icon="sparkles" onPress={purchase} />
        <View style={styles.fine}>
          <Text style={styles.fineText} onPress={purchase}>Restore</Text>
          <Text style={styles.fineDot}>·</Text>
          <Text style={styles.fineText}>Cancel anytime</Text>
          <Text style={styles.fineDot}>·</Text>
          <Text style={styles.fineText}>Terms</Text>
        </View>
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  hero: {
    borderRadius: radii.xl,
    padding: 24,
    alignItems: 'center',
    marginTop: 4,
    ...shadow.card,
  },
  heroIcon: {
    width: 60,
    height: 60,
    borderRadius: 20,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 14,
  },
  heroTitle: {
    fontFamily: font.display,
    fontSize: 24,
    color: '#fff',
    textAlign: 'center',
    letterSpacing: -0.6,
    lineHeight: 29,
  },
  heroSub: { fontFamily: font.bodyMed, fontSize: 14, color: 'rgba(255,255,255,0.92)', marginTop: 6 },
  benefits: { marginTop: 22, gap: 14 },
  benefitRow: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  benefitCheck: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: colors.green,
    alignItems: 'center',
    justifyContent: 'center',
  },
  benefitText: { flex: 1, fontFamily: font.bodySemi, fontSize: 14.5, color: colors.inkSoft, lineHeight: 19 },
  plans: { marginTop: 26, gap: 12 },
  plan: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderRadius: radii.lg,
    padding: 16,
    borderWidth: 2,
  },
  planActive: { borderColor: colors.green, backgroundColor: '#F3FBF5' },
  planIdle: { borderColor: colors.line, backgroundColor: colors.surface },
  planLeft: { flexDirection: 'row', alignItems: 'center', gap: 13 },
  radio: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: '#D2D7CF',
    alignItems: 'center',
    justifyContent: 'center',
  },
  radioActive: { borderColor: colors.green },
  radioDot: { width: 12, height: 12, borderRadius: 6, backgroundColor: colors.green },
  planTitle: { fontFamily: font.heavy, fontSize: 16.5, color: colors.ink },
  planNote: { fontFamily: font.bodyBold, fontSize: 10, letterSpacing: 0.4, color: colors.greenDeep, marginTop: 2 },
  planPrice: { fontFamily: font.display, fontSize: 19, color: colors.ink, letterSpacing: -0.5 },
  planPer: { fontFamily: font.bodyMed, fontSize: 12, color: colors.muted },
  footer: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    paddingHorizontal: 22,
    paddingTop: 12,
    backgroundColor: 'rgba(255,255,255,0.96)',
    borderTopWidth: 1,
    borderTopColor: colors.line,
    ...shadow.lift,
  },
  fine: { flexDirection: 'row', justifyContent: 'center', alignItems: 'center', gap: 8, marginTop: 12 },
  fineText: { fontFamily: font.bodyMed, fontSize: 12.5, color: colors.muted },
  fineDot: { color: colors.mutedSoft },
});
