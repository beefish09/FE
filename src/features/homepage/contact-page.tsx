import { Clock3, Mail, MapPin, MessageSquare, Phone } from 'lucide-react'
import { useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'

import logoSource from '@/assets/ailearn-logo-hd.png'
import { usePageTitle } from '@/hooks/use-page-title'

type Locale = 'en' | 'vi'

type MenuItem = {
  label: string
  to: string
}

const NAV_ACTIVE_CLASS = 'relative rounded-md px-2 py-1 text-lg font-extrabold text-[#1f3f93]'
const NAV_ITEM_CLASS =
  "relative rounded-md px-2 py-1 text-lg font-extrabold text-[#3a5db6] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#eaf0ff] hover:text-[#1f3f93] after:absolute after:bottom-0 after:left-2 after:h-0.5 after:w-[calc(100%-1rem)] after:origin-center after:scale-x-0 after:bg-[#1f3f93] after:transition-transform after:duration-200 after:content-[''] hover:after:scale-x-100"
const INPUT_CLASS =
  'w-full rounded-xl border border-[#e5eaf8] bg-[#f8faff] px-4 py-3 text-sm text-slate-700 placeholder:text-slate-400 focus:border-[#8fa7eb] focus:outline-none'

type I18nContent = {
  menu: MenuItem[]
  login: string
  placement: string
  badge: string
  title: string
  description: string
  fields: {
    fullName: string
    email: string
    subject: string
    message: string
    send: string
    placeholderName: string
    placeholderEmail: string
    placeholderMessage: string
    defaultSubject: string
  }
  infoTitle: string
  officeLabel: string
  availabilityLabel: string
  aiResponseTitle: string
  aiResponseText: string
  contactInfo: {
    email: string
    office: string
    availability: string
    phone: string
  }
}

type ContactRow = {
  icon: typeof Mail
  label: string
  value: string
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
    badge: 'Get In Touch',
    title: "Let's build the future of learning together.",
    description:
      'Have questions about our AI-driven curriculum? Our team is here to help you navigate the next step of your learning journey.',
    fields: {
      fullName: 'Full Name',
      email: 'Email Address',
      subject: 'Subject',
      message: 'Message',
      send: 'Send Message',
      placeholderName: 'John Doe',
      placeholderEmail: 'john@example.com',
      placeholderMessage: 'How can we help you today?',
      defaultSubject: 'General Inquiry',
    },
    infoTitle: 'Contact Information',
    officeLabel: 'Office',
    availabilityLabel: 'Availability',
    aiResponseTitle: 'AI Response Time',
    aiResponseText:
      'Our primary AI assistant typically reviews inquiries within 5 minutes. Complex human-required requests are handled within 2-4 business hours.',
    contactInfo: {
      email: 'ainhi13012004@gmail.com',
      office: '254 Nguyen Van Linh Street, Da Nang',
      availability: 'Monday - Friday, 9:00 AM - 6:00 PM',
      phone: '+84 704 465 860',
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
    badge: 'Liên hệ',
    title: 'Hãy cùng xây dựng tương lai học tập.',
    description:
      'Bạn có câu hỏi về chương trình học có hỗ trợ AI? Đội ngũ của chúng tôi sẵn sàng hỗ trợ bạn cho bước học tập tiếp theo.',
    fields: {
      fullName: 'Họ và tên',
      email: 'Địa chỉ email',
      subject: 'Chủ đề',
      message: 'Tin nhắn',
      send: 'Gửi tin nhắn',
      placeholderName: 'Nguyễn Văn A',
      placeholderEmail: 'email@example.com',
      placeholderMessage: 'Bạn cần chúng tôi hỗ trợ gì?',
      defaultSubject: 'Tư vấn chung',
    },
    infoTitle: 'Thông tin liên hệ',
    officeLabel: 'Văn phòng',
    availabilityLabel: 'Thời gian',
    aiResponseTitle: 'Thời gian phản hồi AI',
    aiResponseText:
      'Trợ lý AI của chúng tôi thường xem xét yêu cầu trong vòng 5 phút. Các yêu cầu cần xử lý bởi con người sẽ được phản hồi trong 2-4 giờ làm việc.',
    contactInfo: {
      email: 'ainhi13012004@gmail.com',
      office: '254 Nguyen Van Linh Street, Da Nang',
      availability: 'Thứ Hai - Thứ Sáu, 9:00 - 18:00',
      phone: '+84 704 465 860',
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

function FieldLabel({ children }: { children: string }) {
  return <p className="mb-2 text-xs font-semibold uppercase tracking-[0.12em] text-slate-500">{children}</p>
}

export function ContactPage() {
  const [locale, setLocale] = useState<Locale>('en')
  const t = content[locale]
  const navigate = useNavigate()
  const location = useLocation()
  const contactRows: ContactRow[] = [
    { icon: Mail, label: 'Email', value: t.contactInfo.email },
    { icon: MapPin, label: t.officeLabel, value: t.contactInfo.office },
    { icon: Phone, label: 'Phone', value: t.contactInfo.phone },
    { icon: Clock3, label: t.availabilityLabel, value: t.contactInfo.availability },
  ]

  usePageTitle(locale === 'en' ? 'AI-LEARN | Contact' : 'AI-LEARN | Liên hệ')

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
            <BrandLogo />

            <nav className="hidden w-full items-center justify-center gap-14 px-3 lg:flex">
              {t.menu.map((item) => (
                <button
                  className={item.to === location.pathname ? NAV_ACTIVE_CLASS : NAV_ITEM_CLASS}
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
                <span className="relative z-10">{t.login}</span>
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

        <section className="mt-8 grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
          <article className="rounded-[30px] border border-white/80 bg-white p-7 shadow-[0_25px_55px_-35px_rgba(39,70,154,0.45)]">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#4b60ff]">{t.badge}</p>
            <h1 className="mt-3 max-w-xl text-5xl font-semibold leading-[1.02] tracking-tight text-slate-900">
              {t.title}
            </h1>
            <p className="mt-4 max-w-lg text-base leading-7 text-slate-600">{t.description}</p>

            <form className="mt-8 space-y-5">
              <div className="grid gap-4 md:grid-cols-2">
                <label>
                  <FieldLabel>{t.fields.fullName}</FieldLabel>
                  <input
                    className={INPUT_CLASS}
                    placeholder={t.fields.placeholderName}
                    type="text"
                  />
                </label>
                <label>
                  <FieldLabel>{t.fields.email}</FieldLabel>
                  <input
                    className={INPUT_CLASS}
                    placeholder={t.fields.placeholderEmail}
                    type="email"
                  />
                </label>
              </div>

              <label className="block">
                <FieldLabel>{t.fields.subject}</FieldLabel>
                <select className={INPUT_CLASS}>
                  <option>{t.fields.defaultSubject}</option>
                  <option>Placement Test</option>
                  <option>Course Information</option>
                  <option>Technical Support</option>
                </select>
              </label>

              <label className="block">
                <FieldLabel>{t.fields.message}</FieldLabel>
                <textarea
                  className={`${INPUT_CLASS} h-36 resize-none`}
                  placeholder={t.fields.placeholderMessage}
                />
              </label>

              <button
                className="inline-flex items-center rounded-xl bg-[linear-gradient(120deg,#4d5dff,#3b4bdf)] px-6 py-3 text-sm font-semibold text-white shadow-[0_16px_28px_-16px_rgba(59,75,223,0.7)] transition hover:-translate-y-0.5 hover:shadow-[0_20px_32px_-14px_rgba(59,75,223,0.8)]"
                type="button"
              >
                {t.fields.send}
                <MessageSquare className="ml-2 h-4 w-4" />
              </button>
            </form>
          </article>

          <article className="rounded-[30px] border border-[#e7ebf9] bg-[#f7f8ff] p-7 shadow-[0_26px_56px_-36px_rgba(39,70,154,0.45)]">
            <h2 className="text-3xl font-semibold tracking-tight text-slate-900">{t.infoTitle}</h2>

            <div className="mt-6 space-y-5">
              {contactRows.map((row) => {
                const Icon = row.icon
                return (
                  <div className="flex gap-3" key={row.label}>
                    <div className="mt-0.5 rounded-xl bg-[#e8edff] p-2 text-[#3e57c8]">
                      <Icon className="h-4 w-4" />
                    </div>
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-slate-500">{row.label}</p>
                      <p className="mt-1 text-base text-slate-700">{row.value}</p>
                    </div>
                  </div>
                )
              })}
            </div>

            <div className="mt-7 rounded-xl border-l-2 border-[#c26c2f] bg-white p-4">
              <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#b9581b]">{t.aiResponseTitle}</p>
              <p className="mt-2 text-sm leading-6 text-slate-600">{t.aiResponseText}</p>
            </div>

            <div className="mt-7 overflow-hidden rounded-2xl border border-[#dfe6fb]">
              <img
                alt="AI-Learn support workspace"
                className="h-44 w-full object-cover"
                src="https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=1400&q=80"
              />
            </div>
          </article>
        </section>
      </div>
    </div>
  )
}
