import React, { createContext, useContext, useMemo, useState, useCallback } from 'react';
import { Platform as RNPlatform } from 'react-native';
import { Contact, Platform, contacts, platforms } from './data';

export type ScreenName =
  | 'onboarding'
  | 'home'
  | 'connect'
  | 'exportGuide'
  | 'upload'
  | 'analyzing'
  | 'results'
  | 'report'
  | 'timeline'
  | 'paywall';

export interface RouteParams {
  contact?: Contact;
  platform?: Platform;
  unlocked?: boolean;
}

interface Frame {
  name: ScreenName;
  params: RouteParams;
}

interface NavContextValue {
  current: Frame;
  stackDepth: number;
  push: (name: ScreenName, params?: RouteParams) => void;
  replace: (name: ScreenName, params?: RouteParams) => void;
  pop: () => void;
  popToTop: () => void;
  reset: (name: ScreenName, params?: RouteParams) => void;
  // shared session state
  unlocked: boolean;
  unlock: () => void;
}

const NavContext = createContext<NavContextValue | null>(null);

// Web-only deep-link seed (used for visual QA: ?screen=results&unlocked=1)
function seedFromUrl(): { stack: Frame[]; unlocked: boolean } {
  const fallback = { stack: [{ name: 'onboarding' as ScreenName, params: {} }], unlocked: false };
  if (RNPlatform.OS !== 'web' || typeof window === 'undefined') return fallback;
  try {
    const p = new URLSearchParams(window.location.search);
    const screen = p.get('screen') as ScreenName | null;
    if (!screen) return fallback;
    return {
      stack: [{ name: screen, params: { contact: contacts[0], platform: platforms[0] } }],
      unlocked: p.get('unlocked') === '1',
    };
  } catch {
    return fallback;
  }
}

export function NavigationProvider({ children }: { children: React.ReactNode }) {
  const seed = seedFromUrl();
  const [stack, setStack] = useState<Frame[]>(seed.stack);
  const [unlocked, setUnlocked] = useState(seed.unlocked);

  const push = useCallback((name: ScreenName, params: RouteParams = {}) => {
    setStack((s) => [...s, { name, params }]);
  }, []);

  const replace = useCallback((name: ScreenName, params: RouteParams = {}) => {
    setStack((s) => [...s.slice(0, -1), { name, params }]);
  }, []);

  const pop = useCallback(() => {
    setStack((s) => (s.length > 1 ? s.slice(0, -1) : s));
  }, []);

  const popToTop = useCallback(() => {
    setStack((s) => [{ name: 'home', params: {} }]);
  }, []);

  const reset = useCallback((name: ScreenName, params: RouteParams = {}) => {
    setStack([{ name, params }]);
  }, []);

  const unlock = useCallback(() => setUnlocked(true), []);

  const value = useMemo<NavContextValue>(
    () => ({
      current: stack[stack.length - 1],
      stackDepth: stack.length,
      push,
      replace,
      pop,
      popToTop,
      reset,
      unlocked,
      unlock,
    }),
    [stack, push, replace, pop, popToTop, reset, unlocked, unlock]
  );

  return <NavContext.Provider value={value}>{children}</NavContext.Provider>;
}

export function useNav() {
  const ctx = useContext(NavContext);
  if (!ctx) throw new Error('useNav must be used within NavigationProvider');
  return ctx;
}
