// 'use client';

// import { useState } from 'react';
// import { useLocale } from 'next-intl';
// import { usePathname, useRouter } from 'next/navigation';
// import { ChevronDown } from 'lucide-react';
// import { AnimatePresence, motion } from 'framer-motion';
// import { useTranslations } from 'next-intl';

// const languages = [
//   { code: 'en', labelKey: 'english' },
//   { code: 'hi', labelKey: 'hindi' },
//   { code: 'mr', labelKey: 'marathi' },
// ];

// export function LanguageSwitcher() {
//   const [open, setOpen] = useState(false);
//   const locale = useLocale();
//   const router = useRouter();
//   const pathname = usePathname();
//   const t = useTranslations('language');

//   const selected = languages.find((language) => language.code === locale) ?? languages[0];

//   const handleLanguageChange = (languageCode: string) => {
//     const segments = pathname.split('/').filter(Boolean);
//     const currentLocale = ['en', 'hi', 'mr'].includes(segments[0]) ? segments[0] : null;
//     const remainingPath = currentLocale ? segments.slice(1).join('/') : '';
//     const nextPath = remainingPath ? `/${languageCode}/${remainingPath}` : `/${languageCode}`;
//     router.push(nextPath);
//     setOpen(false);
//   };

//   return (
//     <div className="relative inline-flex items-center">
//       <button
//         type="button"
//         onClick={() => setOpen((state) => !state)}
//         className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-slate-950/95 px-4 py-2 text-sm font-medium text-white transition hover:border-slate-300 hover:bg-slate-800 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
//       >
//         <span>{t(selected.labelKey)}</span>
//         <ChevronDown className="h-4 w-4" />
//       </button>

//       <AnimatePresence>
//         {open ? (
//           <motion.div
//             initial={{ opacity: 0, y: -8 }}
//             animate={{ opacity: 1, y: 0 }}
//             exit={{ opacity: 0, y: -8 }}
//             className="absolute right-0 top-full z-20 mt-2 w-44 overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-xl dark:border-slate-700 dark:bg-slate-900"
//           >
//             <div className="flex flex-col">
//               {languages.map((language) => (
//                 <button
//                   key={language.code}
//                   type="button"
//                   onClick={() => handleLanguageChange(language.code)}
//                   className="w-full px-4 py-3 text-left text-sm text-slate-700 transition hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-800"
//                 >
//                   {t(language.labelKey as keyof typeof t)}
//                 </button>
//               ))}
//             </div>
//           </motion.div>
//         ) : null}
//       </AnimatePresence>
//     </div>
//   );
// }
