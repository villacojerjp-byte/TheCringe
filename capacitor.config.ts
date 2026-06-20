import type { CapacitorConfig } from '@capacitor/cli';

// Capacitor wraps the Expo web export (the `dist/` folder produced by
// `expo export -p web`) into native iOS / Android shells.
const config: CapacitorConfig = {
  appId: 'com.vaste.thecringe',
  appName: 'The Cringe',
  webDir: 'dist',
  backgroundColor: '#ffffff',
  android: {
    backgroundColor: '#ffffff',
  },
  ios: {
    backgroundColor: '#ffffff',
    contentInset: 'always',
  },
};

export default config;
