import './globals.css';
import { ThemeProvider } from '../components/providers';
import type { Metadata } from 'next';
import {Navbar} from '../components/shared/navbar';

export const metadata: Metadata = {
  title: 'EduMitra AI',
  description: 'AI-powered education ecosystem aligned with NEP 2020 and Maharashtra AI Policy.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="min-h-screen bg-slate-950 text-slate-50">
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
          <div>
          {/* <div className="relative overflow-hidden">
            <div className="pointer-events-none absolute inset-x-0 top-0 h-96 bg-[radial-gradient(circle_at_top,_rgba(14,165,233,0.18),transparent_32%),radial-gradient(circle_at_bottom_right,_rgba(168,85,247,0.14),transparent_28%)] blur-3xl" /> */}
            <Navbar />

  <main className="pt-20">
    {children}
  </main>
          </div>
        </ThemeProvider>
      </body>
    </html>
  );
}