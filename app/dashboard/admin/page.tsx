'use client';

import dynamic from 'next/dynamic';
import { motion } from 'framer-motion';
import { Bell, ClipboardList, LineChart, ShieldCheck, Trophy, Users } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '../../../components/ui/card';
import { dashboardStats } from '../../../lib/mock-data';

const AdminDashboardCharts = dynamic(() => import('./admin-charts'), {
  ssr: false,
  loading: () => (
    <div className="rounded-3xl border border-slate-200 bg-white/90 p-8 shadow-soft dark:border-slate-800 dark:bg-slate-900/90">
      Loading analytics...
    </div>
  ),
});

const nepColors = ['#38bdf8', '#818cf8', '#7c3aed', '#0ea5e9'];

export default function AdminDashboardPage() {
  return (
    <div className="space-y-8">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: 'easeOut' }}
        className="rounded-3xl border border-slate-200 bg-white/90 p-8 shadow-soft dark:border-slate-800 dark:bg-slate-900/90"
      >
        <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.3em] text-slate-500 dark:text-slate-400">Administration</p>
            <h1 className="mt-3 text-3xl font-semibold text-slate-950 dark:text-slate-50">Institution leadership dashboard</h1>
            <p className="mt-4 max-w-2xl text-slate-600 dark:text-slate-400">
              Monitor attendance, faculty performance, and NEP readiness across departments with AI insights and executive-grade reporting.
            </p>
          </div>
          <div className="inline-flex items-center gap-3 rounded-3xl bg-slate-100 px-5 py-3 text-slate-700 shadow-sm dark:bg-slate-800 dark:text-slate-100">
            <ShieldCheck className="h-5 w-5 text-sky-500" />
            <div>
              <p className="text-xs uppercase tracking-[0.3em] text-slate-500 dark:text-slate-400">AI insight rating</p>
              <p className="text-lg font-semibold">Premium</p>
            </div>
          </div>
        </div>
      </motion.div>

      <div className="grid gap-6 lg:grid-cols-3">
        {dashboardStats.admin.map((item) => (
          <Card key={item.label} className="bg-white/90 dark:bg-slate-950/90">
            <CardHeader>
              <CardTitle>{item.value}</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-slate-600 dark:text-slate-400">{item.label}</p>
              <p className="mt-3 text-sm text-slate-500 dark:text-slate-500">{item.label === 'AI tutor sessions' ? 'Includes adaptive learning engagements' : 'High quality institution metrics'}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      <AdminDashboardCharts />
    </div>
  );
}
