import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'in.gitatalk.app',
  appName: 'GitaTalk',
  webDir: 'public',
  server: {
    // Canonical live site. Bare gitatalk.in 308-redirects to www, so point
    // the app straight at www to avoid a redirect on every cold start.
    url: 'https://www.gitatalk.in',
    cleartext: false,
  },
  android: {
    // Dark splash background to match the site theme (#0a0517).
    backgroundColor: '#0a0517',
  },
};

export default config;
