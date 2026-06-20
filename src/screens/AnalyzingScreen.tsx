import React, { useEffect, useRef, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ActivityIndicator,
  Animated,
  Easing,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Screen, insetTop } from '../components/Screen';
import { Avatar } from '../components/Avatar';
import { ProgressBar } from '../components/ProgressBar';
import { LogoRow } from '../components/Logo';
import { colors, font, radii } from '../theme';
import { analyzeSteps, contacts } from '../data';
import { useNav } from '../navigation';

const STEP_ICONS: (keyof typeof Ionicons.glyphMap)[] = [
  'shield-checkmark-outline',
  'eye-off-outline',
  'flag-outline',
  'pulse-outline',
  'lock-closed-outline',
];

export function AnalyzingScreen() {
  const { replace, current } = useNav();
  const contact = current.params.contact ?? contacts[0];
  const [pct, setPct] = useState(0);

  const pulse = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(pulse, { toValue: 1.06, duration: 900, easing: Easing.inOut(Easing.ease), useNativeDriver: true }),
        Animated.timing(pulse, { toValue: 1, duration: 900, easing: Easing.inOut(Easing.ease), useNativeDriver: true }),
      ])
    ).start();
  }, [pulse]);

  useEffect(() => {
    let p = 0;
    const id = setInterval(() => {
      p += Math.random() * 2.4 + 1.2;
      if (p >= 100) {
        p = 100;
        clearInterval(id);
        setTimeout(() => replace('results', { contact }), 750);
      }
      setPct(Math.round(p));
    }, 95);
    return () => clearInterval(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const segment = 100 / analyzeSteps.length;
  const activeStep = pct >= 100 ? analyzeSteps.length : Math.floor(pct / segment);

  return (
    <Screen>
      <View style={{ paddingTop: insetTop + 6, alignItems: 'center' }}>
        <LogoRow size={20} />
      </View>

      <View style={styles.body}>
        <Animated.View style={{ transform: [{ scale: pulse }], marginBottom: 18 }}>
          <Avatar
            initials={contact.initials}
            c1={contact.avatar}
            c2={contact.avatar2}
            size={92}
            ring="#EAF0EA"
          />
        </Animated.View>
        <Text style={styles.title}>Analyzing your{'\n'}conversation…</Text>
        <Text style={styles.names}>You & {contact.name}</Text>

        <View style={styles.barWrap}>
          <View style={styles.barLabels}>
            <Text style={styles.barCaption}>Spilling the tea…</Text>
            <Text style={styles.pct}>{pct}%</Text>
          </View>
          <ProgressBar progress={pct / 100} animated={false} height={12} />
        </View>

        <View style={styles.steps}>
          {analyzeSteps.map((s, i) => {
            const done = i < activeStep;
            const active = i === activeStep;
            return (
              <View
                key={i}
                style={[
                  styles.step,
                  done && styles.stepDone,
                  active && styles.stepActive,
                  !done && !active && styles.stepPending,
                ]}
              >
                <View
                  style={[
                    styles.stepIcon,
                    { backgroundColor: done ? '#D6F5E0' : active ? '#E4F8EA' : '#F1F3F0' },
                  ]}
                >
                  <Ionicons
                    name={STEP_ICONS[i]}
                    size={18}
                    color={done || active ? colors.greenDeep : colors.mutedSoft}
                  />
                </View>
                <Text
                  style={[
                    styles.stepText,
                    { color: done || active ? colors.ink : colors.mutedSoft },
                  ]}
                >
                  {s}
                </Text>
                {done ? (
                  <View style={styles.check}>
                    <Ionicons name="checkmark" size={15} color="#FFFFFF" />
                  </View>
                ) : active ? (
                  <ActivityIndicator size="small" color={colors.green} />
                ) : (
                  <View style={styles.emptyDot} />
                )}
              </View>
            );
          })}
        </View>
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  body: { flex: 1, paddingHorizontal: 24, paddingTop: 18 },
  title: {
    fontFamily: font.display,
    fontSize: 25,
    lineHeight: 30,
    color: colors.ink,
    textAlign: 'center',
    letterSpacing: -0.6,
  },
  names: {
    fontFamily: font.bodySemi,
    fontSize: 14.5,
    color: colors.muted,
    marginTop: 6,
    marginBottom: 22,
  },
  barWrap: { width: '100%', marginBottom: 22 },
  barLabels: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 9,
  },
  barCaption: { fontFamily: font.bodyMed, fontSize: 13, color: colors.muted },
  pct: { fontFamily: font.heavy, fontSize: 14, color: colors.ink },
  steps: { width: '100%', gap: 10 },
  step: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 13,
    borderRadius: radii.md,
    paddingVertical: 13,
    paddingHorizontal: 14,
    borderWidth: 1.5,
  },
  stepDone: { backgroundColor: '#F1FBF4', borderColor: '#DCF2E3' },
  stepActive: { backgroundColor: '#FFFFFF', borderColor: colors.green },
  stepPending: { backgroundColor: '#FAFBFA', borderColor: '#F0F2EF' },
  stepIcon: {
    width: 34,
    height: 34,
    borderRadius: 11,
    alignItems: 'center',
    justifyContent: 'center',
  },
  stepText: { flex: 1, fontFamily: font.bodySemi, fontSize: 14.5 },
  check: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: colors.green,
    alignItems: 'center',
    justifyContent: 'center',
  },
  emptyDot: {
    width: 22,
    height: 22,
    borderRadius: 11,
    borderWidth: 2,
    borderColor: '#E2E6E0',
  },
});
