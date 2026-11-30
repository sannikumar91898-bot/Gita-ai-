import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'in.gitatalk.app',
  appName: 'GitaTalk',
  webDir: 'public',
  server: {
    url: 'https://gitatalk.in',
    cleartext: true
  }
};

export default config;
