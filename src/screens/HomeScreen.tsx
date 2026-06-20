import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Pressable,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Screen, TopBar, insetBottom } from '../components/Screen';
import { Avatar } from '../components/Avatar';
import { Tag } from '../components/Tag';
import { GradientFrame } from '../components/GradientFrame';
import { colors, font, radii, shadow } from '../theme';
import { homeContacts, Contact } from '../data';
import { useNav } from '../navigation';

const NAME_COLORS = ['#2C7BE5', '#E0608F', '#16B45C', '#5B7CFF', '#C75BFF', '#FF6F61'];

export function HomeScreen() {
  const { push } = useNav();

  return (
    <Screen bg={colors.bg}>
      <TopBar
        showLogo
        right={
          <Pressable hitSlop={10} style={styles.gear}>
            <Ionicons name="settings-outline" size={22} color={colors.ink} />
          </Pressable>
        }
      />
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingHorizontal: 18, paddingBottom: insetBottom + 90 }}
      >
        <Text style={styles.title}>Your chats</Text>
        <Text style={styles.subtitle}>Everything stays on your phone.</Text>

        <Pressable
          onPress={() => push('connect')}
          style={({ pressed }) => [styles.addCta, pressed && { opacity: 0.92 }]}
        >
          <View style={styles.addIcon}>
            <Ionicons name="add" size={26} color={colors.green} />
          </View>
          <View style={{ flex: 1 }}>
            <Text style={styles.addTitle}>Analyze a new chat</Text>
            <Text style={styles.addSub}>Connect WhatsApp, Instagram & more</Text>
          </View>
          <Ionicons name="arrow-forward" size={20} color="#063318" />
        </Pressable>

        <Text style={styles.sectionLabel}>ANALYZED · {homeContacts.length}</Text>

        <GradientFrame borderWidth={2} radius={radii.lg}>
          <View style={{ padding: 6 }}>
            {homeContacts.map((c, i) => (
              <Row
                key={c.id}
                contact={c}
                nameColor={NAME_COLORS[i % NAME_COLORS.length]}
                last={i === homeContacts.length - 1}
                onPress={() => push('results', { contact: c })}
              />
            ))}
          </View>
        </GradientFrame>
      </ScrollView>
    </Screen>
  );
}

function Row({
  contact,
  nameColor,
  last,
  onPress,
}: {
  contact: Contact;
  nameColor: string;
  last: boolean;
  onPress: () => void;
}) {
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        styles.row,
        !last && styles.rowBorder,
        pressed && { backgroundColor: '#F6F8F6' },
      ]}
    >
      <Avatar
        initials={contact.initials}
        c1={contact.avatar}
        c2={contact.avatar2}
        size={50}
        ring="#EAF0EA"
      />
      <View style={{ flex: 1, marginLeft: 12 }}>
        <Text style={[styles.name, { color: nameColor }]}>
          {contact.name}
          {contact.heart ? <Text> {contact.heart}</Text> : null}
        </Text>
        <View style={{ marginTop: 5 }}>
          <Tag relationship={contact.relationship} />
        </View>
      </View>
      <View style={{ alignItems: 'flex-end', gap: 6 }}>
        <Text style={styles.date}>{contact.date}</Text>
        <Ionicons name="chevron-forward" size={18} color={colors.mutedSoft} />
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  gear: { padding: 2 },
  title: {
    fontFamily: font.display,
    fontSize: 30,
    color: colors.ink,
    letterSpacing: -1,
    marginTop: 4,
  },
  subtitle: {
    fontFamily: font.body,
    fontSize: 14,
    color: colors.muted,
    marginTop: 3,
    marginBottom: 18,
  },
  addCta: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    backgroundColor: colors.green,
    borderRadius: radii.lg,
    padding: 16,
    ...shadow.soft,
  },
  addIcon: {
    width: 44,
    height: 44,
    borderRadius: 14,
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
  },
  addTitle: {
    fontFamily: font.heavy,
    fontSize: 17,
    color: '#063318',
    letterSpacing: -0.3,
  },
  addSub: {
    fontFamily: font.bodyMed,
    fontSize: 12.5,
    color: 'rgba(6,51,24,0.7)',
    marginTop: 2,
  },
  sectionLabel: {
    fontFamily: font.bodyBold,
    fontSize: 11.5,
    letterSpacing: 1,
    color: colors.mutedSoft,
    marginTop: 24,
    marginBottom: 10,
    marginLeft: 4,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    paddingHorizontal: 8,
    borderRadius: 16,
  },
  rowBorder: {
    borderBottomWidth: 1,
    borderBottomColor: '#F0F2EF',
  },
  name: {
    fontFamily: font.heavy,
    fontSize: 17.5,
    letterSpacing: -0.3,
  },
  date: {
    fontFamily: font.bodyMed,
    fontSize: 12.5,
    color: colors.muted,
  },
});
