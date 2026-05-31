import Link from 'next/link';
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/card';
import { Badge } from '../../components/ui/badge';

export default function DashboardHomePage() {
  return (
    <div className="space-y-8">
      <div className="rounded-3xl border border-slate-200 bg-white/90 p-8 shadow-soft dark:border-slate-800 dark:bg-slate-900/90">
        <Badge>Dashboard hub</Badge>
        <h1 className="mt-4 text-3xl font-semibold text-slate-950 dark:text-slate-50">Choose your dashboard experience.</h1>
        <p className="mt-3 max-w-2xl text-slate-600 dark:text-slate-300">
          Admin, faculty and student workflows built to scale with data, AI tutoring, and NEP-focused planning.
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {[
          { title: 'Administration', description: 'Policy dashboards, approvals, and institutional analytics.', href: '/dashboard/admin' },
          { title: 'Faculty', description: 'Teaching plans, mentorship flow and classroom intelligence.', href: '/dashboard/faculty' },
          { title: 'Student', description: 'Learning progress, badges and AI-powered learning paths.', href: '/dashboard/student' },
        ].map((card) => (
          <Card key={card.title}>
            <CardHeader>
              <CardTitle>{card.title}</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-slate-600 dark:text-slate-400">{card.description}</p>
              <Link href={card.href} className="mt-6 inline-flex rounded-full bg-slate-950 px-4 py-2 text-sm font-semibold text-white transition hover:bg-slate-800 dark:bg-slate-200 dark:text-slate-950 dark:hover:bg-slate-100">
                Open view
              </Link>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
