'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Award,
  BarChart3,
  BookOpen,
  Globe2,
  ShieldCheck,
  Trophy,
  Users,
  Zap,
} from 'lucide-react';
import { Badge } from '../components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../components/ui/card';
import { heroHighlights } from '../lib/mock-data';

export default function HomePage() {
  return (
    <main className="relative overflow-hidden bg-slate-950 text-slate-50">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-96 bg-[radial-gradient(circle_at_top,_rgba(59,130,246,0.18),transparent_30%),radial-gradient(circle_at_center_right,_rgba(168,85,247,0.16),transparent_25%)] blur-3xl" />

      <section className="relative mx-auto grid min-h-[calc(100vh-80px)] max-w-7xl gap-10 px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <div className="grid gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
          <div className="space-y-6">
            <Badge className="bg-sky-500/15 text-sky-200">NEP 2020 · Maharashtra AI Policy</Badge>
            <div className="space-y-4">
              <p className="text-sm uppercase tracking-[0.34em] text-sky-300">EduMitra AI</p>
              <h1 className="max-w-3xl text-5xl font-semibold leading-tight text-white sm:text-6xl">
                Future-ready AI education built for Maharashtra and NEP 2020.
              </h1>
              <p className="max-w-2xl text-base leading-8 text-slate-300 sm:text-lg">
                Unlock intelligent learning paths, faculty empowerment, and policy-ready dashboards across institutes, students and tutors.
              </p>
            </div>

            <div className="flex flex-col gap-4 sm:flex-row">
              <Link
                href="/dashboard/admin"
                className="inline-flex min-w-[180px] items-center justify-center rounded-full bg-sky-500 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-sky-500/20 transition hover:bg-sky-400"
              >
                Explore Platform
              </Link>
              <Link
                href="/ai-tutors"
                className="inline-flex min-w-[180px] items-center justify-center rounded-full border border-slate-700 bg-white/10 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/15"
              >
                View AI Tutors
              </Link>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-3xl border border-white/10 bg-white/5 p-6">
                <p className="text-sm uppercase tracking-[0.3em] text-slate-400">Live learners</p>
                <p className="mt-3 text-3xl font-semibold text-white">4,200+</p>
              </div>
              <div className="rounded-3xl border border-white/10 bg-white/5 p-6">
                <p className="text-sm uppercase tracking-[0.3em] text-slate-400">Institutes ready</p>
                <p className="mt-3 text-3xl font-semibold text-white">82+</p>
              </div>
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: 'easeOut' }}
            className="rounded-[3rem] border border-white/10 bg-slate-950/95 p-8 shadow-[0_40px_120px_rgba(15,23,42,0.35)] backdrop-blur-xl"
          >
            <div className="flex items-center justify-between gap-4 rounded-3xl bg-gradient-to-r from-sky-500/20 via-slate-950/20 to-purple-500/15 p-5 text-white">
              <div>
                <p className="text-xs uppercase tracking-[0.32em] text-sky-200">Launch</p>
                <h2 className="mt-2 text-3xl font-semibold">EduMitra AI</h2>
              </div>
              <div className="grid place-items-center rounded-3xl bg-white/10 p-4">
                <Zap className="h-6 w-6 text-sky-300" />
              </div>
            </div>
            <div className="mt-8 space-y-4">
              {[
                'AI tutor workflows for NEP-aligned learning',
                'Policy-ready analytics for Maharashtra education',
                'Smart coordination for students, faculty and institutes',
              ].map((item) => (
                <div key={item} className="rounded-3xl border border-white/10 bg-slate-950/80 p-5">
                  <p className="text-sm text-slate-300">{item}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="grid gap-6 lg:grid-cols-3">
          {[
            {
              icon: ShieldCheck,
              title: 'Safe governance',
              description: 'Maintain Maharashtra AI Policy compliance with transparent dashboards and audit-ready reporting.',
            },
            {
              icon: BookOpen,
              title: 'NEP-driven learning',
              description: 'Support holistic skill development through competency-based AI pathways and micro-credential tracking.',
            },
            {
              icon: Globe2,
              title: 'Multilingual reach',
              description: 'Engage learners in English and Marathi with smart content support and localised experiences.',
            },
          ].map((item) => (
            <Card key={item.title} className="bg-slate-900/85 border-white/10">
              <CardHeader>
                <div className="flex h-12 w-12 items-center justify-center rounded-3xl bg-sky-500/15 text-sky-300">
                  <item.icon className="h-6 w-6" />
                </div>
                <CardTitle className="mt-6 text-white">{item.title}</CardTitle>
              </CardHeader>
              <CardDescription className="mt-2 text-slate-300">{item.description}</CardDescription>
            </Card>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="grid gap-16 lg:grid-cols-[1fr_0.9fr] lg:items-center">
          <div className="space-y-6">
            <Badge className="bg-white/10 text-white">AI + NEP 2020</Badge>
            <h2 className="text-4xl font-semibold text-white sm:text-5xl">Blend AI learning with policy-led education goals.</h2>
            <p className="max-w-xl text-slate-300">
              EduMitra AI maps student growth and faculty support to NEP outcomes while keeping each institute aligned with Maharashtra’s AI strategy.
            </p>
            <div className="space-y-4">
              {[
                'Adaptive assessments that capture competency levels.',
                'Teacher dashboards that close gaps with AI-led recommendations.',
                'Policy analytics for measurable, future-ready outcomes.',
              ].map((item) => (
                <div key={item} className="flex gap-4 rounded-3xl border border-white/10 bg-white/5 p-5">
                  <div className="mt-1 text-sky-300">•</div>
                  <p className="text-slate-300">{item}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="rounded-[2.5rem] border border-white/10 bg-slate-900/90 p-8 shadow-[0_40px_80px_rgba(15,23,42,0.35)]">
              <p className="text-sm uppercase tracking-[0.3em] text-slate-400">AI Insight</p>
              <p className="mt-4 text-3xl font-semibold text-white">Personalised course recommendations</p>
              <p className="mt-4 text-slate-300">Each learner receives a customised curriculum path rooted in NEP competency outcomes and regional syllabus alignment.</p>
            </div>
            <div className="rounded-[2.5rem] border border-white/10 bg-slate-900/90 p-8 shadow-[0_40px_80px_rgba(15,23,42,0.35)]">
              <p className="text-sm uppercase tracking-[0.3em] text-slate-400">Policy-ready</p>
              <p className="mt-4 text-3xl font-semibold text-white">Real-time compliance monitoring</p>
              <p className="mt-4 text-slate-300">Administrators view instant policy health signals, institute readiness and AI oversight in one place.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <div className="space-y-6">
            <Badge className="bg-white/10 text-white">Multi-language learning</Badge>
            <h2 className="text-4xl font-semibold text-white sm:text-5xl">Engage more learners in Marathi and English.</h2>
            <p className="max-w-xl text-slate-300">
              Create accessible learning ecosystems with bilingual AI tutors, localised resources, and simple campus-wide adoption for every learner.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {[
              { title: 'Marathi-first courseware', description: 'Regional content for local learners with AI glossaries and context-aware support.' },
              { title: 'English readiness mode', description: 'Language scaffolding so students transition confidently across subjects.' },
              { title: 'Teacher collaboration', description: 'Faculty share resources and insights across language preferences.' },
              { title: 'Policy aligned materials', description: 'NEP-compatible lesson plans for both state and national standards.' },
            ].map((item) => (
              <Card key={item.title} className="bg-slate-900/85 border-white/10">
                <CardHeader>
                  <CardTitle className="text-white">{item.title}</CardTitle>
                </CardHeader>
                <CardDescription className="text-slate-300">{item.description}</CardDescription>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-3">
          {[
            { title: 'Administration', value: 'Governance tools for AI policy', icon: BarChart3 },
            { title: 'Faculty', value: 'Mentor workflow and classroom insights', icon: Users },
            { title: 'Students', value: 'Personal learning path analytics', icon: Award },
          ].map((item) => (
            <Card key={item.title} className="bg-slate-900/90 border-white/10">
              <CardHeader>
                <div className="flex h-12 w-12 items-center justify-center rounded-3xl bg-sky-500/10 text-sky-300">
                  <item.icon className="h-5 w-5" />
                </div>
                <CardTitle className="mt-6 text-white">{item.title}</CardTitle>
              </CardHeader>
              <CardDescription className="text-slate-300">{item.value}</CardDescription>
              <CardContent className="mt-6 space-y-4">
                <div className="rounded-3xl border border-white/10 bg-white/5 p-4">
                  <p className="text-sm text-slate-300">Realtime scores &amp; monitoring</p>
                </div>
                <div className="rounded-3xl border border-white/10 bg-white/5 p-4">
                  <p className="text-sm text-slate-300">Actionable intelligence with one click</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-3">
          {[
            {
              quote: 'EduMitra AI is the first platform that lets our teachers seamlessly align lessons with NEP goals while giving students personalised AI guidance.',
              name: 'Dr. Meena Patil',
              title: 'Principal, Pune Learning Hub',
            },
            {
              quote: 'The bilingual learning experience helped our entire campus adopt AI-enabled mentoring faster than we expected.',
              name: 'Mr. Rohan Deshmukh',
              title: 'Faculty Lead, Nashik Skills Academy',
            },
            {
              quote: 'The dashboard makes policy compliance visible and simple, which is a big win for Maharashtra institutes.',
              name: 'Ms. Aarti Kulkarni',
              title: 'District Education Officer',
            },
          ].map((item) => (
            <Card key={item.name} className="bg-slate-900/90 border-white/10">
              <CardContent>
                <p className="text-lg leading-8 text-slate-100">“{item.quote}”</p>
              </CardContent>
              <CardHeader className="mt-8 border-t border-white/10 pt-6">
                <CardTitle className="text-white">{item.name}</CardTitle>
                <CardDescription className="text-slate-400">{item.title}</CardDescription>
              </CardHeader>
            </Card>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="rounded-[3rem] border border-white/10 bg-gradient-to-r from-slate-900/95 via-slate-950/85 to-slate-900/95 p-10 shadow-[0_40px_120px_rgba(15,23,42,0.35)]">
          <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
            <div className="space-y-6">
              <p className="text-sm uppercase tracking-[0.34em] text-sky-300">Start your journey</p>
              <h2 className="text-4xl font-semibold text-white sm:text-5xl">Bring AI, policy and learning into one premium experience.</h2>
              <p className="max-w-xl text-slate-300">
                Launch EduMitra AI in your institution and empower every stakeholder with data-led decisions, student success and future-ready skills.
              </p>
            </div>
            <div className="flex flex-wrap gap-4">
              <Link
                href="/dashboard/admin"
                className="inline-flex min-w-[180px] items-center justify-center rounded-full bg-sky-500 px-6 py-3 text-sm font-semibold text-slate-950 transition hover:bg-sky-400"
              >
                Request Demo
              </Link>
              <Link
                href="/ai-tutors"
                className="inline-flex min-w-[180px] items-center justify-center rounded-full border border-white/10 bg-white/5 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
              >
                Explore AI Tutors
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:px-8">
        <div className="grid gap-10 xl:grid-cols-[1.4fr_0.6fr]">
          <div className="space-y-8 rounded-[3rem] border border-white/10 bg-slate-900/90 p-10 shadow-[0_40px_120px_rgba(15,23,42,0.35)]">
            <div className="grid gap-6 sm:grid-cols-3">
              {[
                { label: 'Institutes onboarded', value: '82+' },
                { label: 'AI sessions monthly', value: '14.2K' },
                { label: 'Learners supported', value: '4,200+' },
              ].map((stat) => (
                <div key={stat.label} className="rounded-3xl bg-white/5 p-6">
                  <p className="text-3xl font-semibold text-white">{stat.value}</p>
                  <p className="mt-2 text-sm text-slate-400">{stat.label}</p>
                </div>
              ))}
            </div>
            <div className="rounded-[2rem] border border-white/10 bg-white/5 p-8">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <p className="text-sm uppercase tracking-[0.3em] text-slate-400">Growth</p>
                  <p className="mt-3 text-3xl font-semibold text-white">92% adoption potential</p>
                </div>
                <Trophy className="h-10 w-10 text-sky-300" />
              </div>
              <p className="mt-6 text-slate-300">Deliver premium learning experiences with fast onboarding, intelligent support and measurable NEP outcomes.</p>
            </div>
          </div>
          <div className="rounded-[3rem] border border-white/10 bg-slate-900/90 p-10 shadow-[0_40px_120px_rgba(15,23,42,0.35)]">
            <p className="text-sm uppercase tracking-[0.3em] text-slate-400">Trusted by</p>
            <div className="mt-8 grid gap-4 text-slate-300 sm:grid-cols-2">
              {['Pune Learning Hub', 'Nashik Skills Academy', 'Mumbai Growth Lab', 'State Education Board'].map((name) => (
                <div key={name} className="rounded-3xl border border-white/10 bg-white/5 p-4">
                  {name}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <footer className="border-t border-white/10 bg-slate-950/95 px-4 py-10 text-slate-400 sm:px-6 lg:px-8">
        <div className="mx-auto flex max-w-7xl flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.34em] text-slate-300">EduMitra AI</p>
            <p className="mt-2 max-w-md text-sm">Premium AI education ecosystem built for Maharashtra’s NEP 2020 and future-ready learning.</p>
          </div>
          <div className="flex flex-wrap gap-4 text-sm text-slate-400">
            <Link href="/dashboard/admin" className="transition hover:text-white">
              Administration
            </Link>
            <Link href="/dashboard/faculty" className="transition hover:text-white">
              Faculty
            </Link>
            <Link href="/dashboard/student" className="transition hover:text-white">
              Students
            </Link>
            <Link href="/ai-tutors" className="transition hover:text-white">
              AI Tutors
            </Link>
          </div>
        </div>
      </footer>
    </main>
  );
}
// 'use client';


// import { useTranslations } from 'next-intl';

