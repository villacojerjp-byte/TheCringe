import React from 'react';
import { View, ActivityIndicator, StyleSheet } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import {
  useFonts,
  Poppins_600SemiBold,
  Poppins_700Bold,
  Poppins_800ExtraBold,
} from '@expo-google-fonts/poppins';
import {
  Inter_400Regular,
  Inter_500Medium,
  Inter_600SemiBold,
  Inter_700Bold,
} from '@expo-google-fonts/inter';

import { colors } from './src/theme';
import { NavigationProvider } from './src/navigation';
import { AppFrame } from './src/components/Screen';
import { Navigator } from './src/Navigator';

export default function App() {
  const [loaded] = useFonts({
    Poppins_600SemiBold,
    Poppins_700Bold,
    Poppins_800ExtraBold,
    Inter_400Regular,
    Inter_500Medium,
    Inter_600SemiBold,
    Inter_700Bold,
  });

  return (
    <NavigationProvider>
      <AppFrame>
        {loaded ? (
          <Navigator />
        ) : (
          <View style={styles.loading}>
            <ActivityIndicator color={colors.green} size="large" />
          </View>
        )}
        <StatusBar style="dark" />
      </AppFrame>
    </NavigationProvider>
  );
}

const styles = StyleSheet.create({
  loading: {
    flex: 1,
    backgroundColor: colors.bg,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
