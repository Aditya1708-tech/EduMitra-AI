import { getRequestConfig } from 'next-intl/server';

const locales = ['en', 'hi', 'mr'];
const defaultLocale = 'en';

export default getRequestConfig(async ({ locale, requestLocale }) => {
  const inferredLocale = locale ?? (await requestLocale) ?? defaultLocale;
  return {
    locale: locales.includes(inferredLocale) ? inferredLocale : defaultLocale,
  };
});
