import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { FontAwesome, Ionicons } from '@expo/vector-icons';
import { Screen, TopBar, insetBottom } from '../components/Screen';
import { Button } from '../components/Button';
import { colors, font, radii, shadow } from '../theme';
import { useNav } from '../navigation';

const STEPS: Record<string, string[]> = {
  whatsapp: [
    'Open the chat you want to analyze',
    'Tap the contact’s name at the top',
    'Scroll down and tap "Export Chat"',
    'Choose "Without Media"',
    'Share it to The Cringe',
  ],
  instagram: [
    'Go to Settings → Your activity',
    'Tap "Download your information"',
    'Request your messages as a file',
    'Open the file and share it here',
  ],
  imessage: [
    'Open the conversation in Messages',
    'Use the on-device export shortcut',
    'Save the transcript file',
    'Share it to The Cringe',
  ],
  default: [
    'Open the conversation',
    'Find the "Export chat" option',
    'Export without media',
    'Share the file to The Cringe',
  ],
};

export function ExportGuideScreen() {
  const { pop, push, current } = useNav();
  const platform = current.params.platform;
  const pid = platform?.id ?? 'whatsapp';
  const steps = STEPS[pid] ?? STEPS.default;
  const brand = platform?.color ?? '#25D366';

  return (
    <Screen>
      <TopBar onBack={pop} title="How to export" />
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingHorizontal: 22, paddingBottom: insetBottom + 24 }}
      >
        <View style={[styles.hero, { backgroundColor: brand }]}>
          <View style={styles.heroIcon}>
            <FontAwesome name={(platform?.icon as any) ?? 'whatsapp'} size={28} color={brand} />
          </View>
          <Text style={styles.heroTitle}>
            Export your {platform?.name ?? 'WhatsApp'} chat
          </Text>
          <Text style={styles.heroSub}>It takes about 20 seconds.</Text>
        </View>

        <View style={styles.steps}>
          {steps.map((s, i) => (
            <View key={i} style={[styles.step, i === steps.length - 1 && { borderBottomWidth: 0 }]}>
              <View style={[styles.num, { backgroundColor: i === steps.length - 1 ? brand : '#EFF3EE' }]}>
                <Text style={[styles.numText, { color: i === steps.length - 1 ? '#FFFFFF' : colors.ink }]}>
                  {i + 1}
                </Text>
              </View>
              <Text style={styles.stepText}>{s}</Text>
            </View>
          ))}
        </View>

        <View style={styles.tip}>
          <Ionicons name="bulb" size={18} color={colors.amber} />
          <Text style={styles.tipText}>
            When the share sheet opens, look for{' '}
            <Text style={{ fontFamily: font.bodyBold, color: colors.ink }}>The Cringe</Text>{' '}
            — it appears right in your phone's share menu.
          </Text>
        </View>
      </ScrollView>

      <View style={[styles.footer, { paddingBottom: insetBottom + 8 }]}>
        <Button label="I've exported the chat" icon="checkmark-circle" onPress={() => push('upload')} />
        <Text style={styles.altLink} onPress={() => push('upload')}>
          Or paste the chat text instead
        </Text>
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  hero: {
    borderRadius: radii.xl,
    padding: 22,
    alignItems: 'center',
    marginTop: 6,
    ...shadow.card,
  },
  heroIcon: {
    width: 60,
    height: 60,
    borderRadius: 20,
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 14,
  },
  heroTitle: {
    fontFamily: font.display,
    fontSize: 22,
    color: '#FFFFFF',
    letterSpacing: -0.5,
    textAlign: 'center',
  },
  heroSub: {
    fontFamily: font.bodyMed,
    fontSize: 13.5,
    color: 'rgba(255,255,255,0.9)',
    marginTop: 4,
  },
  steps: {
    backgroundColor: colors.surface,
    borderRadius: radii.lg,
    paddingHorizontal: 16,
    marginTop: 18,
    borderWidth: 1,
    borderColor: colors.line,
    ...shadow.soft,
  },
  step: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    paddingVertical: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#F1F3F0',
  },
  num: {
    width: 30,
    height: 30,
    borderRadius: radii.pill,
    alignItems: 'center',
    justifyContent: 'center',
  },
  numText: { fontFamily: font.heavy, fontSize: 14 },
  stepText: {
    flex: 1,
    fontFamily: font.bodyMed,
    fontSize: 15,
    color: colors.inkSoft,
    lineHeight: 20,
  },
  tip: {
    flexDirection: 'row',
    gap: 10,
    alignItems: 'flex-start',
    backgroundColor: '#FFF8E8',
    borderRadius: radii.md,
    padding: 14,
    marginTop: 16,
  },
  tipText: {
    flex: 1,
    fontFamily: font.bodyMed,
    fontSize: 12.5,
    lineHeight: 18,
    color: '#8A6A12',
  },
  footer: { paddingHorizontal: 22, paddingTop: 8, backgroundColor: colors.bg },
  altLink: {
    fontFamily: font.bodySemi,
    fontSize: 13.5,
    color: colors.muted,
    textAlign: 'center',
    marginTop: 14,
  },
});
