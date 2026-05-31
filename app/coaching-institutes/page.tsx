"use client";

import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { Award, BookOpen, CheckCircle2, Globe2, Heart, Star, TrendingUp } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/card';
import { Button } from '../../components/ui/button';

const institutes = [
  {
    name: 'Pune Knowledge Hub',
    category: 'AI Bootcamp',
    description: 'Live cohort-based AI courses with mentor-led sessions and project demos.',
    rating: 4.9,
    reviews: 214,
    courses: ['AI Foundations', 'Machine Learning Lab', 'Ethics in AI'],
    analytics: { completion: 86, enrollment: 920, liveClasses: 12 },
  },
  {
    name: 'Nashik Skill Campus',
    category: 'Data Analytics',
    description: 'Hands-on analytics track with dashboards, coding sprints, and exams.',
    rating: 4.8,
    reviews: 187,
    courses: ['Data Storytelling', 'Power BI Essentials', 'Python for Analytics'],
    analytics: { completion: 78, enrollment: 740, liveClasses: 9 },
  },
  {
    name: 'Mumbai Growth Lab',
    category: 'NEP Learning',
    description: 'Curriculum-ready institute for student-centric NEP transitions and mentoring.',
    rating: 4.7,
    reviews: 162,
    courses: ['NEP Foundation', 'Adaptive Pedagogy', 'Project Showcase'],
    analytics: { completion: 82, enrollment: 680, liveClasses: 10 },
  },
  {
    name: 'Nagpur Tech Academy',
    category: 'Coding & AI',
    description: 'Fast-track coding pathway plus AI integration for future-ready skill sets.',
    rating: 4.8,
    reviews: 198,
    courses: ['Fullstack AI', 'Algorithm Sprints', 'Capstone Projects'],
    analytics: { completion: 91, enrollment: 850, liveClasses: 14 },
  },
];

const tracks = [
  { title: 'Student Success', value: '92%', icon: CheckCircle2 },
  { title: 'Active Campus', value: '74 live classes', icon: Globe2 },
  { title: 'Top Rated', value: '4.8 average', icon: Star },
];

const featuredInstitutes = [
  {
    title: 'Top online preview',
    summary: 'Instantly preview course highlights and syllabus demos from the best institutes.',
  },
  {
    title: 'Smart enrollments',
    summary: 'Compare analytics, ratings, and live instructor availability before you enroll.',
  },
];

export default function CoachingInstitutesPage() {
  const [selectedCategory, setSelectedCategory] = useState('All');

  const categories = useMemo(
    () => ['All', ...Array.from(new Set(institutes.map((institute) => institute.category)))],
    [],
  );

  const filteredInstitutes = useMemo(
    () => (selectedCategory === 'All' ? institutes : institutes.filter((item) => item.category === selectedCategory)),
    [selectedCategory],
  );

  return (
    <main className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <section className="space-y-8">
        <div className="rounded-[2rem] border border-slate-200 bg-white/95 p-8 shadow-soft dark:border-slate-800 dark:bg-slate-950/90">
          <div className="grid gap-8 xl:grid-cols-[1.5fr_0.9fr]">
            <div className="space-y-6">
              <div className="inline-flex items-center gap-2 rounded-full bg-slate-100 px-4 py-2 text-sm font-semibold text-slate-700 dark:bg-slate-900 dark:text-slate-200">
                <Award className="h-4 w-4" />
                Coaching institute marketplace
              </div>
              <div>
                <p className="text-sm uppercase tracking-[0.3em] text-slate-500 dark:text-slate-400">Coaching Institutes</p>
                <h1 className="mt-4 max-w-3xl text-4xl font-semibold text-slate-950 dark:text-slate-50 sm:text-5xl">
                  Find the best coaching institutes and enroll in modern AI courses.
                </h1>
                <p className="mt-6 max-w-2xl text-base text-slate-600 dark:text-slate-400">
                  Browse featured institutes, preview online courses, compare ratings, and reserve seats through a modern learning marketplace.
                </p>
              </div>
              <div className="flex flex-wrap gap-3">
                {categories.map((category) => (
                  <button
                    key={category}
                    onClick={() => setSelectedCategory(category)}
                    className={`rounded-full px-4 py-2 text-sm font-semibold transition ${
                      selectedCategory === category
                        ? 'bg-slate-950 text-white shadow-soft dark:bg-slate-50 dark:text-slate-950'
                        : 'border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800'
                    }`}
                  >
                    {category}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-5 rounded-[1.7rem] border border-slate-200 bg-slate-950 p-6 text-white shadow-soft dark:border-slate-800 dark:bg-slate-900/95">
              <p className="text-sm uppercase tracking-[0.3em] text-slate-400">Featured insights</p>
              {featuredInstitutes.map((item) => (
                <div key={item.title} className="rounded-3xl bg-slate-900/90 p-5">
                  <p className="text-xs uppercase tracking-[0.3em] text-slate-400">{item.title}</p>
                  <p className="mt-3 text-lg font-semibold text-white">{item.summary}</p>
                </div>
              ))}
              <div className="grid gap-4 sm:grid-cols-3">
                {tracks.map((track) => {
                  const Icon = track.icon;
                  return (
                    <div key={track.title} className="rounded-3xl bg-slate-900/90 p-4">
                      <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-slate-700 text-white">
                        <Icon className="h-5 w-5" />
                      </div>
                      <p className="mt-4 text-sm uppercase tracking-[0.25em] text-slate-400">{track.title}</p>
                      <p className="mt-2 text-2xl font-semibold text-white">{track.value}</p>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        <div className="grid gap-6 xl:grid-cols-[1.4fr_0.9fr]">
          <div className="space-y-6">
            <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-2">
              {filteredInstitutes.map((institute) => (
                <motion.div
                  key={institute.name}
                  whileHover={{ y: -6 }}
                  className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-soft transition dark:border-slate-800 dark:bg-slate-950/90"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="text-sm uppercase tracking-[0.25em] text-slate-500">{institute.category}</p>
                      <h2 className="mt-3 text-2xl font-semibold text-slate-950 dark:text-slate-50">{institute.name}</h2>
                      <p className="mt-4 text-sm leading-6 text-slate-600 dark:text-slate-400">{institute.description}</p>
                    </div>
                    <div className="rounded-3xl bg-slate-950 px-4 py-3 text-right text-white dark:bg-slate-900/90">
                      <p className="text-xs uppercase tracking-[0.2em] text-slate-400">Rating</p>
                      <p className="mt-2 text-xl font-semibold">{institute.rating}</p>
                      <p className="text-xs text-slate-400">{institute.reviews} reviews</p>
                    </div>
                  </div>

                  <div className="mt-6 grid gap-3 rounded-3xl bg-slate-100 p-4 dark:bg-slate-900/80">
                    <p className="text-sm font-semibold text-slate-950 dark:text-slate-100">Course previews</p>
                    <div className="grid gap-2">
                      {institute.courses.map((course) => (
                        <span key={course} className="rounded-2xl bg-white px-3 py-2 text-sm text-slate-700 shadow-sm dark:bg-slate-950 dark:text-slate-200">
                          {course}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="mt-6 grid gap-3 sm:grid-cols-3">
                    <div className="rounded-3xl bg-slate-950 px-4 py-3 text-white dark:bg-slate-900/95">
                      <p className="text-xs uppercase tracking-[0.2em] text-slate-400">Completion</p>
                      <p className="mt-2 text-lg font-semibold">{institute.analytics.completion}%</p>
                    </div>
                    <div className="rounded-3xl bg-slate-950 px-4 py-3 text-white dark:bg-slate-900/95">
                      <p className="text-xs uppercase tracking-[0.2em] text-slate-400">Enrollment</p>
                      <p className="mt-2 text-lg font-semibold">{institute.analytics.enrollment}</p>
                    </div>
                    <div className="rounded-3xl bg-slate-950 px-4 py-3 text-white dark:bg-slate-900/95">
                      <p className="text-xs uppercase tracking-[0.2em] text-slate-400">Live classes</p>
                      <p className="mt-2 text-lg font-semibold">{institute.analytics.liveClasses}</p>
                    </div>
                  </div>

                  <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                      <p className="text-sm font-semibold text-slate-950 dark:text-slate-100">Online preview available</p>
                      <p className="text-xs text-slate-500 dark:text-slate-400">Watch a short demo before you enroll.</p>
                    </div>
                    <Button className="w-full sm:w-auto">Enroll now</Button>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          <aside className="space-y-6">
            <Card>
              <CardHeader>
                <p className="text-sm uppercase tracking-[0.3em] text-slate-500">Ratings summary</p>
                <CardTitle className="mt-2">What learners love</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {tracks.map((track) => {
                    const Icon = track.icon;
                    return (
                      <div key={track.title} className="rounded-3xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-950/70">
                        <div className="flex items-center gap-3">
                          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-slate-950 text-white dark:bg-slate-100 dark:text-slate-950">
                            <Icon className="h-5 w-5" />
                          </div>
                          <div>
                            <p className="font-semibold text-slate-950 dark:text-slate-50">{track.title}</p>
                            <p className="text-sm text-slate-500 dark:text-slate-400">{track.value}</p>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <p className="text-sm uppercase tracking-[0.3em] text-slate-500">Featured institutes</p>
                <CardTitle className="mt-2">Top coaching partners</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {institutes.map((institute) => (
                    <div key={institute.name} className="rounded-3xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-950/70">
                      <div className="flex items-center justify-between gap-3">
                        <div>
                          <p className="font-semibold text-slate-950 dark:text-slate-50">{institute.name}</p>
                          <p className="text-sm text-slate-500 dark:text-slate-400">{institute.category}</p>
                        </div>
                        <div className="rounded-full bg-slate-900 px-3 py-1 text-xs font-semibold text-white dark:bg-slate-700">
                          {institute.rating} ★
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </aside>
        </div>
      </section>
    </main>
  );
}
