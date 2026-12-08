import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.claudia.financas',
  appName: 'Financas Claudia',
  webDir: 'public',
  server: {
    // O APK não guarda as telas: a janela abre o painel publicado na Vercel a cada abertura.
    url: 'https://caderneta-claudia-nu.vercel.app/dashboard',
  },
};

export default config;
