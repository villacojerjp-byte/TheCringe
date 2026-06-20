# Backend guide — making "The Cringe" real

The app you have is **UI/UX only**: every stat in [src/data.ts](src/data.ts) is hard-coded.
This document explains how to build the backend that turns an uploaded chat into a real
`ChatStats` object, so the screens fill with genuine numbers.

The trick is splitting the work in two:

1. **Deterministic stats** (message counts, response times, who-texts-first, first message,
   ghosting gaps) — pure math on the parsed transcript. No AI, no ambiguity.
2. **Qualitative read** (red flags, interest score, the affection/reliability/honesty bars,
   the one-line summary) — this is judgement, so it goes to an LLM. We use **Claude**.

```
┌─────────────────────────── on device (the app) ───────────────────────────┐
│  1. user shares _chat.txt  →  parse to Message[]  →  anonymize (strip       │
│     names/numbers, keep "ME" / "THEM")                                       │
│                                  │                                           │
│                                  ▼  POST anonymized transcript               │
└──────────────────────────────────┼──────────────────────────────────────────┘
                                    ▼
┌─────────────────────────── your server / function ─────────────────────────┐
│  2. deterministic metrics (counts, response times, ghosting)  ──┐           │
│  3. Claude analysis (red flags, interest, scores) via           ├─► merge   │
│     structured output                                           ─┘   │       │
│                                                                      ▼       │
│                                    ChatStats JSON  ◄──────────────────       │
└──────────────────────────────────┼──────────────────────────────────────────┘
                                    ▼  rendered by ResultsScreen / ReportScreen / TimelineScreen
```

The target shape is the existing `ChatStats` interface in [src/data.ts](src/data.ts) — the
backend's whole job is to produce one of those.

---

## 0. Privacy first (it's the product's promise)

The app markets *"stays on your phone · no data kept."* Keep that true:

- **Parse on the device.** WhatsApp/Instagram exports are plain text — parse them in the app
  (`src/lib/parseWhatsApp.ts`), never upload the raw file.
- **Anonymize before the network call.** Replace the two participants with `ME` / `THEM`,
  strip phone numbers, emails, and @handles. Claude only needs the *shape* of the conversation
  (who said what, when, how long the replies took) — not real identities.
- **Don't persist.** Process the request in memory and return; write nothing to a database.
  If you log, log counts, never message content.
- If you want zero server at all, you can run the deterministic stats on-device and call the
  Claude API directly from a thin proxy that only forwards the anonymized text.

---

## 1. Parse the export (on device)

WhatsApp's `_chat.txt` lines look like:

```
[2026-05-02, 14:25:11] Gigi: hey are you up?
[2026-05-02, 14:41:02] You: yeah what's up
```

```ts
// src/lib/parseWhatsApp.ts
export interface Message {
  ts: number;        // epoch ms
  who: 'ME' | 'THEM';
  text: string;
}

const LINE = /^\[(\d{4})-(\d{2})-(\d{2}),?\s+(\d{1,2}):(\d{2})(?::(\d{2}))?\]\s+([^:]+):\s?([\s\S]*)$/;

export function parseWhatsApp(raw: string, myName: string): Message[] {
  const out: Message[] = [];
  for (const line of raw.split(/\r?\n/)) {
    const m = LINE.exec(line.trim());
    if (!m) {
      // continuation of a multi-line message
      if (out.length) out[out.length - 1].text += '\n' + line;
      continue;
    }
    const [, y, mo, d, h, mi, s, sender, text] = m;
    out.push({
      ts: new Date(+y, +mo - 1, +d, +h, +mi, +(s ?? 0)).getTime(),
      who: sender.trim() === myName ? 'ME' : 'THEM',
      text,
    });
  }
  // drop system lines ("Messages and calls are end-to-end encrypted", etc.)
  return out.filter((m) => !/end-to-end encrypted|created group|changed the/i.test(m.text));
}

export function anonymize(msgs: Message[]): Message[] {
  const scrub = (t: string) =>
    t.replace(/\+?\d[\d\s().-]{7,}\d/g, '[number]')
     .replace(/[\w.+-]+@[\w-]+\.\w+/g, '[email]')
     .replace(/@\w+/g, '[handle]');
  return msgs.map((m) => ({ ...m, text: scrub(m.text) }));
}
```

Instagram exports are JSON (`messages_1.json` with a `messages[]` array) — write a sibling
`parseInstagram.ts` that maps to the same `Message[]`.

---

## 2. Deterministic metrics (no AI)

These are exact, so don't ask an LLM for them — compute them.

```ts
// src/lib/metrics.ts  (runs on device OR server — pure function)
import { Message } from './parseWhatsApp';

export function deterministic(msgs: Message[]) {
  const mine = msgs.filter((m) => m.who === 'ME');
  const theirs = msgs.filter((m) => m.who === 'THEM');

  // average response time = gap when the speaker flips
  const gaps = { ME: [] as number[], THEM: [] as number[] };
  for (let i = 1; i < msgs.length; i++) {
    if (msgs[i].who !== msgs[i - 1].who) {
      gaps[msgs[i].who].push(msgs[i].ts - msgs[i - 1].ts);
    }
  }
  const avgMin = (a: number[]) =>
    a.length ? Math.round(a.reduce((x, y) => x + y, 0) / a.length / 60000) : 0;

  // who texts first = who breaks a silence > 6h
  let firstYou = 0, firstThem = 0;
  for (let i = 0; i < msgs.length; i++) {
    if (i === 0 || msgs[i].ts - msgs[i - 1].ts > 6 * 3600_000) {
      msgs[i].who === 'ME' ? firstYou++ : firstThem++;
    }
  }

  // ghosting = your message gets no reply for > 24h
  let ghosted = 0;
  for (let i = 0; i < msgs.length - 1; i++) {
    if (msgs[i].who === 'ME' && msgs[i + 1].who === 'ME' &&
        msgs[i + 1].ts - msgs[i].ts > 24 * 3600_000) ghosted++;
  }

  const fmt = (min: number) =>
    min >= 60 ? `${Math.floor(min / 60)}h ${min % 60}m` : `${min}m`;

  const yMin = avgMin(gaps.ME), tMin = avgMin(gaps.THEM);
  return {
    yourMessages: mine.length,
    theirMessages: theirs.length,
    yourResponse: fmt(yMin),
    theirResponse: fmt(tMin),
    yourResponseMin: yMin,
    theirResponseMin: tMin,
    firstMessage: new Date(msgs[0].ts).toLocaleDateString(),
    whoTextsFirstYou: Math.round((firstYou / (firstYou + firstThem || 1)) * 100),
    ghostedCount: ghosted,
  };
}
```

`blockedCount` isn't in an export (WhatsApp doesn't record blocks) — either drop that card or
infer it from long one-sided silences. Be honest in the UI about what's measured vs estimated.

---

## 3. The qualitative read (Claude)

Red flags, the interest score, the affection/reliability/honesty bars, and the summary are
judgement calls. Send the anonymized transcript to Claude and force a **structured output** so
the response slots straight into `ChatStats`.

The repo is TypeScript, so use the official `@anthropic-ai/sdk` with `messages.parse()` +
a Zod schema (validation happens for you — no brittle JSON parsing).

```bash
npm install @anthropic-ai/sdk zod
```

```ts
// server/analyze.ts
import Anthropic from '@anthropic-ai/sdk';
import { zodOutputFormat } from '@anthropic-ai/sdk/helpers/zod';
import { z } from 'zod';
import type { Message } from '../src/lib/parseWhatsApp';

const client = new Anthropic(); // reads ANTHROPIC_API_KEY from the env

// Mirror only the *judgement* fields of ChatStats — the deterministic ones are merged in after.
const Analysis = z.object({
  redFlags: z.number().int(),
  hiddenRedFlags: z.number().int(),
  summary: z.string(),
  affection: z.number().int(),     // 0-100
  reliability: z.number().int(),   // 0-100
  honesty: z.number().int(),       // 0-100
  interestScore: z.number().int(), // 0-100
  interestTrend: z.enum(['DROPPED', 'RISING', 'STABLE']),
  interestNote: z.string(),
  ghostNote: z.string(),
  missed: z.array(z.object({
    label: z.string(),
    value: z.number().int(),
    tone: z.enum(['red', 'green', 'amber']),
  })),
});

const SYSTEM = `You analyze a two-person chat transcript and score the relationship dynamics.
Participants are anonymized as ME and THEM. Be specific, a little blunt, and base every score
on evidence in the messages (reply latency, initiation balance, enthusiasm, follow-through).
Scores are 0-100. interestNote/ghostNote are one short sentence each.`;

export async function analyze(msgs: Message[]) {
  const transcript = msgs
    .map((m) => `[${new Date(m.ts).toISOString()}] ${m.who}: ${m.text}`)
    .join('\n');

  const res = await client.messages.parse({
    model: 'claude-opus-4-8',
    max_tokens: 16000,
    thinking: { type: 'adaptive' }, // let Claude reason about the dynamics before scoring
    system: SYSTEM,
    output_config: {
      effort: 'medium',
      format: zodOutputFormat(Analysis, 'analysis'),
    },
    messages: [{ role: 'user', content: `Analyze this chat:\n\n${transcript}` }],
  });

  return res.parsed_output!; // typed as the Zod schema
}
```

Notes:
- **Model.** `claude-opus-4-8` is the most capable and the default here. For a high-volume
  consumer app you may prefer `claude-sonnet-4-6` (cheaper/faster) or `claude-haiku-4-5`
  (cheapest) — that's a cost/quality call for you to make; the code is identical bar the
  `model` string.
- **Structured output** (`output_config.format` + Zod) guarantees the JSON matches the schema,
  so `parsed_output` drops straight into `ChatStats`. Don't hand-parse model text.
- **Long transcripts** (a year of texts can be huge): if a request might exceed ~16K output or
  run long, switch to `client.messages.stream(...).finalMessage()`. For very long chats, chunk
  by month, score each chunk, then average — and feed a daily reply-latency series to get the
  `interestTrend` / "dropped after X" line.
- **Cost:** cache the system prompt with `cache_control: { type: 'ephemeral' }` if you batch many
  analyses; reuse across requests.

---

## 4. The endpoint + merge

```ts
// server/index.ts  (Express; a Vercel/Cloudflare/Lambda function works the same way)
import express from 'express';
import { deterministic } from '../src/lib/metrics';
import { analyze } from './analyze';
import type { ChatStats } from '../src/data';

const app = express();
app.use(express.json({ limit: '8mb' }));

app.post('/api/analyze', async (req, res) => {
  const { messages } = req.body; // already parsed + anonymized on the device
  if (!Array.isArray(messages) || messages.length < 10) {
    return res.status(400).json({ error: 'not enough messages' });
  }
  try {
    const facts = deterministic(messages);
    const read = await analyze(messages);
    const stats: ChatStats = {
      ...facts,
      blockedCount: 0,            // not derivable from an export
      ...read,
    };
    res.json({ stats });          // nothing persisted
  } catch (e) {
    res.status(500).json({ error: 'analysis failed' });
  }
});

app.listen(8787);
```

Keep `ANTHROPIC_API_KEY` server-side only — never ship it in the app bundle.

---

## 5. Wire it into the app

Replace the mock with a real call. Today [src/screens/UploadScreen.tsx](src/screens/UploadScreen.tsx)
builds a `Contact` from `contacts[0].stats`; instead, read the shared file, parse, POST, and pass
the returned stats to the analyzing screen.

```ts
// in UploadScreen, replace the `start()` mock
import { parseWhatsApp, anonymize } from '../lib/parseWhatsApp';

const start = async () => {
  const raw = await readSharedFile();              // expo-document-picker / share intent
  const msgs = anonymize(parseWhatsApp(raw, 'You'));
  push('analyzing', { contact: { ...draft, pendingMessages: msgs } });
};
```

```ts
// in AnalyzingScreen, swap the fake timer for the real request
const res = await fetch('https://your-api/api/analyze', {
  method: 'POST',
  headers: { 'content-type': 'application/json' },
  body: JSON.stringify({ messages: contact.pendingMessages }),
});
const { stats } = await res.json();
replace('results', { contact: { ...contact, stats } });
```

The analyzing animation (checklist + progress bar) is perfect cover for the real request — keep
it; just resolve to `results` when the fetch returns instead of on a timer.

To pick up the export via the share sheet (the TikTok "share to The Cringe" moment), add a
share-intent handler — `expo-share-intent` on the Expo side, or a Capacitor `App.addListener`
on native — and route incoming `_chat.txt` files into `UploadScreen`.

---

## 6. The paywall → real subscriptions

[src/screens/PaywallScreen.tsx](src/screens/PaywallScreen.tsx) currently flips an in-memory
`unlocked` flag. For real money, use **RevenueCat** (wraps StoreKit + Google Play Billing and
gives one `isPro` entitlement across iOS/Android):

```bash
npx expo install react-native-purchases
```

```ts
import Purchases from 'react-native-purchases';
Purchases.configure({ apiKey: PLATFORM_KEY });

// on "Unlock everything":
const offerings = await Purchases.getOfferings();
const { customerInfo } = await Purchases.purchasePackage(
  offerings.current!.availablePackages[selected],
);
if (customerInfo.entitlements.active['pro']) unlock(); // your existing nav action
```

Gate the real report server-side too: have `/api/analyze` return only the free cards unless the
request carries a valid RevenueCat receipt / entitlement, so the full read can't be scraped for
free.

---

## Build order (suggested)

1. `parseWhatsApp` + `metrics` on device — wire the **free** cards to real numbers (no server yet).
2. Stand up `/api/analyze` with Claude for the locked report; flip `ResultsScreen` lock cards to live data.
3. Add the share-intent handler so a real WhatsApp export lands in the app.
4. Swap the paywall to RevenueCat and gate the report endpoint.

Steps 1–2 already make the app genuinely useful; 3–4 make it shippable.
