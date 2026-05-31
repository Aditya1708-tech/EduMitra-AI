// import { NextIntlClientProvider } from 'next-intl';
// import { Navbar } from '../../components/shared/navbar';
// import type { ReactNode } from 'react';

// interface LocaleLayoutProps {
//   children: ReactNode;
//   params: Promise<{ locale: string }>;
// }

// export const dynamicParams = false;

// export async function generateStaticParams() {
//   return [
//     { locale: 'en' },
//     { locale: 'hi' },
//     { locale: 'mr' },
//   ];
// }

// export default async function LocaleLayout({ children, params }: LocaleLayoutProps) {
//   const { locale } = await params;
//   let messages;

//   try {
//     messages = (await import(`../../locales/${locale}.json`)).default;
//   } catch {
//     messages = (await import('../../locales/en.json')).default;
//   }

//   return (
//     <NextIntlClientProvider locale={locale} messages={messages}>
//       <Navbar />
//       <main className="pt-20">
//         {children}
//       </main>
//     </NextIntlClientProvider>
//   );
// }
