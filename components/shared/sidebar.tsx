import Link from 'next/link';
import { Activity, School2, UserCog2, Users, Zap } from 'lucide-react';

const navItems = [
  { href: '/dashboard/admin', label: 'Admin', icon: UserCog2 },
  { href: '/dashboard/faculty', label: 'Faculty', icon: Users },
  { href: '/dashboard/student', label: 'Student', icon: School2 },
  { href: '/ai-tutors', label: 'AI Tutors', icon: Zap },
  { href: '/coaching-institutes', label: 'Coaching', icon: Activity },
  { href: '/resource-person', label: 'Resource Person', icon: Activity },
];

export function Sidebar() {
  return (
    <nav className="space-y-2">
      <div className="mb-6 rounded-3xl bg-slate-950 px-5 py-4 text-slate-50 shadow-soft dark:bg-slate-800">
        <p className="text-xs uppercase tracking-[0.24em] text-slate-400">Campus AI hub</p>
        <p className="mt-2 text-sm text-slate-200">NEP 2020 ready.</p>
      </div>
      {navItems.map((item) => {
        const Icon = item.icon;
        return (
          <Link
            key={item.href}
            href={item.href}
            className="flex items-center gap-3 rounded-3xl border border-slate-200 bg-white/90 px-4 py-3 text-sm font-medium text-slate-700 transition hover:border-slate-300 hover:bg-slate-100 dark:border-slate-800 dark:bg-slate-900/90 dark:text-slate-100 dark:hover:bg-slate-800"
          >
            <Icon className="h-5 w-5" />
            {item.label}
          </Link>
        );
      })}
    </nav>
  );
}
