"use client";

import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { BookOpen, Bookmark, FileText, Layers, Search, Sparkles, UploadCloud } from 'lucide-react';
import { Button } from '../../components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/card';

const resources = [
  {
    title: 'AI Curriculum Framework',
    category: 'Policy',
    type: 'PDF',
    description: 'Model syllabus and learning outcomes for AI-integrated classrooms.',
    author: 'Dr. Riya Sharma',
    tags: ['NEP', 'Curriculum', 'Research'],
    featured: true,
  },
  {
    title: 'Classroom Notes: Data Literacy',
    category: 'Notes',
    type: 'Document',
    description: 'Lecture notes and concept maps for data literacy sessions.',
    author: 'Mr. Rohit Patil',
    tags: ['Data', 'Student Tools'],
    featured: false,
  },
  {
    title: 'Research Report: AI Ethics',
    category: 'Research',
    type: 'PDF',
    description: 'A comprehensive review of ethical AI practices in education.',
    author: 'Ms. Meera Deshpande',
    tags: ['Ethics', 'AI', 'Policy'],
    featured: true,
  },
  {
    title: 'Tutor Resource Pack',
    category: 'Guides',
    type: 'PDF',
    description: 'Teaching aids, rubrics, and support materials for mentors.',
    author: 'EduMitra Team',
    tags: ['Guides', 'Templates'],
    featured: false,
  },
  {
    title: 'Student Research Hub',
    category: 'Research',
    type: 'Document',
    description: 'Repository of student-led research summaries and case studies.',
    author: 'Academic Circle',
    tags: ['Research', 'Projects'],
    featured: false,
  },
];

const categories = ['All', 'Policy', 'Notes', 'Research', 'Guides'];

export default function ResourcePersonPage() {
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');

  const filteredResources = useMemo(() => {
    return resources.filter((resource) => {
      const matchesCategory = selectedCategory === 'All' || resource.category === selectedCategory;
      const query = search.trim().toLowerCase();
      const matchesSearch =
        resource.title.toLowerCase().includes(query) ||
        resource.description.toLowerCase().includes(query) ||
        resource.author.toLowerCase().includes(query) ||
        resource.tags.some((tag) => tag.toLowerCase().includes(query));
      return matchesCategory && (!query || matchesSearch);
    });
  }, [search, selectedCategory]);

  const featuredResources = useMemo(() => resources.filter((resource) => resource.featured), []);

  return (
    <main className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <section className="space-y-8">
        <div className="rounded-[2rem] border border-slate-200 bg-white/95 p-8 shadow-soft dark:border-slate-800 dark:bg-slate-950/90">
          <div className="grid gap-8 xl:grid-cols-[1.5fr_0.9fr]">
            <div className="space-y-6">
              <div className="inline-flex items-center gap-2 rounded-full bg-slate-100 px-4 py-2 text-sm font-semibold text-slate-700 dark:bg-slate-900 dark:text-slate-200">
                <Sparkles className="h-4 w-4" />
                Resource Person Hub
              </div>
              <div>
                <p className="text-sm uppercase tracking-[0.3em] text-slate-500 dark:text-slate-400">Academic Resources</p>
                <h1 className="mt-4 max-w-3xl text-4xl font-semibold text-slate-950 dark:text-slate-50 sm:text-5xl">
                  Share notes, upload PDFs, and explore curated research materials.
                </h1>
                <p className="mt-6 max-w-2xl text-base text-slate-600 dark:text-slate-400">
                  A clean academic library for resource persons to manage teaching assets, student notes, and research publications.
                </p>
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="flex items-center gap-3 rounded-3xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-900/80">
                  <UploadCloud className="h-5 w-5 text-slate-700 dark:text-slate-200" />
                  <div>
                    <p className="text-sm font-semibold text-slate-950 dark:text-slate-50">Upload resources</p>
                    <p className="text-sm text-slate-500 dark:text-slate-400">Add notes, PDFs, and research documents instantly.</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 rounded-3xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-900/80">
                  <BookOpen className="h-5 w-5 text-slate-700 dark:text-slate-200" />
                  <div>
                    <p className="text-sm font-semibold text-slate-950 dark:text-slate-50">Notes library</p>
                    <p className="text-sm text-slate-500 dark:text-slate-400">Organize teaching materials with academic clarity.</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="space-y-6 rounded-[1.7rem] border border-slate-200 bg-slate-950 p-6 text-white shadow-soft dark:border-slate-800 dark:bg-slate-900/95">
              <p className="text-sm uppercase tracking-[0.3em] text-slate-400">Featured resources</p>
              <div className="space-y-4">
                {featuredResources.map((resource) => (
                  <div key={resource.title} className="rounded-3xl bg-slate-900/90 p-5">
                    <div className="flex items-center justify-between gap-3">
                      <div>
                        <p className="text-sm uppercase tracking-[0.3em] text-slate-400">{resource.type}</p>
                        <p className="mt-2 text-lg font-semibold text-white">{resource.title}</p>
                      </div>
                      <span className="rounded-full bg-slate-800 px-3 py-1 text-xs uppercase tracking-[0.2em] text-slate-300">
                        {resource.category}
                      </span>
                    </div>
                    <p className="mt-4 text-sm leading-6 text-slate-300">{resource.description}</p>
                    <p className="mt-4 text-xs uppercase tracking-[0.2em] text-slate-400">{resource.author}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="grid gap-6 xl:grid-cols-[1.3fr_0.7fr]">
          <div className="space-y-6">
            <div className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-soft dark:border-slate-800 dark:bg-slate-950/90">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <p className="text-sm uppercase tracking-[0.3em] text-slate-500 dark:text-slate-400">Search library</p>
                  <h2 className="mt-2 text-2xl font-semibold text-slate-950 dark:text-slate-50">Find your next academic resource</h2>
                </div>
                <div className="relative flex-1">
                  <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                  <input
                    value={search}
                    onChange={(event) => setSearch(event.target.value)}
                    placeholder="Search by title, author, or tag"
                    className="w-full rounded-3xl border border-slate-200 bg-slate-50 py-3 pl-11 pr-4 text-slate-900 outline-none transition focus:border-slate-900 focus:ring-2 focus:ring-slate-200 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-100 dark:focus:border-slate-100 dark:focus:ring-slate-800"
                  />
                </div>
              </div>
              <div className="mt-6 flex flex-wrap gap-2">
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

            <div className="grid gap-6">
              {filteredResources.map((resource) => (
                <motion.div
                  key={resource.title}
                  whileHover={{ y: -4 }}
                  className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-soft transition dark:border-slate-800 dark:bg-slate-950/90"
                >
                  <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                    <div>
                      <p className="text-xs uppercase tracking-[0.3em] text-slate-500 dark:text-slate-400">{resource.type}</p>
                      <h3 className="mt-2 text-2xl font-semibold text-slate-950 dark:text-slate-50">{resource.title}</h3>
                      <p className="mt-3 text-sm leading-6 text-slate-600 dark:text-slate-400">{resource.description}</p>
                    </div>
                    <div className="rounded-3xl bg-slate-50 px-4 py-3 text-right dark:bg-slate-900/80">
                      <p className="text-sm font-semibold text-slate-900 dark:text-slate-50">{resource.author}</p>
                      <p className="mt-2 text-xs uppercase tracking-[0.2em] text-slate-500 dark:text-slate-400">{resource.category}</p>
                    </div>
                  </div>
                  <div className="mt-6 flex flex-wrap gap-2">
                    {resource.tags.map((tag) => (
                      <span key={tag} className="rounded-full bg-slate-100 px-3 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-slate-600 dark:bg-slate-900 dark:text-slate-300">
                        {tag}
                      </span>
                    ))}
                  </div>
                  <div className="mt-6 flex flex-wrap items-center gap-3">
                    <Button className="rounded-full px-5 py-3">Download PDF</Button>
                    <Button className="rounded-full border border-slate-200 bg-white px-5 py-3 text-slate-700 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-100">
                      Add note
                    </Button>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          <aside className="space-y-6">
            <Card>
              <CardHeader>
                <p className="text-sm uppercase tracking-[0.3em] text-slate-500 dark:text-slate-400">Upload resources</p>
                <CardTitle className="mt-2">Share your latest materials</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4 rounded-3xl border border-slate-200 bg-slate-50 p-5 dark:border-slate-800 dark:bg-slate-900/80">
                  <div className="flex items-center gap-3 text-slate-900 dark:text-slate-100">
                    <UploadCloud className="h-5 w-5" />
                    <span className="font-semibold">Drag & drop PDFs</span>
                  </div>
                  <p className="text-sm text-slate-600 dark:text-slate-400">Use this upload panel to add new research materials and notes to the resource library.</p>
                  <Button className="w-full">Upload resource</Button>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <p className="text-sm uppercase tracking-[0.3em] text-slate-500 dark:text-slate-400">Notes library</p>
                <CardTitle className="mt-2">Organized academic references</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {resources.slice(0, 3).map((resource) => (
                    <div key={resource.title} className="rounded-3xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-950/70">
                      <div className="flex items-center justify-between gap-3">
                        <div>
                          <p className="font-semibold text-slate-950 dark:text-slate-50">{resource.title}</p>
                          <p className="text-sm text-slate-500 dark:text-slate-400">{resource.category}</p>
                        </div>
                        <FileText className="h-5 w-5 text-slate-700 dark:text-slate-200" />
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <p className="text-sm uppercase tracking-[0.3em] text-slate-500 dark:text-slate-400">Research materials</p>
                <CardTitle className="mt-2">Top academic picks</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {resources.filter((item) => item.category === 'Research').map((resource) => (
                    <div key={resource.title} className="rounded-3xl bg-slate-50 p-4 dark:bg-slate-950/70">
                      <p className="font-semibold text-slate-950 dark:text-slate-50">{resource.title}</p>
                      <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">{resource.author}</p>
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
