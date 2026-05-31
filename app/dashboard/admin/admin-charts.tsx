'use client';

import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Legend,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { Bell, Trophy } from 'lucide-react';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '../../../components/ui/card';
import {
  adminAnalytics,
  attendanceData,
  departments,
  facultyPerformance,
  nepReadiness,
  notifications,
} from '../../../lib/mock-data';

const nepColors = ['#38bdf8', '#818cf8', '#7c3aed', '#0ea5e9'];

export default function AdminDashboardCharts() {
  return (
    <>
      <div className="grid gap-6 xl:grid-cols-[1.7fr_0.9fr]">
        <Card className="overflow-hidden bg-white/90 dark:bg-slate-950/90">
          <CardHeader>
            <CardTitle>Attendance overview</CardTitle>
            <CardDescription>Daily student presence with AI projections and attendance stability.</CardDescription>
          </CardHeader>
          <CardContent className="h-[360px]">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={attendanceData} margin={{ top: 10, right: 10, left: -10, bottom: 0 }}>
                <defs>
                  <linearGradient id="attendanceGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#38bdf8" stopOpacity={0.35} />
                    <stop offset="100%" stopColor="#38bdf8" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="4 4" stroke="#e2e8f0" vertical={false} />
                <XAxis dataKey="name" tickLine={false} tick={{ fill: '#94a3b8', fontSize: 12 }} axisLine={false} />
                <YAxis tickLine={false} axisLine={false} tick={{ fill: '#94a3b8', fontSize: 12 }} />
                <Tooltip contentStyle={{ borderRadius: 16, borderColor: '#cbd5e1' }} />
                <Area type="monotone" dataKey="present" stroke="#38bdf8" strokeWidth={3} fill="url(#attendanceGradient)" />
                <Area type="monotone" dataKey="absent" stroke="#818cf8" strokeWidth={3} fillOpacity={0} />
              </AreaChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <div className="space-y-6">
          <Card className="bg-white/90 dark:bg-slate-950/90">
            <CardHeader>
              <CardTitle>Notifications</CardTitle>
              <CardDescription>Latest alerts for HODs, principals, and office admins.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {notifications.map((item) => (
                <div key={item.title} className="rounded-3xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-900">
                  <div className="flex items-center justify-between gap-3">
                    <div>
                      <p className="font-semibold text-slate-950 dark:text-white">{item.title}</p>
                      <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">{item.time}</p>
                    </div>
                    <Bell className="h-5 w-5 text-sky-500" />
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>

          <Card className="bg-white/90 dark:bg-slate-950/90">
            <CardHeader>
              <CardTitle>Department overview</CardTitle>
              <CardDescription>Snapshot of faculty and performance by department.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {departments.map((dept) => (
                <div key={dept.name} className="rounded-3xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-900">
                  <div className="flex items-center justify-between gap-4">
                    <div>
                      <p className="font-semibold text-slate-950 dark:text-white">{dept.name}</p>
                      <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">{dept.facultyCount} faculty members</p>
                    </div>
                    <span className="rounded-full bg-slate-200 px-3 py-1 text-xs font-semibold text-slate-700 dark:bg-slate-800 dark:text-slate-200">
                      {dept.performance}
                    </span>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-[1.4fr_0.9fr]">
        <Card className="bg-white/90 dark:bg-slate-950/90">
          <CardHeader>
            <CardTitle>Faculty performance</CardTitle>
            <CardDescription>Monthly quality score and evaluation trends.</CardDescription>
          </CardHeader>
          <CardContent className="h-[360px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={facultyPerformance} margin={{ top: 20, right: 16, left: 0, bottom: 0 }}>
                <CartesianGrid strokeDasharray="4 4" stroke="#e2e8f0" vertical={false} />
                <XAxis dataKey="month" tickLine={false} axisLine={false} tick={{ fill: '#94a3b8', fontSize: 12 }} />
                <YAxis tickLine={false} axisLine={false} tick={{ fill: '#94a3b8', fontSize: 12 }} domain={[70, 100]} />
                <Tooltip contentStyle={{ borderRadius: 16, borderColor: '#cbd5e1' }} />
                <Bar dataKey="score" fill="#8b5cf6" radius={[12, 12, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card className="bg-white/90 dark:bg-slate-950/90">
          <CardHeader>
            <CardTitle>NEP readiness</CardTitle>
            <CardDescription>Core readiness focus areas across departments.</CardDescription>
          </CardHeader>
          <CardContent className="h-[360px]">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={nepReadiness} dataKey="value" nameKey="name" innerRadius={60} outerRadius={100} paddingAngle={4} cornerRadius={12}>
                  {nepReadiness.map((entry, index) => (
                    <Cell key={entry.name} fill={nepColors[index % nepColors.length]} />
                  ))}
                </Pie>
                <Legend verticalAlign="bottom" height={36} iconType="circle" wrapperStyle={{ color: '#94a3b8' }} />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {adminAnalytics.map((item) => (
          <Card key={item.label} className="bg-white/90 dark:bg-slate-950/90">
            <CardHeader>
              <CardTitle>{item.value}</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-slate-600 dark:text-slate-400">{item.label}</p>
              <p className="mt-3 text-sm text-slate-500 dark:text-slate-500">{item.highlight}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-[1.35fr_0.85fr]">
        <Card className="bg-white/90 dark:bg-slate-950/90">
          <CardHeader>
            <CardTitle>AI insights</CardTitle>
            <CardDescription>Actionable recommendations for principals and HODs.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {[
              'Recommend targeted mentorship sessions for at-risk learners.',
              'Identify top-performing faculty for cross-department collaboration.',
              'Highlight NEP skill gaps and policy compliance actions.',
            ].map((insight) => (
              <div key={insight} className="rounded-3xl border border-slate-200 bg-slate-50 p-5 dark:border-slate-800 dark:bg-slate-900">
                <div className="flex items-center gap-3">
                  <Trophy className="h-5 w-5 text-sky-500" />
                  <p className="text-sm text-slate-700 dark:text-slate-200">{insight}</p>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        <Card className="bg-white/90 dark:bg-slate-950/90">
          <CardHeader>
            <CardTitle>Department snapshot</CardTitle>
            <CardDescription>Quick summary of active departments and resource needs.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {departments.map((dept) => (
              <div key={dept.name} className="rounded-3xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-900">
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <p className="font-semibold text-slate-950 dark:text-white">{dept.name}</p>
                    <p className="text-sm text-slate-500 dark:text-slate-400">{dept.facultyCount} faculty</p>
                  </div>
                  <span className="rounded-full bg-slate-200 px-3 py-1 text-xs font-semibold text-slate-700 dark:bg-slate-800 dark:text-slate-200">{dept.performance}</span>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </>
  );
}
