import { useState, type FormEvent } from 'react'
import { Eye, EyeOff } from 'lucide-react'
import { Link } from 'react-router-dom'

import { useAuth } from '@/features/auth/hooks/useAuth'

type FormValues = {
  email: string
  password: string
  rememberMe: boolean
}

const initialValues: FormValues = {
  email: '',
  password: '',
  rememberMe: false,
}

function isEmailValid(email: string) {
  return /\S+@\S+\.\S+/.test(email)
}

function GoogleIcon() {
  return (
    <svg
      aria-hidden="true"
      className="size-5"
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

function BrandMark() {
  return (
    <div className="flex size-8 items-center justify-center rounded-xl bg-[linear-gradient(135deg,#655CFF_0%,#4B3CE8_100%)] shadow-[0_12px_30px_-16px_rgba(87,76,255,0.9)]">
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

function LoginPage() {
  const { login, isLoading, error } = useAuth()
  const [values, setValues] = useState<FormValues>(initialValues)
  const [showPassword, setShowPassword] = useState(false)
  const [validationError, setValidationError] = useState<string | null>(null)
  const [message, setMessage] = useState<string | null>(null)

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    if (!isEmailValid(values.email)) {
      setValidationError('Please enter a valid email address.')
      return
    }

    if (!values.password) {
      setValidationError('Please enter your password.')
      return
    }

    setValidationError(null)
    const response = await login({
      email: values.email,
      password: values.password,
    })
    setMessage(response.message)
  }

  const formError = validationError ?? error

  return (
    <main className="min-h-screen bg-[#f6f5fa] font-sans text-[#16181d]">
      <div className="mx-auto flex min-h-screen max-w-[1600px] flex-col lg:grid lg:grid-cols-2">
        <section className="relative overflow-hidden border-b border-[#edeaf6] px-6 py-8 sm:px-10 sm:py-10 lg:border-b-0 lg:border-r lg:border-r-[#ece8f4] lg:px-12 lg:py-11 xl:px-16">
          <div className="pointer-events-none absolute bottom-[-14%] left-[-8%] h-[22rem] w-[22rem] rounded-full bg-[radial-gradient(circle,rgba(170,203,255,0.34)_0%,rgba(180,177,255,0.2)_28%,rgba(246,245,250,0)_72%)] blur-2xl" />
          <div className="relative flex h-full flex-col">
            <div className="flex items-center gap-3">
              <BrandMark />
              <span className="text-[2rem] font-bold tracking-[-0.05em] text-[#3d3acc]">
                AILearn
              </span>
            </div>

            <div className="mt-14 max-w-[460px] sm:mt-20 lg:mt-24">
              <h1 className="text-[2.95rem] font-bold leading-[0.98] tracking-[-0.075em] text-[#181b22] sm:text-[3.55rem] xl:text-[4.2rem]">
                <span className="block">Empowering</span>
                <span className="mt-2 block">Education with</span>
                <span className="mt-2 block font-bold text-[#4338e8]">
                  Intelligent Insights
                </span>
              </h1>

              <p className="mt-8 max-w-[420px] text-[1.02rem] font-medium leading-8 tracking-[-0.015em] text-[#626877] sm:text-[1.08rem]">
                The Cognitive Atelier where your learning journey is curated by
                precision AI.
              </p>
            </div>

            <div className="relative mt-12 flex flex-1 items-end sm:mt-16 lg:mt-10">
              <div className="relative w-full max-w-[640px] rounded-[2rem] border border-white/70 bg-[linear-gradient(180deg,rgba(255,255,255,0.86)_0%,rgba(255,255,255,0.72)_100%)] p-4 shadow-[0_28px_80px_-45px_rgba(93,96,156,0.32)] backdrop-blur-xl sm:p-5">
                <div className="absolute inset-x-8 bottom-[-18px] h-10 rounded-full bg-[radial-gradient(circle,rgba(180,201,255,0.4)_0%,rgba(180,201,255,0)_70%)] blur-xl" />

                <div className="grid gap-3 sm:grid-cols-[1.7fr_0.8fr]">
                  <div className="rounded-2xl bg-[#ffffffcf] p-3 shadow-[inset_0_1px_0_rgba(255,255,255,0.8)]">
                    <div className="flex items-center gap-3">
                      <div className="flex gap-2">
                        <span className="size-1.5 rounded-full bg-[#d54f4f]" />
                        <span className="size-1.5 rounded-full bg-[#b0c1ff]" />
                        <span className="size-1.5 rounded-full bg-[#c8c7ff]" />
                      </div>
                      <div className="h-2 w-24 rounded-full bg-[#e7e4f4]" />
                    </div>
                  </div>

                  <div className="rounded-2xl bg-[#edeafc] p-4">
                    <div className="ml-auto h-2.5 w-16 rounded-full bg-[#948de8]" />
                  </div>
                </div>

                <div className="mt-3 grid gap-3 sm:grid-cols-[1.6fr_0.75fr]">
                  <div className="rounded-[1.45rem] bg-[#ffffffb8] p-4">
                    <div className="h-4 w-28 rounded-full bg-[#e0deed]" />
                    <div className="relative mt-4 h-36 overflow-hidden rounded-[1rem] bg-[linear-gradient(180deg,rgba(241,241,248,0.9)_0%,rgba(238,243,255,0.78)_100%)] sm:h-44">
                      <div className="absolute inset-y-4 left-4 right-4 rounded-[0.9rem] bg-[linear-gradient(90deg,rgba(222,220,243,0.52)_0%,rgba(255,255,255,0.9)_45%,rgba(221,233,255,0.42)_100%)]" />
                      <div className="absolute inset-x-7 bottom-0 top-8 flex items-end gap-2 opacity-80">
                        <span className="w-2 rounded-t-full bg-[#edf0fb]" style={{ height: '48%' }} />
                        <span className="w-2 rounded-t-full bg-[#ecf0ff]" style={{ height: '54%' }} />
                        <span className="w-2 rounded-t-full bg-[#eef2ff]" style={{ height: '46%' }} />
                        <span className="w-2 rounded-t-full bg-[#e8eefc]" style={{ height: '61%' }} />
                        <span className="w-2 rounded-t-full bg-[#eef4ff]" style={{ height: '42%' }} />
                        <span className="w-2 rounded-t-full bg-[#e5ebfb]" style={{ height: '76%' }} />
                        <span className="w-2 rounded-t-full bg-[#e0e7ff]" style={{ height: '67%' }} />
                        <span className="w-2 rounded-t-full bg-[#d8e6ff]" style={{ height: '82%' }} />
                        <span className="w-2 rounded-t-full bg-[#d4e8ff]" style={{ height: '58%' }} />
                        <span className="w-2 rounded-t-full bg-[#dae9ff]" style={{ height: '73%' }} />
                        <span className="w-2 rounded-t-full bg-[#d8e6ff]" style={{ height: '89%' }} />
                        <span className="w-2 rounded-t-full bg-[#e1ecff]" style={{ height: '63%' }} />
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-col gap-3">
                    <div className="rounded-[1.35rem] bg-[#f7f8fe] p-4">
                      <div className="size-7 rounded-full bg-[#b8cae8]" />
                      <div className="mt-4 h-2 w-full rounded-full bg-[#d2d8ea]" />
                    </div>

                    <div className="rounded-[1.35rem] bg-[#e9f3f8] p-4">
                      <div className="size-7 rounded-full bg-[#48c2e9]" />
                      <div className="mt-4 h-2 w-full rounded-full bg-[#cceefd]" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="flex min-h-[10vh] items-start justify-center px-6 pt-6 pb-10 sm:px-10 sm:pt-6 lg:px-12 lg:pt-10 xl:px-16 xl:pt-12">
          <div className="flex w-full max-w-[440px] flex-col">
            <div>
              <h2 className="text-[2.25rem] font-bold tracking-[-0.065em] text-[#1b1f27]">
                Welcome Back
              </h2>
              <p className="mt-3 text-[1rem] font-medium leading-7 tracking-[-0.012em] text-[#6a7080]">
                Please enter your details to access your atelier.
              </p>
            </div>

            <form className="mt-10 space-y-5" onSubmit={handleSubmit}>
              <div className="space-y-2.5">
                <label
                  className="block text-[0.92rem] font-semibold tracking-[-0.015em] text-[#343a46]"
                  htmlFor="email"
                >
                  Email
                </label>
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
                  className="h-12 w-full rounded-2xl border border-[#e7e5f0] bg-white px-4 text-[0.96rem] font-medium tracking-[-0.015em] text-[#1b1e24] shadow-[0_1px_1px_rgba(17,24,39,0.02)] outline-none transition placeholder:font-normal placeholder:text-[#9ca3b4] focus:border-[#7a71f4] focus:ring-4 focus:ring-[#675cff1a]"
                />
              </div>

              <div className="space-y-2.5">
                <div className="flex items-center justify-between gap-4">
                  <label
                    className="block text-[0.92rem] font-semibold tracking-[-0.015em] text-[#343a46]"
                    htmlFor="password"
                  >
                    Password
                  </label>
                  <Link
                    className="text-[0.78rem] font-bold tracking-[-0.01em] text-[#4338e8] transition hover:text-[#342ad4]"
                    to="/forgot-password"
                  >
                    Forgot Password?
                  </Link>
                </div>
                <div className="relative">
                  <input
                    id="password"
                    type={showPassword ? 'text' : 'password'}
                    autoComplete="current-password"
                    placeholder="Enter your password"
                    value={values.password}
                    onChange={(event) =>
                      setValues((current) => ({
                        ...current,
                        password: event.target.value,
                      }))
                    }
                    className="h-12 w-full rounded-2xl border border-[#e7e5f0] bg-white px-4 pr-12 text-[0.96rem] font-medium tracking-[-0.015em] text-[#1b1e24] shadow-[0_1px_1px_rgba(17,24,39,0.02)] outline-none transition placeholder:font-normal placeholder:text-[#858c99] focus:border-[#7a71f4] focus:ring-4 focus:ring-[#675cff1a]"
                  />
                  <button
                    type="button"
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                    aria-pressed={showPassword}
                    onClick={() => setShowPassword((current) => !current)}
                    className="absolute inset-y-0 right-0 flex w-12 items-center justify-center rounded-r-2xl text-[#8d93a4] transition hover:text-[#4f46e5] focus:outline-none"
                  >
                    {showPassword ? (
                      <EyeOff className="size-4.5" strokeWidth={2} />
                    ) : (
                      <Eye className="size-4.5" strokeWidth={2} />
                    )}
                  </button>
                </div>
              </div>

              <div className="flex items-center gap-2.5">
                <input
                  id="rememberMe"
                  type="checkbox"
                  checked={values.rememberMe}
                  onChange={(event) =>
                    setValues((current) => ({
                      ...current,
                      rememberMe: event.target.checked,
                    }))
                  }
                  className="size-4 rounded-[0.35rem] border border-[#d9d7e8] bg-white text-[#4a3ff0] outline-none focus:ring-4 focus:ring-[#675cff1a]"
                />
                <label
                  className="text-[0.92rem] font-medium tracking-[-0.012em] text-[#555d6b]"
                  htmlFor="rememberMe"
                >
                  Remember Me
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
                className="h-12 w-full rounded-2xl bg-[linear-gradient(90deg,#5d4ff2_0%,#4f46e5_100%)] text-[0.97rem] font-bold tracking-[-0.02em] text-white shadow-[0_18px_34px_-20px_rgba(91,79,242,0.85)] transition hover:brightness-[1.03] active:scale-[0.995] disabled:cursor-not-allowed disabled:opacity-70"
              >
                {isLoading ? 'Signing In...' : 'Sign In'}
              </button>

              <div className="flex items-center gap-4 pt-1">
                <div className="h-px flex-1 bg-[#ebe8f2]" />
                <span className="text-[0.72rem] font-bold tracking-[0.28em] text-[#9ca3b0]">
                  OR
                </span>
                <div className="h-px flex-1 bg-[#ebe8f2]" />
              </div>

              <button
                type="button"
                className="flex h-12 w-full items-center justify-center gap-3 rounded-2xl border border-[#ebe8f2] bg-[#fffefd] text-[0.95rem] font-semibold tracking-[-0.015em] text-[#252a32] shadow-[0_1px_1px_rgba(17,24,39,0.02)] transition hover:bg-white hover:shadow-[0_10px_24px_-20px_rgba(17,24,39,0.3)] active:scale-[0.995]"
              >
                <GoogleIcon />
                <span>Continue with Google</span>
              </button>
            </form>

            <p className="mt-9 text-center text-[0.95rem] font-medium tracking-[-0.012em] text-[#616877]">
              Don&apos;t have an account?{' '}
              <Link
                className="font-bold text-[#4338e8] transition hover:text-[#342ad4]"
                to="/register"
              >
                Register
              </Link>
            </p>

            <div className="mt-12 flex items-center justify-center gap-5 text-[0.92rem] font-medium tracking-[-0.01em] text-[#a1a8b5] sm:mt-20">
              <Link className="transition hover:text-[#767e8d]" to="/privacy-policy">
                Privacy Policy
              </Link>
              <Link className="transition hover:text-[#767e8d]" to="/terms-of-service">
                Terms of Service
              </Link>
              <Link className="transition hover:text-[#767e8d]" to="/contact">
                Contact
              </Link>
            </div>
          </div>
        </section>
      </div>
    </main>
  )
}

export { LoginPage }

export default LoginPage
