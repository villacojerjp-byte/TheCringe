import React, { useEffect, useRef } from 'react';
import { Animated, StyleSheet } from 'react-native';
import { useNav } from './navigation';

import { OnboardingScreen } from './screens/OnboardingScreen';
import { HomeScreen } from './screens/HomeScreen';
import { ConnectScreen } from './screens/ConnectScreen';
import { ExportGuideScreen } from './screens/ExportGuideScreen';
import { UploadScreen } from './screens/UploadScreen';
import { AnalyzingScreen } from './screens/AnalyzingScreen';
import { ResultsScreen } from './screens/ResultsScreen';
import { ReportScreen } from './screens/ReportScreen';
import { TimelineScreen } from './screens/TimelineScreen';
import { PaywallScreen } from './screens/PaywallScreen';

export function Navigator() {
  const { current } = useNav();

  const fade = useRef(new Animated.Value(1)).current;
  const slide = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    fade.setValue(0);
    slide.setValue(8);
    Animated.parallel([
      Animated.timing(fade, { toValue: 1, duration: 240, useNativeDriver: true }),
      Animated.spring(slide, { toValue: 0, useNativeDriver: true, speed: 16, bounciness: 4 }),
    ]).start();
  }, [current.name, fade, slide]);

  let screen: React.ReactNode = null;
  switch (current.name) {
    case 'onboarding':
      screen = <OnboardingScreen />;
      break;
    case 'home':
      screen = <HomeScreen />;
      break;
    case 'connect':
      screen = <ConnectScreen />;
      break;
    case 'exportGuide':
      screen = <ExportGuideScreen />;
      break;
    case 'upload':
      screen = <UploadScreen />;
      break;
    case 'analyzing':
      screen = <AnalyzingScreen />;
      break;
    case 'results':
      screen = <ResultsScreen />;
      break;
    case 'report':
      screen = <ReportScreen />;
      break;
    case 'timeline':
      screen = <TimelineScreen />;
      break;
    case 'paywall':
      screen = <PaywallScreen />;
      break;
  }

  return (
    <Animated.View
      style={[
        styles.fill,
        { opacity: fade, transform: [{ translateY: slide }] },
      ]}
    >
      {screen}
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  fill: { flex: 1 },
});
