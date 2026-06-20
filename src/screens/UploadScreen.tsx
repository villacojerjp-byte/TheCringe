import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Pressable,
  TextInput,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Screen, TopBar, insetBottom } from '../components/Screen';
import { Button } from '../components/Button';
import { colors, font, radii, shadow, relationshipTags } from '../theme';
import { useNav } from '../navigation';
import { contacts, Contact, Relationship } from '../data';

// web-only: removes the default text-input focus ring
const noOutline = { outlineStyle: 'none' } as any;

const REL_OPTIONS: Relationship[] = [
  'Couple',
  'Crush',
  'Ex',
  'Friend',
  'Family',
  'Situationship',
];

export function UploadScreen() {
  const { pop, push, current } = useNav();
  const [picked, setPicked] = useState(false);
  const [name, setName] = useState('');
  const [rel, setRel] = useState<Relationship>('Crush');

  const ready = picked && name.trim().length > 0;

  const start = () => {
    const base = contacts[0].stats;
    const contact: Contact = {
      id: 'custom-' + name.trim().toLowerCase(),
      name: name.trim(),
      relationship: rel,
      avatar: '#7FE0C0',
      avatar2: '#3BC5FF',
      initials: name.trim().charAt(0).toUpperCase() || 'A',
      date: 'Just now',
      stats: base,
    };
    push('analyzing', { contact, platform: current.params.platform });
  };

  return (
    <Screen>
      <TopBar onBack={pop} title="Add details" />
      <ScrollView
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={{ paddingHorizontal: 22, paddingBottom: insetBottom + 24 }}
      >
        <Text style={styles.label}>YOUR CHAT FILE</Text>
        {!picked ? (
          <Pressable
            onPress={() => setPicked(true)}
            style={({ pressed }) => [styles.drop, pressed && { opacity: 0.9 }]}
          >
            <View style={styles.dropIcon}>
              <Ionicons name="cloud-upload-outline" size={28} color={colors.green} />
            </View>
            <Text style={styles.dropTitle}>Tap to upload chat file</Text>
            <Text style={styles.dropSub}>_chat.txt or .zip from your share sheet</Text>
          </Pressable>
        ) : (
          <View style={styles.fileChip}>
            <View style={styles.fileBadge}>
              <Ionicons name="document-text" size={22} color="#FFFFFF" />
            </View>
            <View style={{ flex: 1 }}>
              <Text style={styles.fileName} numberOfLines={1}>
                WhatsApp Chat.txt
              </Text>
              <Text style={styles.fileMeta}>1,227 messages detected</Text>
            </View>
            <Ionicons name="checkmark-circle" size={24} color={colors.green} />
          </View>
        )}

        <Text style={[styles.label, { marginTop: 26 }]}>WHO IS IT WITH?</Text>
        <View style={styles.inputWrap}>
          <Ionicons name="person-outline" size={18} color={colors.muted} />
          <TextInput
            value={name}
            onChangeText={setName}
            placeholder="Their name or nickname"
            placeholderTextColor={colors.mutedSoft}
            style={[styles.input, noOutline]}
          />
        </View>

        <Text style={[styles.label, { marginTop: 26 }]}>RELATIONSHIP</Text>
        <View style={styles.rels}>
          {REL_OPTIONS.map((r) => {
            const active = rel === r;
            const t = relationshipTags[r];
            return (
              <Pressable
                key={r}
                onPress={() => setRel(r)}
                style={[
                  styles.relPill,
                  { backgroundColor: active ? t.bg : '#F4F6F3' },
                  active && { borderColor: t.fg },
                ]}
              >
                <Text style={[styles.relText, { color: active ? t.fg : colors.muted }]}>
                  {t.label}
                </Text>
              </Pressable>
            );
          })}
        </View>
      </ScrollView>

      <View style={[styles.footer, { paddingBottom: insetBottom + 8 }]}>
        <Button label="Analyze chat" icon="sparkles" onPress={start} disabled={!ready} />
        {!ready ? (
          <Text style={styles.hint}>Upload a file and add a name to continue</Text>
        ) : null}
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  label: {
    fontFamily: font.bodyBold,
    fontSize: 11.5,
    letterSpacing: 1,
    color: colors.mutedSoft,
    marginBottom: 10,
    marginLeft: 2,
    marginTop: 6,
  },
  drop: {
    borderWidth: 2,
    borderStyle: 'dashed',
    borderColor: '#CDE7D4',
    borderRadius: radii.lg,
    backgroundColor: '#F6FBF7',
    paddingVertical: 30,
    alignItems: 'center',
  },
  dropIcon: {
    width: 56,
    height: 56,
    borderRadius: radii.pill,
    backgroundColor: '#E4F8EA',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
  },
  dropTitle: { fontFamily: font.heavy, fontSize: 16, color: colors.ink },
  dropSub: { fontFamily: font.bodyMed, fontSize: 12.5, color: colors.muted, marginTop: 4 },
  fileChip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    backgroundColor: colors.surface,
    borderRadius: radii.lg,
    padding: 14,
    borderWidth: 1.5,
    borderColor: '#D7EFDD',
    ...shadow.soft,
  },
  fileBadge: {
    width: 44,
    height: 44,
    borderRadius: 14,
    backgroundColor: colors.green,
    alignItems: 'center',
    justifyContent: 'center',
  },
  fileName: { fontFamily: font.bodyBold, fontSize: 15, color: colors.ink },
  fileMeta: { fontFamily: font.bodyMed, fontSize: 12.5, color: colors.green, marginTop: 2 },
  inputWrap: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    backgroundColor: '#F4F6F3',
    borderRadius: radii.md,
    paddingHorizontal: 14,
    height: 54,
  },
  input: {
    flex: 1,
    fontFamily: font.bodyMed,
    fontSize: 15.5,
    color: colors.ink,
    height: '100%',
  },
  rels: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 9,
  },
  relPill: {
    paddingHorizontal: 14,
    paddingVertical: 9,
    borderRadius: radii.pill,
    borderWidth: 1.5,
    borderColor: 'transparent',
  },
  relText: { fontFamily: font.bodySemi, fontSize: 13.5 },
  footer: { paddingHorizontal: 22, paddingTop: 8, backgroundColor: colors.bg },
  hint: {
    fontFamily: font.bodyMed,
    fontSize: 12.5,
    color: colors.muted,
    textAlign: 'center',
    marginTop: 12,
  },
});
