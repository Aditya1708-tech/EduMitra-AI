const config = {
  locales: ['en', 'hi', 'mr'],
  defaultLocale: 'en',
  messages: {
    en: () => import('./locales/en.json').then(m => m.default),
    hi: () => import('./locales/hi.json').then(m => m.default),
    mr: () => import('./locales/mr.json').then(m => m.default),
  },
};

export default config;
