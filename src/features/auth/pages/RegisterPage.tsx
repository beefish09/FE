import { useState, type FormEvent } from 'react'
import {
  Apple,
  BriefcaseBusiness,
  ChevronDown,
  Eye,
  EyeOff,
  Mail,
  Phone,
  Star,
} from 'lucide-react'
import { Link } from 'react-router-dom'

import { useAuth } from '@/features/auth/hooks/useAuth'

type RegisterFormValues = {
  firstName: string
  lastName: string
  email: string
  phoneNumber: string
  role: string
  password: string
  confirmPassword: string
  acceptedTerms: boolean
}

const initialValues: RegisterFormValues = {
  firstName: '',
  lastName: '',
  email: '',
  phoneNumber: '',
  role: '',
  password: '',
  confirmPassword: '',
  acceptedTerms: false,
}

function isEmailValid(email: string) {
  return /\S+@\S+\.\S+/.test(email)
}

function BrandMark() {
  return (
    <div className="flex size-9 items-center justify-center rounded-xl bg-white/14 shadow-[0_18px_40px_-24px_rgba(0,0,0,0.45)] ring-1 ring-white/20 backdrop-blur-sm">
      <svg
        aria-hidden="true"
        className="size-4 text-white"
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M12 3.75c.248 2.678.861 4.062 1.905 5.095C14.938 9.89 16.322 10.503 19 10.75c-2.678.248-4.062.861-5.095 1.905C12.86 13.688 12.248 15.072 12 17.75c-.248-2.678-.861-4.062-1.905-5.095C9.062 11.61 7.678 10.997 5 10.75c2.678-.248 4.062-.861 5.095-1.905C11.14 7.812 11.752 6.428 12 3.75Z"
          fill="currentColor"
          opacity="0.95"
        />
        <path
          d="M18 4.5c.109 1.18.379 1.79.84 2.245.455.46 1.065.73 2.245.84-1.18.109-1.79.379-2.245.84-.46.455-.73 1.065-.84 2.245-.109-1.18-.379-1.79-.84-2.245-.455-.46-1.065-.73-2.245-.84 1.18-.109 1.79-.379 2.245-.84.46-.455.73-1.065.84-2.245Z"
          fill="currentColor"
          opacity="0.8"
        />
      </svg>
    </div>
  )
}

function GoogleIcon() {
  return (
    <svg
      aria-hidden="true"
      className="size-4.5"
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M21.805 12.23c0-.682-.061-1.337-.175-1.966H12v3.72h5.503a4.708 4.708 0 0 1-2.04 3.09v2.567h3.301c1.932-1.78 3.041-4.402 3.041-7.411Z"
        fill="#4285F4"
      />
      <path
        d="M12 22c2.76 0 5.075-.915 6.766-2.478l-3.301-2.567c-.916.614-2.087.977-3.465.977-2.657 0-4.907-1.794-5.71-4.205H2.877v2.647A10.214 10.214 0 0 0 12 22Z"
        fill="#34A853"
      />
      <path
        d="M6.29 13.727A6.142 6.142 0 0 1 5.97 12c0-.6.11-1.18.32-1.727V7.626H2.877A10.214 10.214 0 0 0 1.8 12c0 1.648.394 3.208 1.077 4.374l3.413-2.647Z"
        fill="#FBBC04"
      />
      <path
        d="M12 6.068c1.5 0 2.846.515 3.906 1.526l2.928-2.928C17.07 3.03 14.755 2 12 2a10.214 10.214 0 0 0-9.123 5.626l3.413 2.647c.803-2.411 3.053-4.205 5.71-4.205Z"
        fill="#EA4335"
      />
    </svg>
  )
}

function RegisterPage() {
  const { register, isLoading, error } = useAuth()
  const [values, setValues] = useState<RegisterFormValues>(initialValues)
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)
  const [validationError, setValidationError] = useState<string | null>(null)
  const [message, setMessage] = useState<string | null>(null)

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    if (!values.firstName.trim() || !values.lastName.trim()) {
      setValidationError('Please enter your first and last name.')
      return
    }

    if (!isEmailValid(values.email)) {
      setValidationError('Please enter a valid email address.')
      return
    }

    if (!values.phoneNumber.trim()) {
      setValidationError('Please enter your phone number.')
      return
    }

    if (!values.role) {
      setValidationError('Please select your role.')
      return
    }

    if (values.password.length < 8) {
      setValidationError('Password must be at least 8 characters long.')
      return
    }

    if (values.password !== values.confirmPassword) {
      setValidationError('Passwords do not match.')
      return
    }

    if (!values.acceptedTerms) {
      setValidationError('Please accept the terms and privacy policy.')
      return
    }

    setValidationError(null)

    const response = await register({
      email: values.email,
      password: values.password,
      confirmPassword: values.confirmPassword,
    })

    setMessage(response.message)
  }

  const formError = validationError ?? error

  return (
    <main className="min-h-screen bg-[#f3f4f8] font-sans text-[#141821]">
      <div className="mx-auto flex min-h-screen max-w-[1600px] flex-col lg:grid lg:grid-cols-[0.98fr_1.02fr]">
        <section className="relative overflow-hidden bg-[linear-gradient(180deg,#5647f5_0%,#4338e8_38%,#352cd1_100%)] px-6 py-8 text-white sm:px-10 sm:py-10 lg:border-r lg:border-r-white/10 lg:px-12 lg:py-11 xl:px-16">
          <div className="pointer-events-none absolute inset-x-0 bottom-[-14%] h-[19rem] bg-[radial-gradient(circle_at_52%_38%,rgba(151,216,255,0.42),rgba(125,106,255,0.18)_34%,rgba(67,56,232,0)_72%)] blur-3xl" />
          <div className="pointer-events-none absolute -right-24 top-24 h-72 w-72 rounded-full bg-white/10 blur-3xl" />

          <div className="relative flex h-full flex-col">
            <div className="flex items-center gap-3">
              <BrandMark />
              <span className="text-[1.9rem] font-bold tracking-[-0.055em] text-white">
                AILearn
              </span>
            </div>

            <div className="mt-14 max-w-[520px] sm:mt-18 lg:mt-24">
              <h1 className="text-[3rem] font-extrabold leading-[0.98] tracking-[-0.07em] text-white sm:text-[3.75rem] xl:text-[4.35rem]">
                <span className="block">Master your</span>
                <span className="mt-2 block">future with AI-</span>
                <span className="mt-2 block">guided learning.</span>
              </h1>

              <p className="mt-8 max-w-[470px] text-[1.03rem] font-medium leading-8 tracking-[-0.015em] text-white/78 sm:text-[1.08rem]">
                Join a community of students and educators at the Cognitive
                Atelier, where every lesson is curated for your unique
                potential.
              </p>
            </div>

            <div className="mt-10 max-w-[430px] rounded-[1.75rem] border border-white/18 bg-white/12 p-5 shadow-[0_24px_70px_-32px_rgba(10,12,52,0.8)] ring-1 ring-white/10 backdrop-blur-xl sm:mt-12 sm:p-6">
              <div className="flex gap-1.5 text-[#ffcb67]">
                {Array.from({ length: 5 }).map((_, index) => (
                  <Star key={index} className="size-4 fill-current" strokeWidth={1.5} />
                ))}
              </div>

              <p className="mt-4 text-[0.98rem] leading-7 tracking-[-0.014em] text-white/88">
                “AILearn made our learner onboarding feel intentional from day
                one. The structure, recommendations, and progress guidance feel
                like a thoughtful academic companion.”
              </p>

              <div className="mt-5 flex items-center gap-3">
                <div className="flex size-11 items-center justify-center rounded-full bg-white/16 text-sm font-semibold text-white ring-1 ring-white/20">
                  ER
                </div>
                <div>
                  <p className="text-sm font-semibold tracking-[-0.015em] text-white">
                    Elena Rodriguez
                  </p>
                  <p className="text-sm tracking-[-0.012em] text-white/68">
                    MSc Academic Staff
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-10 flex flex-wrap items-center justify-between gap-4 pt-2 text-sm tracking-[-0.012em] text-white/72 lg:mt-auto">
              <p>&copy; 2024 AILearn Atelier</p>
              <div className="flex items-center gap-5">
                <Link className="transition hover:text-white" to="/privacy-policy">
                  Privacy
                </Link>
                <Link className="transition hover:text-white" to="/terms-of-service">
                  Terms
                </Link>
              </div>
            </div>
          </div>
        </section>

        <section className="flex items-start justify-center bg-[#f7f8fb] px-6 pt-6 pb-10 sm:px-10 sm:pt-8 lg:px-12 lg:pt-12 xl:px-16 xl:pt-14">
          <div className="w-full max-w-[460px]">
            <div>
              <h2 className="text-[2.15rem] font-bold tracking-[-0.065em] text-[#191d25] sm:text-[2.3rem]">
                Create your account
              </h2>
              <p className="mt-3 text-[1rem] font-medium leading-7 tracking-[-0.012em] text-[#6c7381]">
                Welcome! Let&apos;s get your learning profile set up.
              </p>
            </div>

            <form className="mt-9 space-y-5" onSubmit={handleSubmit}>
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-2.5">
                  <label
                    className="block text-[0.92rem] font-semibold tracking-[-0.015em] text-[#343a46]"
                    htmlFor="firstName"
                  >
                    First Name
                  </label>
                  <input
                    id="firstName"
                    type="text"
                    autoComplete="given-name"
                    placeholder="First name"
                    value={values.firstName}
                    onChange={(event) =>
                      setValues((current) => ({
                        ...current,
                        firstName: event.target.value,
                      }))
                    }
                    className="h-11 w-full rounded-2xl border border-[#e6e8f0] bg-white px-4 text-[0.95rem] font-medium tracking-[-0.015em] text-[#1b1e24] shadow-[0_1px_1px_rgba(17,24,39,0.02)] outline-none transition placeholder:font-normal placeholder:text-[#9aa1b0] focus:border-[#6d63f7] focus:ring-4 focus:ring-[#675cff14]"
                  />
                </div>

                <div className="space-y-2.5">
                  <label
                    className="block text-[0.92rem] font-semibold tracking-[-0.015em] text-[#343a46]"
                    htmlFor="lastName"
                  >
                    Last Name
                  </label>
                  <input
                    id="lastName"
                    type="text"
                    autoComplete="family-name"
                    placeholder="Last name"
                    value={values.lastName}
                    onChange={(event) =>
                      setValues((current) => ({
                        ...current,
                        lastName: event.target.value,
                      }))
                    }
                    className="h-11 w-full rounded-2xl border border-[#e6e8f0] bg-white px-4 text-[0.95rem] font-medium tracking-[-0.015em] text-[#1b1e24] shadow-[0_1px_1px_rgba(17,24,39,0.02)] outline-none transition placeholder:font-normal placeholder:text-[#9aa1b0] focus:border-[#6d63f7] focus:ring-4 focus:ring-[#675cff14]"
                  />
                </div>
              </div>

              <div className="space-y-2.5">
                <label
                  className="block text-[0.92rem] font-semibold tracking-[-0.015em] text-[#343a46]"
                  htmlFor="email"
                >
                  Email Address
                </label>
                <div className="relative">
                  <Mail className="pointer-events-none absolute left-4 top-1/2 size-4.5 -translate-y-1/2 text-[#8e95a6]" />
                  <input
                    id="email"
                    type="email"
                    autoComplete="email"
                    placeholder="name@example.com"
                    value={values.email}
                    onChange={(event) =>
                      setValues((current) => ({
                        ...current,
                        email: event.target.value,
                      }))
                    }
                    className="h-11 w-full rounded-2xl border border-[#e6e8f0] bg-white pl-12 pr-4 text-[0.95rem] font-medium tracking-[-0.015em] text-[#1b1e24] shadow-[0_1px_1px_rgba(17,24,39,0.02)] outline-none transition placeholder:font-normal placeholder:text-[#9aa1b0] focus:border-[#6d63f7] focus:ring-4 focus:ring-[#675cff14]"
                  />
                </div>
              </div>

              <div className="space-y-2.5">
                <label
                  className="block text-[0.92rem] font-semibold tracking-[-0.015em] text-[#343a46]"
                  htmlFor="phoneNumber"
                >
                  Phone Number
                </label>
                <div className="relative">
                  <Phone className="pointer-events-none absolute left-4 top-1/2 size-4.5 -translate-y-1/2 text-[#8e95a6]" />
                  <input
                    id="phoneNumber"
                    type="tel"
                    autoComplete="tel"
                    placeholder="+1 (555) 000-0000"
                    value={values.phoneNumber}
                    onChange={(event) =>
                      setValues((current) => ({
                        ...current,
                        phoneNumber: event.target.value,
                      }))
                    }
                    className="h-11 w-full rounded-2xl border border-[#e6e8f0] bg-white pl-12 pr-4 text-[0.95rem] font-medium tracking-[-0.015em] text-[#1b1e24] shadow-[0_1px_1px_rgba(17,24,39,0.02)] outline-none transition placeholder:font-normal placeholder:text-[#9aa1b0] focus:border-[#6d63f7] focus:ring-4 focus:ring-[#675cff14]"
                  />
                </div>
              </div>

              <div className="space-y-2.5">
                <label
                  className="block text-[0.92rem] font-semibold tracking-[-0.015em] text-[#343a46]"
                  htmlFor="role"
                >
                  Role selection dropdown
                </label>
                <div className="relative">
                  <BriefcaseBusiness className="pointer-events-none absolute left-4 top-1/2 size-4.5 -translate-y-1/2 text-[#8e95a6]" />
                  <select
                    id="role"
                    value={values.role}
                    onChange={(event) =>
                      setValues((current) => ({
                        ...current,
                        role: event.target.value,
                      }))
                    }
                    className="h-11 w-full appearance-none rounded-2xl border border-[#e6e8f0] bg-white pl-12 pr-12 text-[0.95rem] font-medium tracking-[-0.015em] text-[#1b1e24] shadow-[0_1px_1px_rgba(17,24,39,0.02)] outline-none transition focus:border-[#6d63f7] focus:ring-4 focus:ring-[#675cff14]"
                  >
                    <option value="" disabled>
                      Select your role
                    </option>
                    <option value="student">Student</option>
                    <option value="teacher">Teacher</option>
                    <option value="parent">Parent</option>
                    <option value="admin">Admin</option>
                  </select>
                  <ChevronDown className="pointer-events-none absolute right-4 top-1/2 size-4.5 -translate-y-1/2 text-[#8e95a6]" />
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-2.5">
                  <label
                    className="block text-[0.92rem] font-semibold tracking-[-0.015em] text-[#343a46]"
                    htmlFor="password"
                  >
                    Password
                  </label>
                  <div className="relative">
                    <input
                      id="password"
                      type={showPassword ? 'text' : 'password'}
                      autoComplete="new-password"
                      placeholder="Create password"
                      value={values.password}
                      onChange={(event) =>
                        setValues((current) => ({
                          ...current,
                          password: event.target.value,
                        }))
                      }
                      className="h-11 w-full rounded-2xl border border-[#e6e8f0] bg-white px-4 pr-12 text-[0.95rem] font-medium tracking-[-0.015em] text-[#1b1e24] shadow-[0_1px_1px_rgba(17,24,39,0.02)] outline-none transition placeholder:font-normal placeholder:text-[#9aa1b0] focus:border-[#6d63f7] focus:ring-4 focus:ring-[#675cff14]"
                    />
                    <button
                      type="button"
                      aria-label={showPassword ? 'Hide password' : 'Show password'}
                      aria-pressed={showPassword}
                      onClick={() => setShowPassword((current) => !current)}
                      className="absolute inset-y-0 right-0 flex w-11 items-center justify-center rounded-r-2xl text-[#8d93a4] transition hover:text-[#4f46e5] focus:outline-none"
                    >
                      {showPassword ? (
                        <EyeOff className="size-4.5" strokeWidth={2} />
                      ) : (
                        <Eye className="size-4.5" strokeWidth={2} />
                      )}
                    </button>
                  </div>
                </div>

                <div className="space-y-2.5">
                  <label
                    className="block text-[0.92rem] font-semibold tracking-[-0.015em] text-[#343a46]"
                    htmlFor="confirmPassword"
                  >
                    Confirm Password
                  </label>
                  <div className="relative">
                    <input
                      id="confirmPassword"
                      type={showConfirmPassword ? 'text' : 'password'}
                      autoComplete="new-password"
                      placeholder="Confirm password"
                      value={values.confirmPassword}
                      onChange={(event) =>
                        setValues((current) => ({
                          ...current,
                          confirmPassword: event.target.value,
                        }))
                      }
                      className="h-11 w-full rounded-2xl border border-[#e6e8f0] bg-white px-4 pr-12 text-[0.95rem] font-medium tracking-[-0.015em] text-[#1b1e24] shadow-[0_1px_1px_rgba(17,24,39,0.02)] outline-none transition placeholder:font-normal placeholder:text-[#9aa1b0] focus:border-[#6d63f7] focus:ring-4 focus:ring-[#675cff14]"
                    />
                    <button
                      type="button"
                      aria-label={
                        showConfirmPassword
                          ? 'Hide confirm password'
                          : 'Show confirm password'
                      }
                      aria-pressed={showConfirmPassword}
                      onClick={() =>
                        setShowConfirmPassword((current) => !current)
                      }
                      className="absolute inset-y-0 right-0 flex w-11 items-center justify-center rounded-r-2xl text-[#8d93a4] transition hover:text-[#4f46e5] focus:outline-none"
                    >
                      {showConfirmPassword ? (
                        <EyeOff className="size-4.5" strokeWidth={2} />
                      ) : (
                        <Eye className="size-4.5" strokeWidth={2} />
                      )}
                    </button>
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-3 rounded-2xl border border-[#ebeaf3] bg-white/72 px-4 py-3">
                <input
                  id="acceptedTerms"
                  type="checkbox"
                  checked={values.acceptedTerms}
                  onChange={(event) =>
                    setValues((current) => ({
                      ...current,
                      acceptedTerms: event.target.checked,
                    }))
                  }
                  className="mt-0.5 size-4 rounded-[0.35rem] border border-[#d9d7e8] bg-white text-[#4a3ff0] outline-none focus:ring-4 focus:ring-[#675cff14]"
                />
                <label
                  className="text-[0.88rem] leading-6 tracking-[-0.012em] text-[#626978]"
                  htmlFor="acceptedTerms"
                >
                  I agree to the{' '}
                  <Link
                    className="font-semibold text-[#4338e8] transition hover:text-[#342ad4]"
                    to="/terms-of-service"
                  >
                    Terms and Conditions
                  </Link>{' '}
                  and the{' '}
                  <Link
                    className="font-semibold text-[#4338e8] transition hover:text-[#342ad4]"
                    to="/privacy-policy"
                  >
                    Privacy Policy
                  </Link>
                  .
                </label>
              </div>

              {formError ? (
                <p className="text-[0.92rem] font-medium tracking-[-0.012em] text-[#cf4b5f]">
                  {formError}
                </p>
              ) : null}
              {message ? (
                <p className="text-[0.92rem] font-medium tracking-[-0.012em] text-[#626877]">
                  {message}
                </p>
              ) : null}

              <button
                type="submit"
                disabled={isLoading}
                className="flex h-12 w-full items-center justify-center gap-2 rounded-2xl bg-[linear-gradient(90deg,#5b4ef3_0%,#463de4_100%)] text-[0.97rem] font-bold tracking-[-0.02em] text-white shadow-[0_22px_40px_-24px_rgba(91,79,242,0.95)] transition hover:brightness-[1.03] active:scale-[0.995] disabled:cursor-not-allowed disabled:opacity-70"
              >
                <span>{isLoading ? 'Registering...' : 'Register'}</span>
                <span aria-hidden="true">&rarr;</span>
              </button>

              <div className="flex items-center gap-4 pt-1">
                <div className="h-px flex-1 bg-[#e8e8f1]" />
                <span className="text-[0.72rem] font-bold tracking-[0.28em] text-[#9ea4b1]">
                  OR
                </span>
                <div className="h-px flex-1 bg-[#e8e8f1]" />
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                <button
                  type="button"
                  className="flex h-11 items-center justify-center gap-2.5 rounded-2xl border border-[#e7e8f0] bg-white text-[0.94rem] font-semibold tracking-[-0.015em] text-[#252a32] shadow-[0_1px_1px_rgba(17,24,39,0.02)] transition hover:bg-[#fcfcff] hover:shadow-[0_10px_24px_-20px_rgba(17,24,39,0.28)] active:scale-[0.995]"
                >
                  <GoogleIcon />
                  <span>Google</span>
                </button>

                <button
                  type="button"
                  className="flex h-11 items-center justify-center gap-2.5 rounded-2xl border border-[#e7e8f0] bg-white text-[0.94rem] font-semibold tracking-[-0.015em] text-[#252a32] shadow-[0_1px_1px_rgba(17,24,39,0.02)] transition hover:bg-[#fcfcff] hover:shadow-[0_10px_24px_-20px_rgba(17,24,39,0.28)] active:scale-[0.995]"
                >
                  <Apple className="size-4.5" strokeWidth={2} />
                  <span>Apple ID</span>
                </button>
              </div>
            </form>

            <p className="mt-8 text-center text-[0.95rem] font-medium tracking-[-0.012em] text-[#616877]">
              Already have an account?{' '}
              <Link
                className="font-bold text-[#4338e8] transition hover:text-[#342ad4]"
                to="/login"
              >
                Login
              </Link>
            </p>
          </div>
        </section>
      </div>
    </main>
  )
}

export { RegisterPage }
