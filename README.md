# The Cringe — Chat Wrapped (UI/UX clone)

A pixel-faithful **UI/UX** rebuild of the App Store app
[_The Cringe: Chat Wrapped_](https://apps.apple.com/us/app/the-cringe-chat-wrapped/id6766070732)
(by VASTE COMPANY LLC). You connect a chat, it "analyzes" it, and serves a
brutally-honest **wrapped** — message counts, response times, red flags,
ghosting, and a "their interest in you" score.

This is a **front-end only** project: all stats are mock data. There is no real
analysis, no servers, and nothing leaves the device. The goal was to reproduce
the look, feel, and flow — including the viral WhatsApp "connect" moment shown
in [this TikTok](https://www.tiktok.com/@privateacc_veroni/video/7652508966852775200)
("SINCE WHEN DOES WHATSAPP HAVE THIS FEATURE???").

> Want to make the numbers real? **[BACKEND.md](BACKEND.md)** is a full guide to
> building the analysis backend — on-device chat parsing, deterministic metrics,
> and a Claude-powered qualitative read that produces a real `ChatStats` object.

## Screenshots

| | | |
|:--:|:--:|:--:|
| ![Onboarding](docs/screenshots/onboarding.png) | ![Home](docs/screenshots/home.png) | ![Connect](docs/screenshots/connect.png) |
| Onboarding | Your chats | Connect a chat |
| ![Analyzing](docs/screenshots/analyzing.png) | ![Results](docs/screenshots/results-unlocked.png) | ![Report](docs/screenshots/report.png) |
| Analyzing | The wrapped | The breakdown |
| ![Timeline](docs/screenshots/timeline.png) | ![Paywall](docs/screenshots/paywall.png) | |
| Timeline | Paywall | |

## Stack

The brief asked for **React + Expo + Capacitor**, which are combined like this:

| Layer | Tech | Role |
| --- | --- | --- |
| UI | **React** + React Native primitives | All screens & components |
| App + web build | **Expo** (SDK 56) | Runs on iOS / Android / Web; `expo export -p web` produces a static web bundle in `dist/` |
| Native shell | **Capacitor** | Wraps the `dist/` web bundle into native iOS / Android apps |

So the same React/Expo codebase renders natively (via Expo) **and** can be
packaged as a native binary that hosts the web build (via Capacitor). Fonts are
Poppins (display) + Inter (body); gradients via `expo-linear-gradient`; the
score gauge via `react-native-svg`.

## Screens & flow

```
Onboarding ─▶ Home (your chats)
                │  ╲
                │   ╲─▶ Connect ─▶ Export guide (WhatsApp) ─▶ Upload + tag
                │                                                   │
                │                                              Analyzing…
                │                                                   │
                └────────────────────────────────────────▶  Results (wrapped)
                                                              │       │
                                                       Paywall      Report ("Detect")
                                                       (unlock)        │
                                                                    Timeline (interest dropped, ghosting)
```

| Screen | What it shows |
| --- | --- |
| `OnboardingScreen` | "Your conversation. The whole truth." marketing intro + teaser cards |
| `HomeScreen` | "Your chats" list with avatars, relationship tags, gradient frame, "Analyze a new chat" CTA |
| `ConnectScreen` | Pick a platform — **WhatsApp** (recommended), Instagram, iMessage, Snapchat, Telegram |
| `ExportGuideScreen` | Step-by-step WhatsApp export instructions (the TikTok "connect" moment) |
| `UploadScreen` | Upload chat file (simulated) + enter name + pick relationship |
| `AnalyzingScreen` | Animated progress bar + checklist ("Detecting red flags…", "Spilling the tea…") |
| `ResultsScreen` | The wrapped: Messages, response time, blocked count, first message + locked teaser cards |
| `PaywallScreen` | "Unlock the full read" — benefits + weekly/annual plan selector |
| `ReportScreen` | "The breakdown": red flags, who-texts-first bars, 62/100 gauge, affection/reliability/honesty |
| `TimelineScreen` | "Their interest in you" 22/100 (DROPPED), response speed, ghosting, your position |

The paywall is wired to real (in-memory) state: tapping **Unlock everything**
flips the locked cards on the results screen to reveal their values and opens
the detailed Report / Timeline screens.

## Run it

### Web (fastest)
```bash
npm install
npm run web          # Expo dev server → http://localhost:8081
```

### iOS / Android via Expo (dev)
```bash
npm run ios          # or: npm run android  (needs Xcode / Android Studio)
```

### Native build via Capacitor
```bash
npm run cap:sync     # expo export -p web  +  cap sync (copies dist/ into native projects)
npm run cap:android  # opens the Android project in Android Studio
npm run cap:ios      # opens the iOS project in Xcode (macOS only)
```
The Android project already lives in `android/`. iOS can be added on a Mac with
`npx cap add ios`.

## Project layout

```
App.tsx                  Font loading + providers + AppFrame
capacitor.config.ts      Capacitor → wraps dist/ (webDir)
android/                 Generated native Android shell (hosts the web build)
src/
  theme.ts               Colors, radii, fonts, shadows, relationship tags
  data.ts                Mock contacts, stats, platforms, analyze steps
  navigation.tsx         Lightweight stack navigator (context-based)
  Navigator.tsx          Maps screen names → screens, with transitions
  components/            Logo, Avatar, Tag, Button, Card, StatCard,
                         ProgressBar, Gauge, GradientFrame, Screen/TopBar
  screens/               The 10 screens above
scripts/shots.mjs        Visual-QA: screenshots every screen via headless Chrome
```

## Visual QA

`npm run shots` boots a static server for `dist/`, drives the installed Chrome
with `puppeteer-core`, and screenshots every screen (deep-linked via
`?screen=<name>&unlocked=1`) into `_ref/shots/`. Reference App Store screenshots
live in `_ref/`.

---

*Built as a UI/UX study. Not affiliated with VASTE COMPANY LLC.*
