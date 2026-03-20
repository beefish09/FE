import { useState, type FormEvent } from 'react'
import { Mail } from 'lucide-react'
import { Link } from 'react-router-dom'

import { useAuth } from '@/features/auth/hooks/useAuth'

type ForgotPasswordFormValues = {
  email: string
}

const initialValues: ForgotPasswordFormValues = {
  email: '',
}

function isEmailValid(email: string) {
  return /\S+@\S+\.\S+/.test(email)
}

function BrandMark() {
  return (
    <div className="flex size-10 items-center justify-center rounded-2xl bg-[linear-gradient(135deg,#655CFF_0%,#4B3CE8_100%)] shadow-[0_16px_34px_-18px_rgba(87,76,255,0.95)]">
      <svg
        aria-hidden="true"
        className="size-4.5 text-white"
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

function ForgotPasswordPage() {
  const { forgotPassword, isLoading, error } = useAuth()
  const [values, setValues] = useState<ForgotPasswordFormValues>(initialValues)
  const [validationError, setValidationError] = useState<string | null>(null)
  const [message, setMessage] = useState<string | null>(null)

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    if (!isEmailValid(values.email)) {
      setValidationError('Please enter a valid email address.')
      return
    }

    setValidationError(null)
    const response = await forgotPassword(values)
    setMessage(response.message)
  }

  const formError = validationError ?? error

  return (
    <main className="flex min-h-screen items-center justify-center bg-[linear-gradient(180deg,#f5f7fb_0%,#edf2f8_100%)] px-5 py-8 font-sans text-[#151922] sm:px-8">
      <div className="w-full max-w-[408px] rounded-[2rem] border border-white/70 bg-white/95 p-7 shadow-[0_30px_80px_-48px_rgba(34,45,84,0.35)] backdrop-blur-xl sm:p-9">
        <div className="flex flex-col items-center text-center">
          <BrandMark />
          <span className="mt-4 text-[1.65rem] font-bold tracking-[-0.05em] text-[#3d3acc]">
            AILearn
          </span>

          <h1 className="mt-7 text-[1.85rem] font-bold tracking-[-0.055em] text-[#1c2027] sm:text-[2rem]">
            Forgot Password?
          </h1>
          <p className="mt-3 max-w-[290px] text-[0.98rem] font-medium leading-7 tracking-[-0.012em] text-[#687080]">
            Don't worries, we&apos;ll send you reset instructions.
          </p>
        </div>

        <form className="mt-9 space-y-5" onSubmit={handleSubmit}>
          <div className="space-y-2.5">
            <label
              className="block text-left text-[0.92rem] font-semibold tracking-[-0.015em] text-[#343a46]"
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
                placeholder="name@university.edu"
                value={values.email}
                onChange={(event) =>
                  setValues({
                    email: event.target.value,
                  })
                }
                className="h-12 w-full rounded-2xl border border-[#e6e8f0] bg-white pl-12 pr-4 text-[0.95rem] font-medium tracking-[-0.015em] text-[#1b1e24] shadow-[0_1px_1px_rgba(17,24,39,0.02)] outline-none transition placeholder:font-normal placeholder:text-[#9aa1b0] focus:border-[#6d63f7] focus:ring-4 focus:ring-[#675cff14]"
              />
            </div>
          </div>

          {formError ? (
            <p className="text-[0.92rem] font-medium tracking-[-0.012em] text-[#cf4b5f]">
              {formError}
            </p>
          ) : null}
          {message ? (
            <div className="rounded-2xl border border-[#e8eaf2] bg-[#f8f9fd] px-4 py-3 text-[0.92rem] font-medium tracking-[-0.012em] text-[#626877]">
              {message}
            </div>
          ) : null}

          <button
            type="submit"
            disabled={isLoading}
            className="flex h-12 w-full items-center justify-center gap-2 rounded-2xl bg-[linear-gradient(90deg,#5b4ef3_0%,#463de4_100%)] text-[0.97rem] font-bold tracking-[-0.02em] text-white shadow-[0_22px_40px_-24px_rgba(91,79,242,0.95)] transition hover:brightness-[1.03] active:scale-[0.995] disabled:cursor-not-allowed disabled:opacity-70"
          >
            <span>{isLoading ? 'Sending...' : 'Send Reset Link'}</span>
            <span aria-hidden="true">&rarr;</span>
          </button>
        </form>

        <div className="mt-7 h-px w-full bg-[#e8eaf2]" />

        <div className="mt-5 text-center">
          <Link
            className="inline-flex items-center gap-2 text-[0.95rem] font-medium tracking-[-0.012em] text-[#687080] transition hover:text-[#4338e8]"
            to="/login"
          >
            <span aria-hidden="true">&larr;</span>
            <span>Back to login</span>
          </Link>
        </div>

        <div className="mt-8 flex justify-center">
          <span className="inline-flex rounded-full border border-[#dedff0] bg-[#f8f7ff] px-4 py-2 text-[0.68rem] font-bold tracking-[0.18em] text-[#5d56c8]">
            SECURE AI AUTHENTICATION
          </span>
        </div>
      </div>
    </main>
  )
}

export { ForgotPasswordPage }
