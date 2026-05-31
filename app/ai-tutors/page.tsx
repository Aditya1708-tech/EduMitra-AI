import { BookOpen, Calendar, Clock, MessageCircle, ShieldCheck, Sparkles, Star, TrendingUp, Users } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/card';
import { Button } from '../../components/ui/button';

const tutors = [
  {
    name: 'Shivani AI Mentor',
    subject: 'AI & Robotics',
    bio: 'Guides learners through applied AI labs, model-building, and ethics.',
    rating: 4.9,
    reviews: 212,
    price: '₹799/session',
    tags: ['AI Specialization', 'Project Mentor', 'Live Feedback'],
    sessions: ['Today • 11:30 AM', 'Tomorrow • 9:00 AM', 'Fri • 2:00 PM'],
  },
  {
    name: 'Rohan Mentor',
    subject: 'Data Science',
    bio: 'Helps you master analytics workflows, dashboards, and storytelling.',
    rating: 4.8,
    reviews: 180,
    price: '₹699/session',
    tags: ['Data Track', 'Career Path', 'Hands-on'],
    sessions: ['Today • 4:00 PM', 'Thu • 10:00 AM', 'Sat • 1:00 PM'],
  },
  {
    name: 'Priya Coach',
    subject: 'NEP Learning Design',
    bio: 'Offers curriculum-led coaching and adaptive review sessions.',
    rating: 4.7,
    reviews: 154,
    price: '₹599/session',
    tags: ['NEP Mentor', 'Study Plan', 'Soft Skills'],
    sessions: ['Wed • 3:30 PM', 'Fri • 10:30 AM', 'Sun • 11:00 AM'],
  },
  {
    name: 'Aarav Guide',
    subject: 'Coding & Algorithms',
    bio: 'Supports fast-paced coding sprints, quizzes, and exam prep.',
    rating: 4.8,
    reviews: 190,
    price: '₹749/session',
    tags: ['Coding Track', 'Quiz Coach', 'Live Review'],
    sessions: ['Tomorrow • 6:00 PM', 'Sat • 9:30 AM', 'Sun • 4:00 PM'],
  },
];

const mentorHighlights = [
  { icon: Users, title: 'Dedicated mentors', description: 'AI and domain experts available for coaching.' },
  { icon: ShieldCheck, title: 'Trusted reviews', description: 'Verified student feedback for every session.' },
  { icon: Sparkles, title: 'Curated tracks', description: 'Learning journeys tailored to your goals.' },
];

const learningTracks = [
  { title: 'AI Foundations', description: 'Introductory track with practical mini-projects.' },
  { title: 'Data Analytics Pro', description: 'Structured modules for real-world insights.' },
  { title: 'NEP-Ready Coaching', description: 'Blend of skills and values for Maharashtra learners.' },
];

const reviewHighlights = [
  { name: 'Aditi', message: 'The mentor selection felt premium and focused. My projects improved in just 2 sessions.' },
  { name: 'Vikram', message: 'The AI tutor recommendations helped me choose the right track quickly.' },
];

const featuredTutors = [
  { title: 'Top Rated Mentor', label: 'Shivani AI Mentor', feature: 'Hands-on AI coaching with project reviews.' },
  { title: 'Fast Track Coach', label: 'Aarav Guide', feature: 'Quick coding challenges and instant feedback.' },
];

export default function AiTutorsPage() {
  return (
    <main className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <section className="space-y-8">
        <div className="overflow-hidden rounded-[2rem] border border-slate-200 bg-white/95 p-8 shadow-soft dark:border-slate-800 dark:bg-slate-950/90">
          <div className="grid gap-8 lg:grid-cols-[1.4fr_0.9fr]">
            <div className="space-y-6">
              <div className="inline-flex items-center gap-2 rounded-full bg-slate-100 px-4 py-2 text-sm font-semibold text-slate-700 dark:bg-slate-900 dark:text-slate-200">
                <Sparkles className="h-4 w-4" />
                Marketplace for Expert AI Tutors
              </div>
              <div>
                <p className="text-sm uppercase tracking-[0.3em] text-slate-500 dark:text-slate-400">External AI Tutors</p>
                <h1 className="mt-4 max-w-3xl text-4xl font-semibold text-slate-950 dark:text-slate-50 sm:text-5xl">
                  Discover mentors, book sessions, and accelerate your learning journey.
                </h1>
                <p className="mt-6 max-w-2xl text-base text-slate-600 dark:text-slate-400">
                  Explore curated AI mentor profiles, compare ratings, review learning tracks, and reserve your next coaching session in one modern marketplace.
                </p>
              </div>
              <div className="grid gap-4 sm:grid-cols-3">
                {mentorHighlights.map((item) => {
                  const Icon = item.icon;
                  return (
                    <div key={item.title} className="rounded-3xl border border-slate-200 bg-slate-50 p-5 dark:border-slate-800 dark:bg-slate-900/80">
                      <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-slate-950 text-white dark:bg-slate-100 dark:text-slate-950">
                        <Icon className="h-5 w-5" />
                      </div>
                      <p className="mt-4 font-semibold text-slate-950 dark:text-slate-50">{item.title}</p>
                      <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">{item.description}</p>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="space-y-6 rounded-[1.75rem] border border-slate-200 bg-slate-950 p-6 text-white shadow-soft dark:border-slate-800 dark:bg-slate-900/95">
              <p className="text-sm uppercase tracking-[0.3em] text-slate-400">Featured mentors</p>
              {featuredTutors.map((item) => (
                <div key={item.label} className="rounded-3xl bg-slate-900/90 p-5">
                  <p className="text-xs uppercase tracking-[0.3em] text-slate-400">{item.title}</p>
                  <p className="mt-3 text-xl font-semibold text-white">{item.label}</p>
                  <p className="mt-2 text-sm text-slate-300">{item.feature}</p>
                </div>
              ))}
              <div className="rounded-3xl bg-slate-800/90 p-5 text-slate-200">
                <p className="text-sm uppercase tracking-[0.25em] text-slate-400">Why choose external tutors?</p>
                <p className="mt-3 text-sm leading-7 text-slate-300">
                  Personalized sessions, specialized tracks, and verified reviews make choosing the right mentor effortless.
                </p>
                <div className="mt-5 flex items-center gap-3 text-sm text-slate-300">
                  <Calendar className="h-4 w-4" />
                  Instant booking slots for your next study plan.
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="grid gap-6 xl:grid-cols-[1.6fr_0.9fr]">
          <div className="space-y-6">
            <div className="flex flex-col gap-3 rounded-[2rem] border border-slate-200 bg-white/95 p-6 shadow-soft dark:border-slate-800 dark:bg-slate-950/90 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="text-sm uppercase tracking-[0.3em] text-slate-500 dark:text-slate-400">Browse AI mentors</p>
                <h2 className="mt-3 text-3xl font-semibold text-slate-950 dark:text-slate-50">Select a profile that fits your learning style</h2>
              </div>
              <div className="flex flex-wrap gap-2">
                {['AI', 'Data', 'NEP', 'Coding', 'Live review'].map((tag) => (
                  <span key={tag} className="rounded-full border border-slate-200 bg-slate-50 px-4 py-2 text-sm text-slate-700 dark:border-slate-800 dark:bg-slate-900/80 dark:text-slate-200">
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            <div className="grid gap-6 md:grid-cols-2">
              {tutors.map((mentor) => (
                <Card key={mentor.name} className="transition duration-300 hover:-translate-y-1 hover:shadow-xl">
                  <CardHeader className="flex items-start justify-between gap-4">
                    <div className="flex items-center gap-4">
                      <div className="flex h-14 w-14 items-center justify-center rounded-3xl bg-slate-950 text-white dark:bg-slate-100 dark:text-slate-950">
                        <span className="text-lg font-semibold">{mentor.name.split(' ')[0][0]}</span>
                      </div>
                      <div>
                        <CardTitle>{mentor.name}</CardTitle>
                        <p className="text-sm text-slate-500 dark:text-slate-400">{mentor.subject}</p>
                      </div>
                    </div>
                    <div className="rounded-3xl bg-slate-100 px-3 py-2 text-sm font-semibold text-slate-700 dark:bg-slate-900 dark:text-slate-200">
                      {mentor.price}
                    </div>
                  </CardHeader>

                  <CardContent className="space-y-4">
                    <p className="text-sm leading-6 text-slate-600 dark:text-slate-400">{mentor.bio}</p>
                    <div className="flex items-center gap-2 text-sm text-slate-500 dark:text-slate-400">
                      <Star className="h-4 w-4 text-amber-400" />
                      <span className="font-semibold text-slate-900 dark:text-slate-100">{mentor.rating}</span>
                      <span>• {mentor.reviews} reviews</span>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {mentor.tags.map((tag) => (
                        <span key={tag} className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-slate-600 dark:bg-slate-900 dark:text-slate-300">
                          {tag}
                        </span>
                      ))}
                    </div>
                    <div className="space-y-3 rounded-3xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-950/70">
                      <p className="text-xs uppercase tracking-[0.3em] text-slate-500 dark:text-slate-400">Available slots</p>
                      {mentor.sessions.map((slot) => (
                        <div key={slot} className="flex items-center justify-between rounded-2xl bg-white px-4 py-3 text-sm text-slate-700 shadow-sm dark:bg-slate-900 dark:text-slate-100">
                          <span>{slot}</span>
                          <button className="rounded-full bg-slate-950 px-3 py-1 text-xs font-semibold text-white transition hover:bg-slate-800 dark:bg-slate-200 dark:text-slate-950 dark:hover:bg-slate-100">
                            Book
                          </button>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          <aside className="space-y-6">
            <Card>
              <CardHeader>
                <p className="text-sm uppercase tracking-[0.3em] text-slate-500">Schedule assistant</p>
                <CardTitle className="mt-2">Book a session in seconds</CardTitle>
              </CardHeader>
              <CardContent className="space-y-5">
                <div className="rounded-3xl border border-slate-200 bg-slate-50 p-5 dark:border-slate-800 dark:bg-slate-950/80">
                  <div className="flex items-center gap-3 text-slate-900 dark:text-slate-50">
                    <Calendar className="h-5 w-5" />
                    <span className="font-semibold">Next available: Today • 11:30 AM</span>
                  </div>
                  <div className="mt-4 grid gap-3">
                    {['Today • 11:30 AM', 'Tomorrow • 9:00 AM', 'Fri • 2:00 PM'].map((slot) => (
                      <button key={slot} className="w-full rounded-3xl border border-slate-200 bg-white px-4 py-3 text-left text-sm text-slate-700 transition hover:border-slate-900 hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-100 dark:hover:bg-slate-800">
                        <div className="flex items-center justify-between">
                          <span>{slot}</span>
                          <Clock className="h-4 w-4" />
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
                <div className="space-y-4 rounded-3xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-950/80">
                  <div className="flex items-center gap-3 text-slate-900 dark:text-slate-50">
                    <MessageCircle className="h-5 w-5" />
                    <span className="font-semibold">Session type</span>
                  </div>
                  <p className="text-sm text-slate-600 dark:text-slate-400">Choose between coaching, review, or exam prep sessions. AI tutors adapt your booking to your current progress.</p>
                  <Button className="w-full">Book your mentor</Button>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <p className="text-sm uppercase tracking-[0.3em] text-slate-500">Learning tracks</p>
                <CardTitle className="mt-2">Guided pathways</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {learningTracks.map((track) => (
                  <div key={track.title} className="rounded-3xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-950/70">
                    <div className="flex items-center justify-between gap-4">
                      <div>
                        <p className="font-semibold text-slate-950 dark:text-slate-50">{track.title}</p>
                        <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">{track.description}</p>
                      </div>
                      <span className="rounded-full bg-slate-100 px-3 py-1 text-xs uppercase tracking-[0.2em] text-slate-600 dark:bg-slate-900 dark:text-slate-300">
                        Explore
                      </span>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <p className="text-sm uppercase tracking-[0.3em] text-slate-500">Student reviews</p>
                <CardTitle className="mt-2">Top rated experiences</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {reviewHighlights.map((review) => (
                  <div key={review.name} className="rounded-3xl bg-slate-50 p-4 dark:bg-slate-950/70">
                    <div className="flex items-center gap-2 text-sm text-slate-500 dark:text-slate-400">
                      <Star className="h-4 w-4 text-amber-400" />
                      <span className="font-semibold text-slate-900 dark:text-slate-100">{review.name}</span>
                    </div>
                    <p className="mt-3 text-sm leading-6 text-slate-600 dark:text-slate-400">"{review.message}"</p>
                  </div>
                ))}
              </CardContent>
            </Card>
          </aside>
        </div>
      </section>
    </main>
  );
}
