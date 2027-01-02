import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'in.gitatalk.app',
  appName: 'GitaTalk',
  webDir: 'public',
  server: {
    url: 'https://www.gitatalk.in',
    // HTTPS-only site hai, isliye cleartext (HTTP) band rakha hai.
    cleartext: false
  }
};

export default config;
