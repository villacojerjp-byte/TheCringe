// Mock data model for the UI/UX demo. No real analysis happens — every chat
// comes pre-loaded with playful "wrapped" stats so the screens look alive.

export type Relationship =
  | 'Couple'
  | 'Crush'
  | 'Family'
  | 'Friend'
  | 'Ex'
  | 'Situationship';

export type Trend = 'DROPPED' | 'RISING' | 'STABLE';

export interface MissedSignal {
  label: string;
  value: number; // 0-100
  tone: 'red' | 'green' | 'amber';
}

export interface ChatStats {
  yourMessages: number;
  theirMessages: number;
  yourResponse: string; // "4h 12m"
  theirResponse: string;
  yourResponseMin: number;
  theirResponseMin: number;
  blockedCount: number;
  firstMessage: string; // date string
  redFlags: number;
  hiddenRedFlags: number;
  whoTextsFirstYou: number; // %
  overallScore: number; // /100
  summary: string;
  affection: number;
  reliability: number;
  honesty: number;
  interestScore: number; // /100
  interestTrend: Trend;
  interestNote: string;
  ghostedCount: number;
  ghostNote: string;
  missed: MissedSignal[];
}

export interface Contact {
  id: string;
  name: string; // the other person
  relationship: Relationship;
  avatar: string; // gradient seed color
  avatar2: string;
  initials: string;
  date: string;
  heart?: string; // emoji suffix shown after name
  stats: ChatStats;
}

const baseMissed: MissedSignal[] = [
  { label: 'Affection', value: 78, tone: 'red' },
  { label: 'Reliability', value: 55, tone: 'green' },
  { label: 'Honesty', value: 85, tone: 'green' },
];

export const contacts: Contact[] = [
  {
    id: 'gigi',
    name: 'Gigi',
    relationship: 'Couple',
    avatar: '#FF8FB1',
    avatar2: '#FFD36E',
    initials: 'G',
    date: 'May 16, 2026',
    heart: '❤️',
    stats: {
      yourMessages: 587,
      theirMessages: 640,
      yourResponse: '4h 12m',
      theirResponse: '8h 45m',
      yourResponseMin: 252,
      theirResponseMin: 525,
      blockedCount: 4,
      firstMessage: 'May 2, 2026',
      redFlags: 8,
      hiddenRedFlags: 3,
      whoTextsFirstYou: 40,
      overallScore: 62,
      summary: 'High energy and constant travel keep you hooked.',
      affection: 78,
      reliability: 55,
      honesty: 85,
      interestScore: 22,
      interestTrend: 'DROPPED',
      interestNote: 'Her interest started dropping after 25th March.',
      ghostedCount: 5,
      ghostNote: 'She usually says that she has no time and energy to answer.',
      missed: baseMissed,
    },
  },
  {
    id: 'sophia',
    name: 'Sophia',
    relationship: 'Crush',
    avatar: '#7FE0C0',
    avatar2: '#3BC5FF',
    initials: 'S',
    date: 'May 14, 2026',
    stats: {
      yourMessages: 251,
      theirMessages: 648,
      yourResponse: '12m',
      theirResponse: '24m',
      yourResponseMin: 12,
      theirResponseMin: 24,
      blockedCount: 2,
      firstMessage: 'Apr 18, 2026',
      redFlags: 8,
      hiddenRedFlags: 3,
      whoTextsFirstYou: 40,
      overallScore: 62,
      summary: 'High energy and constant travel keep you hooked.',
      affection: 78,
      reliability: 55,
      honesty: 85,
      interestScore: 22,
      interestTrend: 'DROPPED',
      interestNote: 'Her interest started dropping after 25th March.',
      ghostedCount: 5,
      ghostNote: 'She usually says that she has no time and energy to answer.',
      missed: baseMissed,
    },
  },
  {
    id: 'giannis',
    name: 'Giannis',
    relationship: 'Couple',
    avatar: '#9F8BFF',
    avatar2: '#5BC8FF',
    initials: 'G',
    date: 'May 12, 2026',
    heart: '❤️',
    stats: {
      yourMessages: 251,
      theirMessages: 648,
      yourResponse: '4 hrs',
      theirResponse: '2 mins',
      yourResponseMin: 240,
      theirResponseMin: 2,
      blockedCount: 4,
      firstMessage: 'May 2, 2026',
      redFlags: 6,
      hiddenRedFlags: 2,
      whoTextsFirstYou: 35,
      overallScore: 71,
      summary: 'Fast replies but goes cold every weekend.',
      affection: 64,
      reliability: 72,
      honesty: 80,
      interestScore: 48,
      interestTrend: 'STABLE',
      interestNote: 'Interest holding steady, with a dip mid-April.',
      ghostedCount: 3,
      ghostNote: 'Goes quiet on weekends, then double-texts on Monday.',
      missed: baseMissed,
    },
  },
];

// The "Secured" home list contacts (extra people, lighter data)
export const homeContacts: Contact[] = [
  {
    ...contacts[0],
    id: 'myman',
    name: 'My Man...',
    relationship: 'Couple',
    avatar: '#6FB7FF',
    avatar2: '#2A4D7A',
    initials: 'M',
  },
  {
    ...contacts[1],
    id: 'dad',
    name: 'Dad',
    relationship: 'Family',
    avatar: '#FFC98F',
    avatar2: '#FF7E5F',
    initials: 'D',
    heart: '❤️',
  },
  {
    ...contacts[1],
    id: 'marlon',
    name: 'Marlon',
    relationship: 'Crush',
    avatar: '#9AE89A',
    avatar2: '#3FB36B',
    initials: 'M',
  },
  {
    ...contacts[1],
    id: 'scotty',
    name: 'Scotty',
    relationship: 'Crush',
    avatar: '#8FD8FF',
    avatar2: '#5B7CFF',
    initials: 'S',
  },
  {
    ...contacts[2],
    id: 'lucy',
    name: 'Lucy',
    relationship: 'Friend',
    avatar: '#F7A8D8',
    avatar2: '#C75BFF',
    initials: 'L',
  },
  {
    ...contacts[0],
    id: 'mom',
    name: 'Mom',
    relationship: 'Family',
    avatar: '#FFB5A8',
    avatar2: '#FF6F61',
    initials: 'M',
    heart: '❤️',
  },
];

// Steps shown during the analyzing animation
export const analyzeSteps = [
  'Connecting to secure servers...',
  'Anonymizing conversation...',
  'Detecting red flags...',
  'Analyzing message patterns...',
  'Finalizing & securing data',
];

export interface Platform {
  id: string;
  name: string;
  color: string;
  icon: string; // ionicon / fontawesome name
  iconSet: 'ion' | 'fa5' | 'mc';
  tagline: string;
}

export const platforms: Platform[] = [
  {
    id: 'whatsapp',
    name: 'WhatsApp',
    color: '#25D366',
    icon: 'whatsapp',
    iconSet: 'fa5',
    tagline: 'Most accurate · recommended',
  },
  {
    id: 'instagram',
    name: 'Instagram',
    color: '#E1306C',
    icon: 'instagram',
    iconSet: 'fa5',
    tagline: 'DMs & message requests',
  },
  {
    id: 'imessage',
    name: 'iMessage',
    color: '#34C759',
    icon: 'comment',
    iconSet: 'fa5',
    tagline: 'Texts from your iPhone',
  },
  {
    id: 'snapchat',
    name: 'Snapchat',
    color: '#FFC400',
    icon: 'snapchat-ghost',
    iconSet: 'fa5',
    tagline: 'Saved chats only',
  },
  {
    id: 'telegram',
    name: 'Telegram',
    color: '#2AABEE',
    icon: 'telegram',
    iconSet: 'fa5',
    tagline: 'Export from desktop',
  },
];
