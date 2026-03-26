import {
  Activity,
  ArrowRight,
  Award,
  BarChart3,
  Bot,
  Brain,
  CheckCircle2,
  ClipboardCheck,
  Gauge,
  Instagram,
  Layers3,
  LineChart,
  Linkedin,
  Users,
  Youtube,
} from 'lucide-react'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

import logoSource from '@/assets/ailearn-logo-hd.png'
import { usePageTitle } from '@/hooks/use-page-title'

type FeatureItem = {
  icon: typeof Brain
  title: string
  description: string
}

type CourseItem = {
  title: string
  level: string
  description: string
}

const navItems = [
  { label: 'Home', to: '/' },
  { label: 'Features', to: '/features' },
  { label: 'About', to: '/about' },
  { label: 'Contact', to: '/contact' },
]

const features: FeatureItem[] = [
  {
    icon: Brain,
    title: 'AI Placement Recommendation',
    description: 'Match learners to the right class level using profile and assessment signals.',
  },
  {
    icon: Bot,
    title: 'Automatic Test Generation',
    description: 'Generate curriculum-aligned quizzes in seconds for consistent evaluation.',
  },
  {
    icon: LineChart,
    title: 'Learning Progress Analytics',
    description: 'Track learning outcomes with visual progress trends and performance insights.',
  },
  {
    icon: Layers3,
    title: 'Smart Class Assignment',
    description: 'Distribute learners into balanced classes with optimized academic fit.',
  },
  {
    icon: ClipboardCheck,
    title: 'Teacher Performance Tracking',
    description: 'Measure teaching effectiveness through student outcomes and class metrics.',
  },
  {
    icon: Gauge,
    title: 'Real-time Dashboard Monitoring',
    description: 'Monitor operations, tuition flow, enrollment, and academic KPIs in real time.',
  },
]

const rowOneBase: CourseItem[] = [
  {
    title: 'General English Beginner',
    level: 'Starter',
    description: 'Build core grammar, pronunciation, and confidence for daily communication.',
  },
  {
    title: 'General English Intermediate',
    level: 'Intermediate',
    description: 'Improve conversation fluency with practical speaking and listening drills.',
  },
  {
    title: 'IELTS Foundation',
    level: 'Band 4.5+',
    description: 'Develop IELTS-ready skills with structured strategy and guided practice.',
  },
  {
    title: 'IELTS Advanced',
    level: 'Band 6.0+',
    description: 'Refine high-score techniques for Writing, Speaking, and Reading accuracy.',
  },
  {
    title: 'TOEIC Preparation',
    level: '550+',
    description: 'Target score growth with timing strategy and intensive exam simulation.',
  },
]

const rowTwoBase: CourseItem[] = [
  {
    title: 'Business Communication',
    level: 'Professional',
    description: 'Master email, meetings, and presentations for workplace communication.',
  },
  {
    title: 'English for Travel',
    level: 'Practical',
    description: 'Use travel-ready phrases for booking, navigation, and global interactions.',
  },
  {
    title: 'English for IT',
    level: 'Technical',
    description: 'Learn technical vocabulary and communication for software team workflows.',
  },
  {
    title: 'General English Beginner',
    level: 'Starter',
    description: 'Build a stable foundation before moving to higher communication stages.',
  },
  {
    title: 'IELTS Foundation',
    level: 'Band 4.5+',
    description: 'Bridge general English into exam-focused practice and test familiarity.',
  },
]

const rowOne = [...rowOneBase, ...rowOneBase]
const rowTwo = [...rowTwoBase, ...rowTwoBase]

function BrandLogo() {
  return (
    <div className="flex items-center gap-3">
      <div className="h-14 w-14 overflow-hidden rounded-full border border-[#d7ddf3] bg-white p-[2px]">
        <img
          alt="AI-LEARN logo"
          className="h-full w-full rounded-full object-contain"
          src={logoSource}
        />
      </div>
      <p className="text-[30px] font-semibold leading-none tracking-tight text-[#27469a]">AI LEARN</p>
    </div>
  )
}

function SectionTitle({ title, subtitle }: { title: string; subtitle?: string }) {
  return (
    <div className="space-y-2">
      <h2 className="text-3xl font-semibold tracking-tight text-slate-900 md:text-4xl">{title}</h2>
      {subtitle ? <p className="max-w-3xl text-sm leading-7 text-slate-600 md:text-base">{subtitle}</p> : null}
    </div>
  )
}

export function AboutPage() {
  const [locale, setLocale] = useState<'en' | 'vi'>('en')
  const navigate = useNavigate()

  usePageTitle('AI-LEARN | About')

  return (
    <div className="bg-[#f5f8ff] text-slate-900">
      <div className="fixed right-4 top-4 z-50 rounded-2xl border border-[#d5dcf5] bg-white/95 p-1.5 shadow-[0_16px_30px_-20px_rgba(39,70,154,0.6)] backdrop-blur">
        <div className="inline-flex items-center gap-1 rounded-xl bg-[#f2f5ff] p-1">
          <button
            className={
              locale === 'en'
                ? 'rounded-lg bg-[#27469a] px-2.5 py-1 text-xs font-semibold text-white'
                : 'rounded-lg px-2.5 py-1 text-xs font-semibold text-[#27469a]'
            }
            onClick={() => setLocale('en')}
            type="button"
          >
            EN
          </button>
          <button
            className={
              locale === 'vi'
                ? 'rounded-lg bg-[#27469a] px-2.5 py-1 text-xs font-semibold text-white'
                : 'rounded-lg px-2.5 py-1 text-xs font-semibold text-[#27469a]'
            }
            onClick={() => setLocale('vi')}
            type="button"
          >
            VI
          </button>
        </div>
      </div>

      <div className="mx-auto max-w-[1220px] px-5 pb-14 pt-6 lg:px-8">
        <header className="rounded-2xl border border-white/80 bg-white/75 px-5 py-4 shadow-[0_20px_40px_-32px_rgba(39,70,154,0.55)] backdrop-blur">
          <div className="grid items-center gap-4 lg:grid-cols-[360px_minmax(0,1fr)_360px]">
            <BrandLogo />

            <nav className="hidden w-full items-center justify-center gap-14 px-3 lg:flex">
              {navItems.map((item) => (
                <button
                  className={
                    item.to === '/about'
                      ? 'relative rounded-md px-2 py-1 text-lg font-extrabold text-[#1f3f93]'
                      : "relative rounded-md px-2 py-1 text-lg font-extrabold text-[#3a5db6] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#eaf0ff] hover:text-[#1f3f93] after:absolute after:bottom-0 after:left-2 after:h-0.5 after:w-[calc(100%-1rem)] after:origin-center after:scale-x-0 after:bg-[#1f3f93] after:transition-transform after:duration-200 after:content-[''] hover:after:scale-x-100"
                  }
                  key={item.label}
                  onClick={() => navigate(item.to)}
                  type="button"
                >
                  {item.label}
                </button>
              ))}
            </nav>

            <div className="flex items-center justify-end gap-2">
              <button
                className="relative overflow-hidden whitespace-nowrap rounded-xl border border-[#d5dcf5] bg-white px-4 py-2 text-sm font-semibold text-[#27469a] transition-colors duration-300 before:absolute before:inset-0 before:-translate-x-full before:bg-[#27469a] before:transition-transform before:duration-300 before:content-[''] hover:text-white hover:before:translate-x-0"
                type="button"
              >
                <span className="relative z-10">Login</span>
              </button>
              <button
                className="relative overflow-hidden whitespace-nowrap rounded-xl border border-[#27469a] bg-[#27469a] px-4 py-2 text-sm font-semibold text-white shadow-[0_12px_28px_-16px_rgba(39,70,154,0.9)] transition-colors duration-300 before:absolute before:inset-0 before:-translate-x-full before:bg-white before:transition-transform before:duration-300 before:content-[''] hover:text-[#27469a] hover:before:translate-x-0"
                type="button"
              >
                <span className="relative z-10">Placement Test</span>
              </button>
            </div>
          </div>
        </header>

        <section className="mt-8 overflow-hidden rounded-[34px] bg-[linear-gradient(120deg,#1f4ed8_0%,#3b82f6_42%,#6366f1_100%)] p-8 text-white shadow-[0_35px_70px_-36px_rgba(31,78,216,0.7)] md:p-10">
          <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
            <div>
              <p className="inline-flex rounded-full border border-white/30 bg-white/15 px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em]">
                About AI-Learn
              </p>
              <h1 className="mt-5 text-4xl font-semibold leading-tight tracking-tight md:text-5xl">
                Reimagining Education Through Artificial Intelligence
              </h1>
              <p className="mt-4 max-w-2xl text-base leading-7 text-blue-100 md:text-lg">
                AI-Learn empowers language centers with intelligent placement, automated assessment, and real-time learning analytics.
              </p>

              <div className="mt-7 flex flex-wrap gap-3">
                <button
                  className="inline-flex items-center rounded-xl bg-white px-5 py-3 text-sm font-semibold text-[#1f4ed8] transition hover:bg-blue-50"
                  onClick={() => navigate('/features')}
                  type="button"
                >
                  Explore Features
                  <ArrowRight className="ml-2 h-4 w-4" />
                </button>
                <button
                  className="rounded-xl border border-white/40 bg-white/10 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/15"
                  onClick={() => navigate('/')}
                  type="button"
                >
                  View Courses
                </button>
              </div>
            </div>

            <div className="relative mx-auto h-[320px] w-full max-w-[480px]">
              <div className="absolute -left-6 top-6 h-40 w-40 rounded-full bg-white/15 blur-2xl" />
              <div className="absolute bottom-8 right-2 h-44 w-44 rounded-full bg-indigo-300/20 blur-2xl" />

              <div className="absolute left-2 top-0 h-28 w-44 rounded-2xl border border-white/30 bg-white/15 p-4 backdrop-blur">
                <p className="text-xs text-white/90">AI Prediction</p>
                <p className="mt-2 text-2xl font-semibold">92%</p>
                <p className="mt-2 text-xs text-white/80">Placement confidence</p>
              </div>

              <div className="absolute bottom-0 left-10 right-0 rounded-3xl border border-white/25 bg-white/10 p-6 backdrop-blur">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="rounded-2xl bg-white/15 p-4">
                    <Brain className="h-8 w-8 text-white" />
                    <p className="mt-2 text-sm font-semibold">Adaptive Intelligence</p>
                  </div>
                  <div className="rounded-2xl bg-white/15 p-4">
                    <Activity className="h-8 w-8 text-white" />
                    <p className="mt-2 text-sm font-semibold">Live Progress Signals</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="mt-10 rounded-[30px] border border-[#e5eaf8] bg-white p-7 shadow-[0_25px_55px_-38px_rgba(39,70,154,0.45)]">
          <div className="grid gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
            <div>
              <SectionTitle
                title="Who We Are"
                subtitle="AI-Learn is an AI-supported education platform for English centers, designed to improve placement accuracy, class quality, learning performance tracking, and operational decision-making through one integrated system."
              />
            </div>

            <div className="relative overflow-hidden rounded-3xl border border-[#e6ebf9] bg-[#f4f7ff] p-4">
              <img
                alt="AI assistant supporting students and teachers"
                className="h-[280px] w-full rounded-2xl object-cover"
                src="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1400&q=80"
              />
              <div className="absolute bottom-8 left-8 rounded-xl bg-[#0f172a]/70 px-4 py-2 text-sm text-white backdrop-blur-sm">
                AI assists both teachers and students in real time.
              </div>
            </div>
          </div>
        </section>

        <section className="mt-10">
          <SectionTitle
            title="Achievement Statistics"
            subtitle="Real-time academic growth indicators visualized through modern dashboard-style charts."
          />

          <div className="mt-5 grid gap-5 lg:grid-cols-3">
            <article className="group rounded-3xl border border-[#e4e9f8] bg-white p-5 shadow-[0_18px_48px_-35px_rgba(39,70,154,0.45)] transition hover:-translate-y-1 hover:shadow-[0_24px_58px_-32px_rgba(39,70,154,0.55)]">
              <div className="mb-4 flex items-center justify-between">
                <p className="text-sm font-semibold text-slate-600">Enrollment & Completion</p>
                <BarChart3 className="h-5 w-5 text-[#2e57b5]" />
              </div>
              <div className="flex h-40 items-end justify-between gap-3">
                {[
                  { label: 'Enrolled', value: '10,000+', height: 'h-[92%]' },
                  { label: 'Completed', value: '8,500+', height: 'h-[78%]' },
                  { label: 'Certificates', value: '7,200+', height: 'h-[66%]' },
                ].map((bar) => (
                  <div className="flex flex-1 flex-col items-center gap-2" key={bar.label}>
                    <div className={`about-bar-anim w-full rounded-xl bg-[linear-gradient(180deg,#4f7ff0,#2a4fb1)] ${bar.height}`} />
                    <p className="text-[11px] font-semibold text-slate-500">{bar.label}</p>
                  </div>
                ))}
              </div>
              <p className="mt-3 text-xs text-slate-500">10,000+ Students Enrolled | 8,500+ Course Completions | 7,200+ Certificates Issued</p>
            </article>

            <article className="group rounded-3xl border border-[#e4e9f8] bg-white p-5 shadow-[0_18px_48px_-35px_rgba(39,70,154,0.45)] transition hover:-translate-y-1 hover:shadow-[0_24px_58px_-32px_rgba(39,70,154,0.55)]">
              <div className="mb-4 flex items-center justify-between">
                <p className="text-sm font-semibold text-slate-600">Monthly Learning Trend</p>
                <LineChart className="h-5 w-5 text-[#2e57b5]" />
              </div>
              <svg className="h-44 w-full" viewBox="0 0 320 160">
                <defs>
                  <linearGradient id="lineGradient" x1="0" x2="1" y1="0" y2="0">
                    <stop offset="0%" stopColor="#3d6ee5" />
                    <stop offset="100%" stopColor="#5d8cff" />
                  </linearGradient>
                </defs>
                <polyline
                  className="about-line-anim"
                  fill="none"
                  points="10,130 65,118 120,95 175,78 230,55 285,30"
                  stroke="url(#lineGradient)"
                  strokeLinecap="round"
                  strokeWidth="8"
                />
                <polyline
                  fill="none"
                  points="10,130 65,118 120,95 175,78 230,55 285,30"
                  stroke="#d7e2fb"
                  strokeDasharray="6 8"
                  strokeWidth="1.5"
                />
                {[10, 65, 120, 175, 230, 285].map((x, index) => (
                  <circle cx={x} cy={[130, 118, 95, 78, 55, 30][index]} fill="#2e57b5" key={x} r="4" />
                ))}
              </svg>
              <p className="mt-3 text-xs text-slate-500">Steady growth in student completion rate and overall learning performance.</p>
            </article>

            <article className="group rounded-3xl border border-[#e4e9f8] bg-white p-5 shadow-[0_18px_48px_-35px_rgba(39,70,154,0.45)] transition hover:-translate-y-1 hover:shadow-[0_24px_58px_-32px_rgba(39,70,154,0.55)]">
              <div className="mb-4 flex items-center justify-between">
                <p className="text-sm font-semibold text-slate-600">Placement Accuracy</p>
                <Award className="h-5 w-5 text-[#2e57b5]" />
              </div>

              <div className="mx-auto flex h-44 w-44 items-center justify-center rounded-full bg-[conic-gradient(#2e57b5_0_92%,#e4ebff_92%_100%)] p-3">
                <div className="flex h-full w-full items-center justify-center rounded-full bg-white">
                  <div className="text-center">
                    <p className="text-4xl font-bold text-[#2e57b5]">92%</p>
                    <p className="text-xs font-semibold uppercase tracking-[0.14em] text-slate-500">Accuracy</p>
                  </div>
                </div>
              </div>
              <p className="mt-3 text-center text-xs text-slate-500">AI-assisted placement reaches 92% recommendation precision.</p>
            </article>
          </div>
        </section>

        <section className="mt-10">
          <SectionTitle
            title="System Features Showcase"
            subtitle="Feature-first architecture built for teaching teams, academic coordinators, and center managers."
          />

          <div className="mt-5 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {features.map((feature) => {
              const Icon = feature.icon
              return (
                <article className="rounded-2xl border border-[#e4e9f8] bg-white p-5 shadow-[0_16px_42px_-34px_rgba(39,70,154,0.45)] transition hover:-translate-y-1 hover:shadow-[0_20px_48px_-30px_rgba(39,70,154,0.55)]" key={feature.title}>
                  <div className="mb-3 inline-flex rounded-xl bg-[#edf3ff] p-2.5 text-[#2b52af]">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="text-lg font-semibold text-slate-900">{feature.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-slate-600">{feature.description}</p>
                </article>
              )
            })}
          </div>
        </section>

        <section className="mt-10">
          <SectionTitle
            title="Course Portfolio"
            subtitle="Continuously scrolling dual-row showcase of active learning pathways."
          />

          <div className="mt-5 space-y-4">
            <div className="about-course-row">
              <div className="about-course-track">
                {rowOne.map((course, index) => (
                  <article className="about-course-card rounded-2xl border border-[#e4e9f8] bg-white p-4 shadow-[0_14px_36px_-30px_rgba(39,70,154,0.45)]" key={`${course.title}-${index}`}>
                    <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#4f67aa]">{course.level}</p>
                    <h3 className="mt-2 text-base font-semibold text-slate-900">{course.title}</h3>
                    <p className="mt-2 text-sm leading-6 text-slate-600">{course.description}</p>
                    <button className="mt-4 rounded-lg border border-[#d4def7] px-3 py-1.5 text-xs font-semibold text-[#2e57b5]" type="button">
                      Enroll
                    </button>
                  </article>
                ))}
              </div>
            </div>

            <div className="about-course-row">
              <div className="about-course-track about-course-track--reverse">
                {rowTwo.map((course, index) => (
                  <article className="about-course-card rounded-2xl border border-[#e4e9f8] bg-white p-4 shadow-[0_14px_36px_-30px_rgba(39,70,154,0.45)]" key={`${course.title}-rev-${index}`}>
                    <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#4f67aa]">{course.level}</p>
                    <h3 className="mt-2 text-base font-semibold text-slate-900">{course.title}</h3>
                    <p className="mt-2 text-sm leading-6 text-slate-600">{course.description}</p>
                    <button className="mt-4 rounded-lg border border-[#d4def7] px-3 py-1.5 text-xs font-semibold text-[#2e57b5]" type="button">
                      Enroll
                    </button>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="mt-10">
          <SectionTitle title="Why Choose AI-LEARN" />
          <div className="mt-5 grid gap-4 md:grid-cols-3">
            {[
              {
                icon: CheckCircle2,
                title: 'Accurate Placement with AI',
                description: 'Learners start at the right level from day one using intelligent diagnostics.',
              },
              {
                icon: Bot,
                title: 'Automated Assessment Workflow',
                description: 'Testing pipelines are generated and scored faster with consistent quality.',
              },
              {
                icon: Users,
                title: 'Centralized Academic Monitoring',
                description: 'Instructors and managers monitor learning and operations in one place.',
              },
            ].map((item) => {
              const Icon = item.icon
              return (
                <article className="rounded-2xl border border-[#e4e9f8] bg-white p-5 shadow-[0_16px_42px_-34px_rgba(39,70,154,0.45)]" key={item.title}>
                  <Icon className="h-6 w-6 text-[#2e57b5]" />
                  <h3 className="mt-3 text-lg font-semibold text-slate-900">{item.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-slate-600">{item.description}</p>
                </article>
              )
            })}
          </div>
        </section>

        <section className="mt-10 overflow-hidden rounded-[30px] bg-[linear-gradient(120deg,#1d4ed8_0%,#2563eb_38%,#4f46e5_100%)] p-8 text-white shadow-[0_32px_70px_-36px_rgba(30,64,175,0.8)] md:p-10">
          <div className="flex flex-wrap items-center justify-between gap-5">
            <div>
              <h2 className="text-3xl font-semibold tracking-tight md:text-4xl">
                Ready to Transform Your Learning Center?
              </h2>
            </div>
            <div className="flex flex-wrap gap-3">
              <button className="rounded-xl bg-white px-5 py-3 text-sm font-semibold text-[#1f4ed8] transition hover:bg-blue-50" type="button">
                Request Demo
              </button>
              <button className="rounded-xl border border-white/40 bg-white/10 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/15" type="button">
                Contact Us
              </button>
            </div>
          </div>
        </section>

        <footer className="mt-10 rounded-2xl border border-[#e3e8f8] bg-white px-6 py-8">
          <div className="grid gap-8 md:grid-cols-4">
            <div>
              <div className="mb-3 flex items-center gap-2">
                <img alt="AI-LEARN logo" className="h-8 w-8 rounded-full" src={logoSource} />
                <p className="text-lg font-semibold text-[#27469a]">AI-LEARN</p>
              </div>
              <p className="text-sm leading-6 text-slate-600">
                AI-powered English center management system for smarter placement, assessment, and growth tracking.
              </p>
            </div>

            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-500">Quick Navigation</p>
              <div className="mt-3 space-y-2 text-sm text-slate-600">
                <p>Home</p>
                <p>Features</p>
                <p>About</p>
                <p>Contact</p>
              </div>
            </div>

            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-500">Contact Info</p>
              <div className="mt-3 space-y-2 text-sm text-slate-600">
                <p>254 Nguyen Van Linh Street, Da Nang</p>
                <p>+84 704 465 860</p>
                <p>ainhi13012004@gmail.com</p>
              </div>
            </div>

            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-500">Social</p>
              <div className="mt-3 flex items-center gap-2">
                {[Instagram, Linkedin, Youtube].map((Icon, index) => (
                  <button
                    className="rounded-lg border border-[#d7e0f8] p-2 text-[#2e57b5] transition hover:bg-[#edf3ff]"
                    key={index}
                    type="button"
                  >
                    <Icon className="h-4 w-4" />
                  </button>
                ))}
              </div>
            </div>
          </div>

          <p className="mt-8 border-t border-[#e7ebf8] pt-4 text-center text-xs font-semibold uppercase tracking-[0.12em] text-slate-400">
            © 2026 AI-LEARN. All Rights Reserved.
          </p>
        </footer>
      </div>
    </div>
  )
}
