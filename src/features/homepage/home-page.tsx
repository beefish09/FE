import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

import logoSource from '@/assets/ailearn-logo-hd.png'
import { usePageTitle } from '@/hooks/use-page-title'

type Locale = 'en' | 'vi'

type Course = {
  level: string
  name: string
  schedule: string
  fee: string
  focus: string
}

type I18nContent = {
  menu: string[]
  consult: string
  placement: string
  badge: string
  heroTitle: string
  heroDescription: string
  stats: { label: string; value: string }[]
  galleryTitles: string[]
  courseBadge: string
  courseTitle: string
  courseButton: string
  courses: Course[]
  teacherBadge: string
  teacherTitle: string
  feedbackBadge: string
  feedbackTitle: string
  trialButton: string
  testimonials: { quote: string; author: string }[]
  contact: { address: string; hotline: string; email: string }
}

const instructors = [
  {
    name: 'Ms. Anna Trinh',
    role: 'IELTS Trainer',
    exp: { en: '8 years of teaching experience', vi: '8 năm kinh nghiệm giảng dạy' },
    image:
      'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=900&q=80',
  },
  {
    name: 'Mr. Daniel Le',
    role: 'Communication Coach',
    exp: { en: '7 years of coaching experience', vi: '7 năm kinh nghiệm huấn luyện' },
    image:
      'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=900&q=80',
  },
  {
    name: 'Ms. Huyen Pham',
    role: 'Academic Coordinator',
    exp: { en: '6 years of academic operations', vi: '6 năm điều phối học thuật' },
    image:
      'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?auto=format&fit=crop&w=900&q=80',
  },
]

const galleryImages = [
  'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1400&q=80',
  'https://images.unsplash.com/photo-1497633762265-9d179a990aa6?auto=format&fit=crop&w=1400&q=80',
  'https://images.unsplash.com/photo-1517048676732-d65bc937f952?auto=format&fit=crop&w=1400&q=80',
]

const content: Record<Locale, I18nContent> = {
  en: {
    menu: ['Home', 'Features', 'About', 'Contact'],
    consult: 'Login',
    placement: 'Placement Test',
    badge: 'English Center Homepage',
    heroTitle: 'Study at the right level and improve faster with an AI-personalized learning path.',
    heroDescription:
      'AI-LEARN combines experienced instructors and AI tools for placement testing, class recommendations, progress tracking, and weekly performance improvement.',
    stats: [
      { label: 'Active Learners', value: '1,200+' },
      { label: 'Classes Opened / Month', value: '18' },
      { label: 'Satisfaction Rate', value: '96%' },
    ],
    galleryTitles: [
      'Small-group speaking classes',
      'Modern self-study space',
      'Weekend workshop with native teachers',
    ],
    courseBadge: 'Featured Programs',
    courseTitle: 'Flexible tracks for every level',
    courseButton: 'View all programs',
    courses: [
      {
        level: 'Starter',
        name: 'English Foundation',
        schedule: 'Mon - Wed - Fri | 18:00 - 19:30',
        fee: '$72 / month',
        focus: 'Pronunciation, grammar fundamentals, and core speaking reflexes.',
      },
      {
        level: 'Intermediate',
        name: 'Communication Booster',
        schedule: 'Tue - Thu - Sat | 19:30 - 21:00',
        fee: '$84 / month',
        focus: 'Practical speaking scenarios and short-presentation training.',
      },
      {
        level: 'Advanced',
        name: 'IELTS Sprint 6.5+',
        schedule: 'Mon - Wed - Fri | 20:00 - 21:30',
        fee: '$104 / month',
        focus: 'IELTS test strategy and one-on-one writing feedback.',
      },
    ],
    teacherBadge: 'Teaching Team',
    teacherTitle: 'Dedicated instructors with close student mentoring',
    feedbackBadge: 'Student Feedback',
    feedbackTitle: 'Visible progress week after week',
    trialButton: 'Book a free trial lesson',
    testimonials: [
      {
        quote:
          'In two months I became much more confident in speaking because I was placed in the right class from day one.',
        author: 'Ngoc Anh - Communication Booster Student',
      },
      {
        quote:
          'Weekly progress reports are clear and practical. We can track exactly where improvement is happening.',
        author: 'Minh Trang - Parent',
      },
    ],
    contact: {
      address: 'Address: 254 Nguyen Van Linh Street, Da Nang',
      hotline: 'Hotline: +84 704 465 860',
      email: 'Email: ainhi13012004@gmail.com',
    },
  },
  vi: {
    menu: ['Trang chủ', 'Tính năng', 'Giới thiệu', 'Liên hệ'],
    consult: 'Login',
    placement: 'Test đầu vào',
    badge: 'Trang chủ trung tâm tiếng Anh',
    heroTitle: 'Học đúng trình độ, tăng điểm nhanh với lộ trình cá nhân hóa bằng AI.',
    heroDescription:
      'AI-LEARN kết hợp giáo viên giàu kinh nghiệm và công cụ AI để kiểm tra đầu vào, đề xuất lớp học phù hợp, theo dõi tiến độ và cải thiện kỹ năng theo tuần.',
    stats: [
      { label: 'Học viên đang học', value: '1.200+' },
      { label: 'Lớp khai giảng / tháng', value: '18' },
      { label: 'Mức hài lòng', value: '96%' },
    ],
    galleryTitles: [
      'Lớp speaking theo nhóm nhỏ',
      'Không gian tự học hiện đại',
      'Workshop cuối tuần với giáo viên bản ngữ',
    ],
    courseBadge: 'Khóa học nổi bật',
    courseTitle: 'Lộ trình linh hoạt cho mọi trình độ',
    courseButton: 'Xem tất cả khóa học',
    courses: [
      {
        level: 'Starter',
        name: 'English Foundation',
        schedule: 'T2 - T4 - T6 | 18:00 - 19:30',
        fee: '1.800.000đ / tháng',
        focus: 'Phát âm, ngữ pháp nền tảng và phản xạ giao tiếp cơ bản.',
      },
      {
        level: 'Intermediate',
        name: 'Communication Booster',
        schedule: 'T3 - T5 - T7 | 19:30 - 21:00',
        fee: '2.100.000đ / tháng',
        focus: 'Luyện speaking tình huống thực tế và thuyết trình ngắn.',
      },
      {
        level: 'Advanced',
        name: 'IELTS Sprint 6.5+',
        schedule: 'T2 - T4 - T6 | 20:00 - 21:30',
        fee: '2.600.000đ / tháng',
        focus: 'Chiến lược làm bài IELTS và feedback writing 1-1.',
      },
    ],
    teacherBadge: 'Đội ngũ giảng viên',
    teacherTitle: 'Giáo viên tận tâm, theo sát từng học viên',
    feedbackBadge: 'Phản hồi học viên',
    feedbackTitle: 'Tiến bộ học tập rõ ràng sau từng tuần',
    trialButton: 'Đăng ký học thử miễn phí',
    testimonials: [
      {
        quote:
          'Sau 2 tháng mình giao tiếp tự tin hơn hẳn, vì được xếp đúng lớp ngay từ đầu và có bài tập đúng điểm yếu.',
        author: 'Ngọc Anh - Học viên lớp Communication Booster',
      },
      {
        quote:
          'Báo cáo tiến độ mỗi tuần rất rõ ràng, gia đình theo dõi được sự cải thiện qua từng giai đoạn.',
        author: 'Chị Minh Trang - Phụ huynh học viên',
      },
    ],
    contact: {
      address: 'Địa chỉ: 254 Nguyễn Văn Linh, Đà Nẵng',
      hotline: 'Hotline: 0704 465 860',
      email: 'Email: ainhi13012004@gmail.com',
    },
  },
}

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
      <p className="text-[30px] font-semibold leading-none tracking-tight text-[#27469a]">
        AI LEARN
      </p>
    </div>
  )
}

function resolveMenuPath(label: string) {
  if (label === 'Home' || label === 'Trang chủ') return '/'
  if (label === 'Features' || label === 'Tính năng') return '/features'
  if (label === 'About' || label === 'Giới thiệu') return '/about'
  if (label === 'Contact' || label === 'Liên hệ') return '/contact'
  return '/'
}

export function HomePage() {
  const [locale, setLocale] = useState<Locale>('en')
  const t = content[locale]
  const navigate = useNavigate()

  usePageTitle(locale === 'en' ? 'AI-LEARN English Center' : 'AI-LEARN Trung tâm tiếng Anh')

  return (
    <div className="bg-[radial-gradient(circle_at_top_right,#dce5ff_0%,#f5f7ff_35%,#f8f9fd_100%)]">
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
            <div className="flex items-center">
              <BrandLogo />
            </div>

            <nav className="hidden w-full items-center justify-center gap-14 px-3 lg:flex">
              {t.menu.map((item) => (
                <button
                  className="relative rounded-md px-2 py-1 text-lg font-extrabold text-[#3a5db6] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#eaf0ff] hover:text-[#1f3f93] after:absolute after:bottom-0 after:left-2 after:h-0.5 after:w-[calc(100%-1rem)] after:origin-center after:scale-x-0 after:bg-[#1f3f93] after:transition-transform after:duration-200 after:content-[''] hover:after:scale-x-100"
                  key={item}
                  onClick={() => navigate(resolveMenuPath(item))}
                  type="button"
                >
                  {item}
                </button>
              ))}
            </nav>

            <div className="flex items-center justify-end gap-2">
              <button
                className="relative overflow-hidden whitespace-nowrap rounded-xl border border-[#d5dcf5] bg-white px-4 py-2 text-sm font-semibold text-[#27469a] transition-colors duration-300 before:absolute before:inset-0 before:-translate-x-full before:bg-[#27469a] before:transition-transform before:duration-300 before:content-[''] hover:text-white hover:before:translate-x-0"
                onClick={() => navigate('/login')}
                type="button"
              >
                <span className="relative z-10">{t.consult}</span>
              </button>
              <button
                className="relative overflow-hidden whitespace-nowrap rounded-xl border border-[#27469a] bg-[#27469a] px-4 py-2 text-sm font-semibold text-white shadow-[0_12px_28px_-16px_rgba(39,70,154,0.9)] transition-colors duration-300 before:absolute before:inset-0 before:-translate-x-full before:bg-white before:transition-transform before:duration-300 before:content-[''] hover:text-[#27469a] hover:before:translate-x-0"
                type="button"
              >
                <span className="relative z-10">{t.placement}</span>
              </button>
            </div>
          </div>
        </header>

        <section className="mt-8 grid gap-6 lg:grid-cols-[minmax(0,1.12fr)_minmax(0,0.88fr)]">
          <article className="rounded-[30px] border border-white/80 bg-white p-7 shadow-[0_28px_60px_-36px_rgba(39,70,154,0.65)]">
            <p className="inline-flex rounded-full bg-[#eaf0ff] px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-[#3958ab]">
              {t.badge}
            </p>
            <h1 className="mt-4 max-w-2xl text-5xl font-semibold leading-[1.03] tracking-tight text-slate-900">
              {t.heroTitle}
            </h1>
            <p className="mt-4 max-w-xl text-base leading-7 text-slate-600">{t.heroDescription}</p>

            <div className="mt-6 grid gap-3 sm:grid-cols-3">
              {t.stats.map((item) => (
                <div className="rounded-2xl border border-[#e3e8f8] bg-[#f7f9ff] p-4" key={item.label}>
                  <p className="text-xs uppercase tracking-[0.16em] text-slate-500">{item.label}</p>
                  <p className="mt-2 text-2xl font-semibold text-[#27469a]">{item.value}</p>
                </div>
              ))}
            </div>
          </article>

          <article className="grid gap-4">
            <div className="relative overflow-hidden rounded-[30px] border border-white/80 bg-white p-4 shadow-[0_25px_55px_-35px_rgba(39,70,154,0.65)]">
              <img alt={t.galleryTitles[0]} className="h-[340px] w-full rounded-2xl object-cover" src={galleryImages[0]} />
              <div className="absolute inset-x-8 bottom-8 rounded-xl bg-[#0f172a]/72 px-4 py-3 text-white backdrop-blur-sm">
                <p className="text-sm font-medium">{t.galleryTitles[0]}</p>
              </div>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <img alt={t.galleryTitles[1]} className="h-40 w-full rounded-2xl border border-white/80 object-cover" src={galleryImages[1]} />
              <img alt={t.galleryTitles[2]} className="h-40 w-full rounded-2xl border border-white/80 object-cover" src={galleryImages[2]} />
            </div>
          </article>
        </section>

        <section className="mt-8 rounded-[30px] border border-white/80 bg-white p-6 shadow-[0_25px_55px_-35px_rgba(39,70,154,0.65)]">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#4d67b5]">{t.courseBadge}</p>
              <h2 className="mt-2 text-3xl font-semibold tracking-tight text-slate-900">{t.courseTitle}</h2>
            </div>
            <button className="rounded-xl border border-[#d5dcf5] px-4 py-2 text-sm font-semibold text-[#27469a]" type="button">
              {t.courseButton}
            </button>
          </div>

          <div className="mt-5 grid gap-4 lg:grid-cols-3">
            {t.courses.map((course) => (
              <article className="rounded-2xl border border-[#e4e9f8] bg-[#f7f9ff] p-5" key={`${locale}-${course.name}`}>
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#4d67b5]">{course.level}</p>
                <h3 className="mt-2 text-xl font-semibold text-slate-900">{course.name}</h3>
                <p className="mt-2 text-sm text-slate-600">{course.schedule}</p>
                <p className="mt-2 text-sm text-slate-600">{course.focus}</p>
                <p className="mt-3 text-base font-semibold text-[#27469a]">{course.fee}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="mt-8 grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
          <article className="rounded-[30px] border border-white/80 bg-white p-6 shadow-[0_25px_55px_-35px_rgba(39,70,154,0.65)]">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#4d67b5]">{t.teacherBadge}</p>
            <h2 className="mt-2 text-3xl font-semibold tracking-tight text-slate-900">{t.teacherTitle}</h2>
            <div className="mt-5 grid gap-4 sm:grid-cols-3">
              {instructors.map((teacher) => (
                <article className="overflow-hidden rounded-2xl border border-[#e4e9f8] bg-[#f7f9ff]" key={teacher.name}>
                  <img alt={teacher.name} className="h-44 w-full object-cover" src={teacher.image} />
                  <div className="p-4">
                    <h3 className="text-lg font-semibold text-slate-900">{teacher.name}</h3>
                    <p className="mt-1 text-sm font-medium text-[#27469a]">{teacher.role}</p>
                    <p className="mt-1 text-sm text-slate-600">{teacher.exp[locale]}</p>
                  </div>
                </article>
              ))}
            </div>
          </article>

          <article className="rounded-[30px] border border-[#2d4fa7] bg-[#27469a] p-6 text-white shadow-[0_25px_55px_-35px_rgba(39,70,154,0.95)]">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-white/80">{t.feedbackBadge}</p>
            <h2 className="mt-2 text-3xl font-semibold tracking-tight">{t.feedbackTitle}</h2>
            <div className="mt-5 space-y-4">
              {t.testimonials.map((item) => (
                <blockquote className="rounded-2xl border border-white/25 bg-white/10 p-4" key={item.author}>
                  <p className="text-sm leading-6">“{item.quote}”</p>
                  <footer className="mt-3 text-sm font-semibold text-white/90">{item.author}</footer>
                </blockquote>
              ))}
            </div>
            <button className="mt-5 w-full rounded-xl bg-white px-4 py-3 text-sm font-semibold text-[#27469a]" type="button">
              {t.trialButton}
            </button>
          </article>
        </section>

        <footer className="mt-8 rounded-2xl border border-white/80 bg-white/75 px-5 py-7">
          <div className="grid gap-3 text-sm text-slate-600 md:grid-cols-3">
            <p>{t.contact.address}</p>
            <p>{t.contact.hotline}</p>
            <p>{t.contact.email}</p>
          </div>
        </footer>
      </div>
    </div>
  )
}
