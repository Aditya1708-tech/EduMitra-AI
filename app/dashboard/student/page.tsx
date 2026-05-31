"use client";

import { motion } from 'framer-motion';
import { Area, AreaChart, Bar, BarChart, CartesianGrid, Cell, Line, LineChart, Pie, PieChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import { Award, BookOpen, Calendar, CheckCircle2, MessageCircle, Sparkles, TrendingUp, Zap } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '../../../components/ui/card';
import { dashboardStats } from '../../../lib/mock-data';

const recommendationCards = [
  {
    title: 'AI Career Launchpad',
    description: 'A personalized blend of AI fundamentals, data storytelling, and project-based labs.',
    progress: 78,
    tag: 'Recommended',
  },
  {
    title: 'Skill Boost: Data Analytics',
    description: 'Focused analytics path with visual dashboards and growth metrics.',
    progress: 42,
    tag: 'High impact',
  },
  {
    title: 'Creative Coding Sprint',
    description: 'Interactive practice with Python, ML models and gamified challenges.',
    progress: 54,
    tag: 'New',
  },
];

const learningTrend = [
  { week: 'Week 1', progress: 55 },
  { week: 'Week 2', progress: 62 },
  { week: 'Week 3', progress: 71 },
  { week: 'Week 4', progress: 78 },
  { week: 'Week 5', progress: 84 },
  { week: 'Week 6', progress: 90 },
];

const roadmapItems = [
  { title: 'AI Foundations', status: 'Completed', value: 100 },
  { title: 'Advanced Analytics', status: 'In progress', value: 60 },
  { title: 'Capstone Project', status: 'Next', value: 20 },
  { title: 'Soft Skills Sprint', status: 'Planned', value: 0 },
];

const certificates = [
  { label: 'AI Literacy', issuer: 'EduMitra', date: 'Apr 2026', progress: 100 },
  { label: 'Data Storytelling', issuer: 'AI Labs', date: 'May 2026', progress: 82 },
  { label: 'Ethical Tech', issuer: 'SkillHub', date: 'Expected', progress: 55 },
];

const resources = [
  { title: 'Learning journal', type: 'Note', updated: 'Today' },
  { title: 'AI career guide', type: 'Resource', updated: '2d ago' },
  { title: 'Mentor checklist', type: 'Note', updated: '1w ago' },
];

const upcomingClasses = [
  { title: 'Applied Machine Learning', time: 'Tomorrow • 10:00 AM', coach: 'Ms. Neha Joshi' },
  { title: 'NEP-Aligned Pedagogy', time: 'Thu • 2:30 PM', coach: 'Mr. Sameer Patil' },
  { title: 'Project Sprint Review', time: 'Fri • 11:00 AM', coach: 'Dr. Riya Sharma' },
];

const quizCards = [
  { title: 'AI Foundations Quiz', score: '91%', status: 'Excellent', badge: '10 XP' },
  { title: 'Ethics & Impact', score: '78%', status: 'Review', badge: '5 XP' },
];

const analyticsCards = [
  { label: 'Focus streak', value: '12 days' },
  { label: 'Concept mastery', value: '89%' },
  { label: 'Peer rating', value: '4.8 / 5' },
];

const pieData = [
  { name: 'Study', value: 45 },
  { name: 'Practice', value: 32 },
  { name: 'Revision', value: 23 },
];

const pieColors = ['#0f172a', '#475569', '#94a3b8'];

export default function StudentDashboardPage() {
  return (
    <div className="space-y-6">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="grid gap-6 xl:grid-cols-[1.45fr_0.95fr]"
      >
        <Card className="overflow-hidden">
          <div className="absolute right-0 top-0 h-36 w-36 rounded-full bg-gradient-to-br from-slate-900/10 to-slate-400/5 blur-3xl" />
          <CardHeader>
            <p className="text-sm uppercase tracking-[0.3em] text-slate-500">Student Dashboard</p>
            <CardTitle className="mt-2 text-3xl">Welcome back, Aisha</CardTitle>
            <p className="mt-4 max-w-2xl text-slate-600 dark:text-slate-400">
              Your AI learning hub brings together course planning, progress analytics, gamified goals, and mentor-guided support in one premium space.
            </p>
          </CardHeader>

          <CardContent>
            <div className="grid gap-4 sm:grid-cols-3">
              {dashboardStats.student.map((item) => (
                <div key={item.label} className="rounded-3xl border border-slate-200 bg-slate-50 p-4 text-center shadow-sm dark:border-slate-800 dark:bg-slate-950/70">
                  <p className="text-3xl font-semibold text-slate-950 dark:text-slate-50">{item.value}</p>
                  <p className="mt-1 text-sm uppercase tracking-[0.2em] text-slate-500 dark:text-slate-400">{item.label}</p>
                </div>
              ))}
            </div>

            <div className="mt-6 grid gap-4 sm:grid-cols-3">
              <div className="rounded-3xl bg-slate-950 p-5 text-white shadow-soft">
                <p className="text-sm uppercase tracking-[0.2em] text-slate-400">Level</p>
                <p className="mt-3 text-2xl font-semibold">Rising Pro</p>
                <p className="mt-2 text-sm text-slate-300">Badge streak +5</p>
              </div>
              <div className="rounded-3xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900/90">
                <p className="text-sm uppercase tracking-[0.2em] text-slate-500 dark:text-slate-400">XP</p>
                <p className="mt-3 text-2xl font-semibold">4,820</p>
                <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">Next milestone 320 XP</p>
              </div>
              <div className="rounded-3xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900/90">
                <p className="text-sm uppercase tracking-[0.2em] text-slate-500 dark:text-slate-400">Focus</p>
                <p className="mt-3 text-2xl font-semibold">8h</p>
                <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">This week</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.1 }}
          className="space-y-5"
        >
          <Card>
            <CardHeader>
              <p className="text-sm uppercase tracking-[0.3em] text-slate-500">AI Coach</p>
              <CardTitle className="mt-2">Chat with your learning assistant</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4 rounded-3xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-950/70">
                <div className="space-y-3">
                  <div className="rounded-3xl bg-slate-950 px-4 py-3 text-slate-50 shadow-sm">
                    <p className="text-sm font-medium">Aisha, your next AI quiz is ready. Want a quick review session?</p>
                  </div>
                  <div className="rounded-3xl bg-white px-4 py-3 text-slate-800 shadow-sm dark:bg-slate-900 dark:text-slate-100">
                    <p className="text-sm">Yes! Let me finish earlier topics first and suggest practice questions.</p>
                  </div>
                </div>
                <div className="space-y-3 rounded-3xl bg-slate-950/90 p-4 text-slate-100">
                  <p className="text-xs uppercase tracking-[0.3em] text-slate-400">Assistant tip</p>
                  <p className="text-sm">Finish your data analytics module before Friday to unlock the capstone challenge and bonus XP.</p>
                </div>
              </div>
              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                <button className="rounded-full bg-slate-950 px-4 py-2 text-sm font-semibold text-white transition hover:bg-slate-800">Review plan</button>
                <button className="rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-950 transition hover:bg-slate-slate-100 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-100 dark:hover:bg-slate-800">Ask AI tutor</button>
              </div>
            </CardContent>
          </Card>

          <Card className="overflow-hidden">
            <CardHeader>
              <p className="text-sm uppercase tracking-[0.3em] text-slate-500">Skill snapshot</p>
              <CardTitle className="mt-2">Active learning streak</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center justify-between gap-4 rounded-3xl bg-gradient-to-r from-slate-950 to-slate-700 p-6 text-white">
                <div>
                  <p className="text-5xl font-semibold">12</p>
                  <p className="mt-2 text-sm text-slate-300">days in a row</p>
                </div>
                <div className="grid gap-2 rounded-3xl bg-slate-900/80 p-4 text-right">
                  <p className="text-sm uppercase text-slate-400">Badges earned</p>
                  <p className="text-2xl font-semibold">5</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, delay: 0.15 }}
        className="grid gap-6 sm:grid-cols-2 xl:grid-cols-4"
      >
        {dashboardStats.student.map((item) => (
          <motion.div key={item.label} whileHover={{ y: -4 }} className="rounded-3xl border border-slate-200 bg-white/95 p-5 shadow-soft transition dark:border-slate-800 dark:bg-slate-900/95">
            <div className="flex items-center justify-between gap-3">
              <div>
                <p className="text-xs uppercase tracking-[0.3em] text-slate-500">{item.label}</p>
                <p className="mt-3 text-3xl font-semibold">{item.value}</p>
              </div>
              <div className="rounded-2xl bg-slate-900 p-3 text-white dark:bg-slate-700">
                <TrendingUp className="h-5 w-5" />
              </div>
            </div>
            <p className="mt-4 text-sm text-slate-600 dark:text-slate-400">Progress stays strong across your learning goals with AI suggestions.</p>
          </motion.div>
        ))}
      </motion.div>

      <div className="grid gap-6 xl:grid-cols-[1.25fr_0.75fr]">
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="text-sm uppercase tracking-[0.3em] text-slate-500">AI Recommendations</p>
                <CardTitle className="mt-2">Courses curated for your growth</CardTitle>
              </div>
              <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-slate-600 dark:bg-slate-800 dark:text-slate-300">Adaptive</span>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recommendationCards.map((item) => (
                <motion.div key={item.title} whileHover={{ scale: 1.01 }} className="rounded-3xl border border-slate-200 bg-slate-50 p-5 dark:border-slate-800 dark:bg-slate-950/80">
                  <div className="flex items-center justify-between gap-4">
                    <div>
                      <p className="text-lg font-semibold text-slate-950 dark:text-slate-50">{item.title}</p>
                      <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">{item.description}</p>
                    </div>
                    <span className="rounded-full bg-slate-900 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-white dark:bg-slate-700">{item.tag}</span>
                  </div>
                  <div className="mt-4 rounded-full bg-slate-200 p-1 dark:bg-slate-800">
                    <div className="h-2 rounded-full bg-gradient-to-r from-slate-950 via-slate-700 to-slate-600" style={{ width: `${item.progress}%` }} />
                  </div>
                  <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">{item.progress}% complete</p>
                </motion.div>
              ))}
            </div>
            <div className="mt-6 h-72 rounded-[2rem] bg-slate-950/95 p-4 text-white">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm uppercase tracking-[0.25em] text-slate-400">Performance</p>
                  <p className="mt-2 text-2xl font-semibold">Skill growth trend</p>
                </div>
                <div className="rounded-3xl bg-slate-800 px-4 py-2 text-sm text-slate-200">Weekly insight</div>
              </div>
              <div className="mt-6 h-[260px]">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={learningTrend} margin={{ top: 0, right: 0, left: 0, bottom: 0 }}>
                    <defs>
                      <linearGradient id="paintProgress" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#e2e8f0" stopOpacity={0.8} />
                        <stop offset="95%" stopColor="#e2e8f0" stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="#334155" vertical={false} />
                    <XAxis dataKey="week" axisLine={false} tickLine={false} tick={{ fill: '#cbd5e1' }} />
                    <YAxis axisLine={false} tickLine={false} tick={{ fill: '#cbd5e1' }} />
                    <Tooltip contentStyle={{ backgroundColor: '#0f172a', borderRadius: 16, border: 'none' }} wrapperStyle={{ outline: 'none' }} itemStyle={{ color: '#e2e8f0' }} labelStyle={{ color: '#94a3b8' }} />
                    <Area type="monotone" dataKey="progress" stroke="#e2e8f0" strokeWidth={3} fillOpacity={1} fill="url(#paintProgress)" />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <p className="text-sm uppercase tracking-[0.3em] text-slate-500">Roadmap + certificates</p>
            <CardTitle className="mt-2">Your learning map</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-5">
              {roadmapItems.map((item) => (
                <div key={item.title} className="space-y-3 rounded-3xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-950/70">
                  <div className="flex items-center justify-between gap-3">
                    <div>
                      <p className="font-semibold text-slate-950 dark:text-slate-50">{item.title}</p>
                      <p className="text-sm text-slate-500 dark:text-slate-400">{item.status}</p>
                    </div>
                    <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-slate-600 dark:bg-slate-800 dark:text-slate-300">{item.value}%</span>
                  </div>
                  <div className="h-2 overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800">
                    <div className="h-full rounded-full bg-gradient-to-r from-slate-950 via-slate-700 to-slate-600" style={{ width: `${item.value}%` }} />
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-6 rounded-[2rem] bg-slate-950/95 p-5 text-white">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs uppercase tracking-[0.25em] text-slate-400">Certificates</p>
                  <p className="mt-2 text-2xl font-semibold">Badge collection</p>
                </div>
                <Award className="h-6 w-6 text-slate-200" />
              </div>
              <div className="mt-5 space-y-4">
                {certificates.map((cert) => (
                  <div key={cert.label} className="rounded-3xl bg-slate-900/90 p-4">
                    <div className="flex items-center justify-between gap-4">
                      <div>
                        <p className="font-semibold text-white">{cert.label}</p>
                        <p className="mt-1 text-sm text-slate-400">{cert.issuer} • {cert.date}</p>
                      </div>
                      <span className="rounded-full bg-slate-800 px-3 py-1 text-xs uppercase tracking-[0.2em] text-slate-300">{cert.progress}%</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-6 xl:grid-cols-[1.2fr_0.8fr]">
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between gap-4">
                <div>
                  <p className="text-sm uppercase tracking-[0.3em] text-slate-500">Upcoming classes</p>
                  <CardTitle className="mt-2">Stay on schedule</CardTitle>
                </div>
                <button className="rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-900 transition hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-100 dark:hover:bg-slate-800">
                  View calendar
                </button>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {upcomingClasses.map((session) => (
                  <div key={session.title} className="rounded-3xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-950/70">
                    <div className="flex items-center justify-between gap-3">
                      <div>
                        <p className="font-semibold text-slate-950 dark:text-slate-50">{session.title}</p>
                        <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">{session.time}</p>
                      </div>
                      <span className="rounded-full bg-slate-900 px-3 py-1 text-xs font-semibold text-white dark:bg-slate-700">{session.coach}</span>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <p className="text-sm uppercase tracking-[0.3em] text-slate-500">Notes & resources</p>
              <CardTitle className="mt-2">Quick access</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {resources.map((item) => (
                  <div key={item.title} className="flex items-center justify-between gap-4 rounded-3xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-950/70">
                    <div>
                      <p className="font-semibold text-slate-950 dark:text-slate-50">{item.title}</p>
                      <p className="text-sm text-slate-500 dark:text-slate-400">{item.type}</p>
                    </div>
                    <p className="text-xs uppercase tracking-[0.2em] text-slate-500 dark:text-slate-400">{item.updated}</p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="space-y-6">
          <Card>
            <CardHeader>
              <p className="text-sm uppercase tracking-[0.3em] text-slate-500">AI quizzes</p>
              <CardTitle className="mt-2">Adaptive checkpoint</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {quizCards.map((quiz) => (
                  <motion.div key={quiz.title} whileHover={{ x: 4 }} className="rounded-3xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-950/70">
                    <div className="flex items-center justify-between gap-4">
                      <div>
                        <p className="font-semibold text-slate-950 dark:text-slate-50">{quiz.title}</p>
                        <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">{quiz.status}</p>
                      </div>
                      <span className="rounded-2xl bg-slate-900 px-3 py-1 text-sm font-semibold text-white dark:bg-slate-700">{quiz.badge}</span>
                    </div>
                    <div className="mt-4 flex items-center justify-between">
                      <div className="text-2xl font-semibold text-slate-950 dark:text-slate-100">{quiz.score}</div>
                      <button className="rounded-full bg-slate-950 px-4 py-2 text-sm font-semibold text-white transition hover:bg-slate-800 dark:bg-slate-200 dark:text-slate-950 dark:hover:bg-slate-100">Review</button>
                    </div>
                  </motion.div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <div className="flex items-center justify-between gap-4">
                <div>
                  <p className="text-sm uppercase tracking-[0.3em] text-slate-500">Learning analytics</p>
                  <CardTitle className="mt-2">Insights dashboard</CardTitle>
                </div>
                <div className="rounded-3xl bg-slate-50 px-3 py-2 text-xs uppercase tracking-[0.25em] text-slate-600 dark:bg-slate-900 dark:text-slate-300">Live</div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="grid gap-4">
                {analyticsCards.map((item) => (
                  <div key={item.label} className="rounded-3xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-950/70">
                    <p className="text-xs uppercase tracking-[0.25em] text-slate-500 dark:text-slate-400">{item.label}</p>
                    <p className="mt-2 text-2xl font-semibold text-slate-950 dark:text-slate-100">{item.value}</p>
                  </div>
                ))}
              </div>
              <div className="mt-4 h-64 rounded-[2rem] bg-slate-950/95 p-4 text-white">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm uppercase tracking-[0.25em] text-slate-400">Weekly allocation</p>
                    <p className="mt-2 text-lg font-semibold">Study / Practice / Review</p>
                  </div>
                  <Zap className="h-6 w-6 text-slate-200" />
                </div>
                <div className="mt-5 h-[220px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Tooltip contentStyle={{ backgroundColor: '#0f172a', borderRadius: 16, border: 'none' }} itemStyle={{ color: '#e2e8f0' }} labelStyle={{ color: '#94a3b8' }} />
                      <Pie data={pieData} innerRadius={56} outerRadius={92} dataKey="value" paddingAngle={3} stroke="transparent">
                        {pieData.map((entry, index) => (
                          <Cell key={entry.name} fill={pieColors[index % pieColors.length]} />
                        ))}
                      </Pie>
                    </PieChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
