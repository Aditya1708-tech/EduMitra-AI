'use client';

import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { Badge } from '../../../components/ui/badge';
import { Button } from '../../../components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '../../../components/ui/card';
import {
  Bell,
  BookOpen,
  CalendarCheck,
  CheckCircle2,
  ClipboardList,
  Disc,
  FileText,
  Lightbulb,
  MessageSquare,
  Scroll,
  Sparkles,
  Users,
  Video,
} from 'lucide-react';

const fdpPrograms = [
  {
    title: 'NEP-aligned FDP series',
    description: 'Skill-based workshops for AI, pedagogy and assessment design.',
    status: 'Active',
  },
  {
    title: 'Mentor coaching labs',
    description: 'Peer-led sessions that connect teaching strategies with AI lesson delivery.',
    status: 'Upcoming',
  },
];

const lessonPlans = [
  { subject: 'Mathematics', focus: 'Adaptive concept mastery', progress: 78 },
  { subject: 'Science', focus: 'Inquiry-based labs', progress: 62 },
  { subject: 'English', focus: 'Multilingual comprehension', progress: 89 },
];

const resources = [
  { title: 'AI lesson library', icon: BookOpen },
  { title: 'Assessment templates', icon: ClipboardList },
  { title: 'Video pedagogy guides', icon: Video },
  { title: 'Research briefs', icon: Scroll },
];

const notifications = [
  { title: 'New student diagnostics report ready', time: '10m ago' },
  { title: 'FDP session scheduled for Friday', time: '1h ago' },
  { title: 'AI planner suggestions refreshed', time: '3h ago' },
];

const studentsAnalytics = [
  { label: 'On track', value: 72, color: 'bg-emerald-500' },
  { label: 'Needs support', value: 18, color: 'bg-amber-500' },
  { label: 'At risk', value: 10, color: 'bg-rose-500' },
];

export default function FacultyDashboardPage() {
  const [subject, setSubject] = useState('Mathematics');
  const [difficulty, setDifficulty] = useState('Intermediate');
  const [generatedQuestions, setGeneratedQuestions] = useState<string[]>([
    'Explain the Pythagorean theorem with a real-life example.',
    'Design an experiment to demonstrate evaporation.',
    'Write a short paragraph on digital citizenship.',
  ]);

  const questionPreview = useMemo(() => {
    if (!generatedQuestions.length) return ['Generate a sample question paper to preview AI output.'];
    return generatedQuestions;
  }, [generatedQuestions]);

  function handleGenerate() {
    setGeneratedQuestions([
      `Create an ${difficulty.toLowerCase()} ${subject.toLowerCase()} question on concept understanding.`,
      `Design a project-based question that asks students to apply ${subject.toLowerCase()} knowledge.`,
      `Add a formative assessment prompt for classroom discussion in ${subject.toLowerCase()}.`,
    ]);
  }

  return (
    <div className="space-y-8">
      <section className="grid gap-6 rounded-3xl border border-slate-200 bg-white/90 p-8 shadow-soft backdrop-blur-xl dark:border-slate-800 dark:bg-slate-900/90">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div className="space-y-2">
            <Badge className="bg-sky-500/10 text-sky-500">Faculty dashboard</Badge>
            <div>
              <h1 className="text-3xl font-semibold text-slate-950 dark:text-slate-50">Empower teaching with AI-led planning and modern resources.</h1>
              <p className="mt-3 max-w-2xl text-slate-600 dark:text-slate-400">
                Track FDP programs, build adaptive lesson plans, and support students with analytics and AI teaching assistant recommendations.
              </p>
            </div>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            <Button className="min-w-[160px]">Create lesson plan</Button>
            <Button className="min-w-[160px] bg-slate-950 text-white hover:bg-slate-800 dark:bg-slate-200 dark:text-slate-950 dark:hover:bg-slate-100">
              Open AI assistant
            </Button>
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          <Card className="bg-slate-950 text-white">
            <CardHeader>
              <div className="flex items-center gap-3">
                <Users className="h-5 w-5 text-sky-300" />
                <CardTitle className="text-white">Learner pulse</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-3xl font-semibold">72%</p>
              <p className="mt-2 text-sm text-slate-300">Students actively engaged in AI-enabled lessons this week.</p>
            </CardContent>
          </Card>
          <Card className="bg-slate-950 text-white">
            <CardHeader>
              <div className="flex items-center gap-3">
                <Sparkles className="h-5 w-5 text-amber-300" />
                <CardTitle className="text-white">AI readiness</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-3xl font-semibold">89%</p>
              <p className="mt-2 text-sm text-slate-300">Lesson plans aligned with AI pedagogy and NEP guidance.</p>
            </CardContent>
          </Card>
          <Card className="bg-slate-950 text-white">
            <CardHeader>
              <div className="flex items-center gap-3">
                <CalendarCheck className="h-5 w-5 text-emerald-300" />
                <CardTitle className="text-white">Upcoming FDP</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-3xl font-semibold">2 sessions</p>
              <p className="mt-2 text-sm text-slate-300">AI teaching labs and mentorship development workshops.</p>
            </CardContent>
          </Card>
        </div>
      </section>

      <section className="grid gap-6 xl:grid-cols-[1.15fr_0.85fr]">
        <div className="space-y-6">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="rounded-3xl border border-slate-200 bg-white/90 p-6 shadow-soft dark:border-slate-800 dark:bg-slate-900/90"
          >
            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="text-sm uppercase tracking-[0.3em] text-slate-500 dark:text-slate-400">FDP Programs</p>
                <h2 className="mt-2 text-2xl font-semibold text-slate-950 dark:text-slate-50">Curriculum growth for educators</h2>
              </div>
              <Badge className="bg-emerald-500/10 text-emerald-500">Live</Badge>
            </div>
            <div className="mt-6 grid gap-4">
              {fdpPrograms.map((program) => (
                <div key={program.title} className="rounded-3xl border border-slate-200 bg-slate-50 p-5 dark:border-slate-800 dark:bg-slate-950/80">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <h3 className="text-lg font-semibold text-slate-950 dark:text-slate-50">{program.title}</h3>
                      <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">{program.description}</p>
                    </div>
                    <span className="rounded-full bg-slate-900/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.28em] text-slate-700 dark:bg-slate-800 dark:text-slate-200">
                      {program.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.08 }}
            className="grid gap-6 lg:grid-cols-2"
          >
            <Card className="p-6">
              <CardHeader>
                <div className="flex items-center gap-3">
                  <Lightbulb className="h-5 w-5 text-sky-500" />
                  <CardTitle>AI lesson planner</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-slate-600 dark:text-slate-400">Create scaffolded lessons with learning objectives, activities and adaptive checks.</p>
                <ul className="mt-5 space-y-3 text-sm text-slate-700 dark:text-slate-300">
                  <li>• Topic sequencing for concept clarity</li>
                  <li>• Interactive checkpoints and reflections</li>
                  <li>• Suggested practice tasks by student group</li>
                </ul>
              </CardContent>
            </Card>
            <Card className="p-6">
              <CardHeader>
                <div className="flex items-center gap-3">
                  <ClipboardList className="h-5 w-5 text-emerald-500" />
                  <CardTitle>AI question paper generator</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="grid gap-3 sm:grid-cols-2">
                    {['Mathematics', 'Science', 'English'].map((value) => (
                      <Button
                        key={value}
                        className={`rounded-full px-4 py-2 text-sm font-semibold ${subject === value ? 'bg-slate-950 text-white dark:bg-slate-200 dark:text-slate-950' : 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300'}`}
                        onClick={() => setSubject(value)}
                      >
                        {value}
                      </Button>
                    ))}
                  </div>
                  <div className="grid gap-3 sm:grid-cols-3">
                    {['Beginner', 'Intermediate', 'Advanced'].map((level) => (
                      <Button
                        key={level}
                        className={`rounded-full px-4 py-2 text-sm font-semibold ${difficulty === level ? 'bg-slate-950 text-white dark:bg-slate-200 dark:text-slate-950' : 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300'}`}
                        onClick={() => setDifficulty(level)}
                      >
                        {level}
                      </Button>
                    ))}
                  </div>
                  <Button onClick={handleGenerate} className="w-full">
                    Generate question paper
                  </Button>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.16 }}
            className="grid gap-4"
          >
            <Card>
              <CardHeader>
                <div className="flex items-center gap-3">
                  <FileText className="h-5 w-5 text-sky-500" />
                  <CardTitle>Course management</CardTitle>
                </div>
                <CardDescription>Maintain curriculum blocks, assessments and resource delivery.</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {['Weekly lesson rollout', 'Assessment calendar', 'Resource alignment'].map((entry) => (
                    <div key={entry} className="rounded-2xl bg-slate-50 p-4 dark:bg-slate-950/80">
                      <p className="text-sm font-semibold text-slate-900 dark:text-slate-100">{entry}</p>
                      <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">Smart recommendations ensure consistency across classes.</p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <div className="flex items-center gap-3">
                  <Scroll className="h-5 w-5 text-emerald-500" />
                  <CardTitle>Teaching resources</CardTitle>
                </div>
                <CardDescription>Curated tools and guides for every lesson phase.</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid gap-3 sm:grid-cols-2">
                  {resources.map((resource) => {
                    const Icon = resource.icon;
                    return (
                      <div key={resource.title} className="rounded-3xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-950/80">
                        <div className="flex items-center gap-3">
                          <Icon className="h-5 w-5 text-sky-600" />
                          <p className="font-semibold text-slate-900 dark:text-slate-100">{resource.title}</p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>

        <div className="space-y-6">
          <Card>
            <CardHeader>
              <div className="flex items-center gap-3">
                <Sparkles className="h-5 w-5 text-sky-500" />
                <CardTitle>AI teaching assistant</CardTitle>
              </div>
              <CardDescription>Adaptive support for lesson delivery and student follow-up.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-5">
              <div className="rounded-3xl bg-slate-950 p-6 text-white">
                <p className="text-sm uppercase tracking-[0.3em] text-sky-300">Smart summary</p>
                <p className="mt-4 text-lg font-semibold">Prep your next class with personalized prompts and student insights.</p>
                <ul className="mt-4 space-y-3 text-sm text-slate-200">
                  <li>• Recommend targeted review questions for underperforming learners.</li>
                  <li>• Suggest peer-group activities based on engagement data.</li>
                  <li>• Provide extension tasks for high-achieving students.</li>
                </ul>
              </div>
              <div className="rounded-3xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-950/80">
                <p className="text-sm font-semibold text-slate-900 dark:text-slate-100">Assistant status</p>
                <div className="mt-3 flex items-center gap-3">
                  <span className="inline-flex h-3 w-3 rounded-full bg-emerald-500" />
                  <span className="text-sm text-slate-600 dark:text-slate-400">Active and learning from class interactions.</span>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <div className="flex items-center gap-3">
                <Bell className="h-5 w-5 text-emerald-500" />
                <CardTitle>Notifications</CardTitle>
              </div>
              <CardDescription>Latest updates for faculty workflows.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {notifications.map((item) => (
                <div key={item.title} className="rounded-3xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-950/80">
                  <p className="font-semibold text-slate-950 dark:text-slate-100">{item.title}</p>
                  <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">{item.time}</p>
                </div>
              ))}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <div className="flex items-center gap-3">
                <Disc className="h-5 w-5 text-sky-500" />
                <CardTitle>Student analytics</CardTitle>
              </div>
              <CardDescription>Progress snapshot by support category.</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {studentsAnalytics.map((item) => (
                  <div key={item.label} className="space-y-2">
                    <div className="flex items-center justify-between text-sm text-slate-700 dark:text-slate-300">
                      <span>{item.label}</span>
                      <span>{item.value}%</span>
                    </div>
                    <div className="h-3 overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800">
                      <div className={`${item.color} h-3 rounded-full`} style={{ width: `${item.value}%` }} />
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      <section className="grid gap-6 lg:grid-cols-2">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="rounded-3xl border border-slate-200 bg-white/90 p-6 shadow-soft dark:border-slate-800 dark:bg-slate-900/90"
        >
          <div className="flex items-center gap-3">
            <CardTitle className="text-xl">Generated question paper</CardTitle>
            <Badge className="bg-sky-500/10 text-sky-500">{subject}</Badge>
          </div>
          <div className="mt-5 space-y-4">
            {questionPreview.map((question) => (
              <div key={question} className="rounded-3xl bg-slate-50 p-4 dark:bg-slate-950/80">
                <p className="text-sm text-slate-700 dark:text-slate-200">{question}</p>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.05 }}
          className="rounded-3xl border border-slate-200 bg-white/90 p-6 shadow-soft dark:border-slate-800 dark:bg-slate-900/90"
        >
          <div className="flex items-center gap-3">
            <CardTitle className="text-xl">Course management</CardTitle>
            <Badge className="bg-emerald-500/10 text-emerald-500">Updated</Badge>
          </div>
          <div className="mt-6 space-y-4">
            <div className="rounded-3xl bg-slate-50 p-4 dark:bg-slate-950/80">
              <p className="text-sm text-slate-700 dark:text-slate-200">Active courses: <span className="font-semibold text-slate-950 dark:text-white">6</span></p>
            </div>
            <div className="rounded-3xl bg-slate-50 p-4 dark:bg-slate-950/80">
              <p className="text-sm text-slate-700 dark:text-slate-200">Pending curriculum reviews: <span className="font-semibold text-slate-950 dark:text-white">2</span></p>
            </div>
            <div className="rounded-3xl bg-slate-50 p-4 dark:bg-slate-950/80">
              <p className="text-sm text-slate-700 dark:text-slate-200">Recommended resources added: <span className="font-semibold text-slate-950 dark:text-white">14</span></p>
            </div>
          </div>
        </motion.div>
      </section>
    </div>
  );
}
