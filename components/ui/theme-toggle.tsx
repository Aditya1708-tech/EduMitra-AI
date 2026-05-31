'use client';

import { useTheme } from 'next-themes';
import { useEffect, useState } from 'react';
import { Moon, Sun } from 'lucide-react';
import { Button } from './button';

export function ThemeToggle() {
  const { theme, setTheme, resolvedTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return <Button className="bg-slate-100 text-slate-950 dark:bg-slate-800 dark:text-slate-100">...</Button>;
  }

  const isDark = (theme === 'dark' || resolvedTheme === 'dark');

  return (
    <Button onClick={() => setTheme(isDark ? 'light' : 'dark')} className="rounded-full px-3 py-2">
      {isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
      <span className="sr-only">Toggle theme</span>
    </Button>
  );
}
