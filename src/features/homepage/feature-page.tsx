import { useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'

import logoSource from '@/assets/ailearn-logo-hd.png'
import { usePageTitle } from '@/hooks/use-page-title'

type Locale = 'en' | 'vi'

type MenuItem = {
  label: string
  to: string
}

type Instructor = {
  name: string
  role: string
  exp: string
  image: string
  specialties: string[]
  achievements: string[]
}

type I18nContent = {
  menu: MenuItem[]
  login: string
  placement: string
  pageBadge: string
  pageTitle: string
  pageDescription: string
  sectionTitle: string
  sectionSubtitle: string
  studentStrengthTitle: string
  studentStrengthSubtitle: string
  studentStrengths: { title: string; description: string }[]
  availabilityTitle: string
  availabilityDescription: string
  availabilityRows: { level: string; time: string; instructor: string }[]
  ctaTitle: string
  ctaDescription: string
  ctaButton: string
  contact: { address: string; hotline: string; email: string }
}

const instructorsData: Record<Locale, Instructor[]> = {
  en: [
    {
      name: 'Ms. Anna Trinh',
      role: 'IELTS Trainer',
      exp: '8 years of teaching experience',
      image:
        'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=900&q=80',
      specialties: ['IELTS Speaking', 'IELTS Writing Task 2', 'Band 6.5 to 7.5 coaching'],
      achievements: ['Cambridge CELTA', 'Ex-IELTS examiner training pathway'],
    },
    {
      name: 'Mr. Daniel Le',
      role: 'Communication Coach',
      exp: '7 years of coaching experience',
      image:
        'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=900&q=80',
      specialties: ['Business English', 'Presentation skills', 'Pronunciation correction'],
      achievements: ['MBA in International Communication', 'Corporate trainer for 30+ teams'],
    },
    {
      name: 'Ms. Huyen Pham',
      role: 'Academic Coordinator',
      exp: '6 years of academic operations',
      image:
        'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?auto=format&fit=crop&w=900&q=80',
      specialties: ['Curriculum planning', 'Learning path adaptation', 'Progress analytics'],
      achievements: ['TESOL Certificate', 'Designed 120+ blended lesson plans'],
    },
  ],
  vi: [
    {
      name: 'Ms. Anna Trinh',
      role: 'Giảng viên IELTS',
      exp: '8 năm kinh nghiệm giảng dạy',
      image:
        'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=900&q=80',
      specialties: ['IELTS Speaking', 'IELTS Writing Task 2', 'Luyện band 6.5 đến 7.5'],
      achievements: ['Chứng chỉ Cambridge CELTA', 'Đào tạo theo chuẩn giám khảo IELTS'],
    },
    {
      name: 'Mr. Daniel Le',
      role: 'Giảng viên giao tiếp',
      exp: '7 năm kinh nghiệm huấn luyện',
      image:
        'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=900&q=80',
      specialties: ['Business English', 'Kỹ năng thuyết trình', 'Sửa phát âm'],
      achievements: ['MBA International Communication', 'Đào tạo 30+ team doanh nghiệp'],
    },
    {
      name: 'Ms. Huyen Pham',
      role: 'Điều phối học thuật',
      exp: '6 năm điều phối học thuật',
      image:
        'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?auto=format&fit=crop&w=900&q=80',
      specialties: ['Thiết kế lộ trình học', 'Tối ưu curriculum', 'Phân tích tiến độ học tập'],
      achievements: ['Chứng chỉ TESOL', 'Xây dựng 120+ lesson plans blended'],
    },
  ],
}

const content: Record<Locale, I18nContent> = {
  en: {
    menu: [
      { label: 'Home', to: '/' },
      { label: 'Features', to: '/features' },
      { label: 'About', to: '/about' },
      { label: 'Contact', to: '/contact' },
    ],
    login: 'Login',
    placement: 'Placement Test',
    pageBadge: 'Teaching Team',
    pageTitle: 'Meet the instructors behind every learner milestone',
    pageDescription:
      'Our instructors combine pedagogy, practical communication training, and data-backed feedback to help learners progress faster and more confidently.',
    sectionTitle: 'Core Instructors',
    sectionSubtitle: 'Experienced educators for IELTS, communication, and academic planning.',
    studentStrengthTitle: 'Student Value Strengths',
    studentStrengthSubtitle: 'Directly aligned with the student role in the project proposal.',
    studentStrengths: [
      {
        title: 'Right-level class placement',
        description:
          'Students are placed into the most suitable class level instead of relying on manual estimation.',
      },
      {
        title: 'Personalized learning path',
        description:
          'Each learner follows a path adapted to current ability and targeted outcomes.',
      },
      {
        title: 'Quick content-based assessment',
        description:
          'AI-generated quizzes provide fast and relevant checks based on curriculum content.',
      },
      {
        title: 'Clear progress visibility',
        description:
          'Learners can track weekly improvement with transparent and structured progress signals.',
      },
    ],
    availabilityTitle: 'Weekly Teaching Availability',
    availabilityDescription:
      'Choose a class slot based on your current level and preferred study time.',
    availabilityRows: [
      { level: 'Foundation', time: 'Mon/Wed/Fri - 18:00', instructor: 'Mr. Daniel Le' },
      { level: 'Intermediate', time: 'Tue/Thu/Sat - 19:30', instructor: 'Ms. Huyen Pham' },
      { level: 'IELTS 6.5+', time: 'Mon/Wed/Fri - 20:00', instructor: 'Ms. Anna Trinh' },
    ],
    ctaTitle: 'Want a class recommendation from our instructors?',
    ctaDescription:
      'Take the placement test and get a personalized class suggestion with instructor matching.',
    ctaButton: 'Start Placement Test',
    contact: {
      address: 'Address: 254 Nguyen Van Linh Street, Da Nang',
      hotline: 'Hotline: +84 704 465 860',
      email: 'Email: ainhi13012004@gmail.com',
    },
  },
  vi: {
    menu: [
      { label: 'Trang chủ', to: '/' },
      { label: 'Tính năng', to: '/features' },
      { label: 'Giới thiệu', to: '/about' },
      { label: 'Liên hệ', to: '/contact' },
    ],
    login: 'Login',
    placement: 'Test đầu vào',
    pageBadge: 'Đội ngũ giảng viên',
    pageTitle: 'Gặp gỡ đội ngũ giảng viên đồng hành cùng từng cột mốc học tập',
    pageDescription:
      'Giảng viên tại AI-LEARN kết hợp phương pháp sư phạm, luyện giao tiếp thực tế và phản hồi dựa trên dữ liệu để giúp học viên tiến bộ nhanh hơn.',
    sectionTitle: 'Giảng viên chính',
    sectionSubtitle: 'Đội ngũ giàu kinh nghiệm cho IELTS, giao tiếp và học thuật.',
    studentStrengthTitle: 'Điểm mạnh cho học viên',
    studentStrengthSubtitle: 'Bám sát vai trò Student trong proposal của dự án.',
    studentStrengths: [
      {
        title: 'Xếp lớp đúng năng lực',
        description:
          'Học viên được gợi ý lớp phù hợp với trình độ thực tế thay vì ước lượng thủ công.',
      },
      {
        title: 'Lộ trình học cá nhân hóa',
        description:
          'Mỗi học viên có lộ trình riêng theo năng lực hiện tại và mục tiêu đầu ra.',
      },
      {
        title: 'Đánh giá nhanh theo nội dung học',
        description:
          'Quiz do AI tạo theo curriculum giúp kiểm tra nhanh, đúng trọng tâm bài học.',
      },
      {
        title: 'Theo dõi tiến độ rõ ràng',
        description:
          'Học viên nhìn thấy tiến bộ theo tuần qua các chỉ số và phản hồi minh bạch.',
      },
    ],
    availabilityTitle: 'Lịch dạy theo tuần',
    availabilityDescription: 'Chọn khung giờ học phù hợp với trình độ và lịch cá nhân của bạn.',
    availabilityRows: [
      { level: 'Foundation', time: 'T2/T4/T6 - 18:00', instructor: 'Mr. Daniel Le' },
      { level: 'Intermediate', time: 'T3/T5/T7 - 19:30', instructor: 'Ms. Huyen Pham' },
      { level: 'IELTS 6.5+', time: 'T2/T4/T6 - 20:00', instructor: 'Ms. Anna Trinh' },
    ],
    ctaTitle: 'Bạn muốn được gợi ý lớp phù hợp từ giảng viên?',
    ctaDescription: 'Làm bài test đầu vào để nhận tư vấn lớp và giảng viên phù hợp với mục tiêu học.',
    ctaButton: 'Bắt đầu test đầu vào',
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
        <img alt="AI-LEARN logo" className="h-full w-full rounded-full object-contain" src={logoSource} />
      </div>
      <p className="text-[30px] font-semibold leading-none tracking-tight text-[#27469a]">AI LEARN</p>
    </div>
  )
}

export function InstructorsPage() {
  const [locale, setLocale] = useState<Locale>('en')
  const t = content[locale]
  const instructors = instructorsData[locale]
  const navigate = useNavigate()
  const location = useLocation()

  usePageTitle(locale === 'en' ? 'AI-LEARN | Features' : 'AI-LEARN | Tính năng')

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
                  className={
                    item.to === location.pathname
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
              <button className="relative overflow-hidden whitespace-nowrap rounded-xl border border-[#d5dcf5] bg-white px-4 py-2 text-sm font-semibold text-[#27469a] transition-colors duration-300 before:absolute before:inset-0 before:-translate-x-full before:bg-[#27469a] before:transition-transform before:duration-300 before:content-[''] hover:text-white hover:before:translate-x-0" type="button">
                <span className="relative z-10">{t.login}</span>
              </button>
              <button className="relative overflow-hidden whitespace-nowrap rounded-xl border border-[#27469a] bg-[#27469a] px-4 py-2 text-sm font-semibold text-white shadow-[0_12px_28px_-16px_rgba(39,70,154,0.9)] transition-colors duration-300 before:absolute before:inset-0 before:-translate-x-full before:bg-white before:transition-transform before:duration-300 before:content-[''] hover:text-[#27469a] hover:before:translate-x-0" type="button">
                <span className="relative z-10">{t.placement}</span>
              </button>
            </div>
          </div>
        </header>

        <section className="mt-8 rounded-[30px] border border-white/80 bg-white p-7 shadow-[0_28px_60px_-36px_rgba(39,70,154,0.65)]">
          <p className="inline-flex rounded-full bg-[#eaf0ff] px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-[#3958ab]">
            {t.pageBadge}
          </p>
          <h1 className="mt-4 max-w-3xl text-5xl font-semibold leading-[1.03] tracking-tight text-slate-900">
            {t.pageTitle}
          </h1>
          <p className="mt-4 max-w-3xl text-base leading-7 text-slate-600">{t.pageDescription}</p>
        </section>

        <section className="mt-8 rounded-[30px] border border-white/80 bg-white p-6 shadow-[0_25px_55px_-35px_rgba(39,70,154,0.65)]">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#4d67b5]">{t.sectionTitle}</p>
          <h2 className="mt-2 text-3xl font-semibold tracking-tight text-slate-900">{t.sectionSubtitle}</h2>

          <div className="mt-5 grid gap-5 lg:grid-cols-3">
            {instructors.map((teacher) => (
              <article className="overflow-hidden rounded-2xl border border-[#e4e9f8] bg-[#f7f9ff]" key={teacher.name}>
                <img alt={teacher.name} className="h-48 w-full object-cover" src={teacher.image} />
                <div className="p-5">
                  <h3 className="text-xl font-semibold text-slate-900">{teacher.name}</h3>
                  <p className="mt-1 text-sm font-medium text-[#27469a]">{teacher.role}</p>
                  <p className="mt-1 text-sm text-slate-600">{teacher.exp}</p>

                  <div className="mt-4">
                    <p className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-500">Specialties</p>
                    <ul className="mt-2 space-y-1 text-sm text-slate-600">
                      {teacher.specialties.map((item) => (
                        <li className="flex items-start gap-2" key={item}>
                          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#27469a]" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-4">
                    <p className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-500">Highlights</p>
                    <ul className="mt-2 space-y-1 text-sm text-slate-600">
                      {teacher.achievements.map((item) => (
                        <li className="flex items-start gap-2" key={item}>
                          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#3a5db6]" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="mt-8 rounded-[30px] border border-white/80 bg-white p-6 shadow-[0_25px_55px_-35px_rgba(39,70,154,0.65)]">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#4d67b5]">
            {t.studentStrengthTitle}
          </p>
          <p className="mt-2 text-sm text-slate-600">{t.studentStrengthSubtitle}</p>
          <div className="mt-4 grid gap-4 md:grid-cols-2">
            {t.studentStrengths.map((item) => (
              <article className="rounded-2xl border border-[#e4e9f8] bg-[#f7f9ff] p-5" key={item.title}>
                <h3 className="text-lg font-semibold text-slate-900">{item.title}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">{item.description}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="mt-8 grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
          <article className="rounded-[30px] border border-white/80 bg-white p-6 shadow-[0_25px_55px_-35px_rgba(39,70,154,0.65)]">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#4d67b5]">{t.availabilityTitle}</p>
            <p className="mt-2 text-sm text-slate-600">{t.availabilityDescription}</p>

            <div className="mt-4 overflow-hidden rounded-2xl border border-[#e3e8f8]">
              <table className="w-full border-collapse text-left text-sm">
                <thead className="bg-[#edf2ff] text-[#27469a]">
                  <tr>
                    <th className="px-4 py-3 font-semibold">Level</th>
                    <th className="px-4 py-3 font-semibold">Time</th>
                    <th className="px-4 py-3 font-semibold">Instructor</th>
                  </tr>
                </thead>
                <tbody className="bg-white text-slate-700">
                  {t.availabilityRows.map((row) => (
                    <tr className="border-t border-[#ecf0fa]" key={`${row.level}-${row.time}`}>
                      <td className="px-4 py-3">{row.level}</td>
                      <td className="px-4 py-3">{row.time}</td>
                      <td className="px-4 py-3">{row.instructor}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </article>

          <article className="rounded-[30px] border border-[#2d4fa7] bg-[#27469a] p-6 text-white shadow-[0_25px_55px_-35px_rgba(39,70,154,0.95)]">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-white/85">Advisor Support</p>
            <h3 className="mt-2 text-3xl font-semibold tracking-tight">{t.ctaTitle}</h3>
            <p className="mt-3 text-sm leading-6 text-white/90">{t.ctaDescription}</p>
            <button className="mt-6 w-full rounded-xl bg-white px-4 py-3 text-sm font-semibold text-[#27469a]" type="button">
              {t.ctaButton}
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
