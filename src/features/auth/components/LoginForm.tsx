import { useState, type FormEvent } from 'react'

import { Button } from '@/components/ui/button'
import type { AuthCredentials } from '@/features/auth/types/auth.types'

type LoginFormProps = {
  isLoading?: boolean
  error?: string | null
  onSubmit: (values: AuthCredentials) => Promise<void> | void
}

type FormState = AuthCredentials

const initialValues: FormState = {
  email: '',
  password: '',
}

function isEmailValid(email: string) {
  return /\S+@\S+\.\S+/.test(email)
}

export function LoginForm({
  isLoading = false,
  error = null,
  onSubmit,
}: LoginFormProps) {
  const [values, setValues] = useState<FormState>(initialValues)
  const [validationError, setValidationError] = useState<string | null>(null)

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    if (!isEmailValid(values.email)) {
      setValidationError('Enter a valid email address.')
      return
    }

    if (!values.password) {
      setValidationError('Password is required.')
      return
    }

    setValidationError(null)
    await onSubmit(values)
  }

  return (
    <form className="space-y-5" onSubmit={handleSubmit}>
      <div className="space-y-2">
        <label className="text-sm font-medium text-foreground" htmlFor="email">
          Email
        </label>
        <input
          id="email"
          type="email"
          autoComplete="email"
          value={values.email}
          onChange={(event) =>
            setValues((current) => ({ ...current, email: event.target.value }))
          }
          className="h-11 w-full rounded-xl border border-input bg-background px-4 text-sm text-foreground outline-none transition focus-visible:ring-2 focus-visible:ring-ring"
          placeholder="you@example.com"
        />
      </div>

      <div className="space-y-2">
        <label
          className="text-sm font-medium text-foreground"
          htmlFor="password"
        >
          Password
        </label>
        <input
          id="password"
          type="password"
          autoComplete="current-password"
          value={values.password}
          onChange={(event) =>
            setValues((current) => ({
              ...current,
              password: event.target.value,
            }))
          }
          className="h-11 w-full rounded-xl border border-input bg-background px-4 text-sm text-foreground outline-none transition focus-visible:ring-2 focus-visible:ring-ring"
          placeholder="Enter your password"
        />
      </div>

      {validationError ? (
        <p className="text-sm text-destructive">{validationError}</p>
      ) : null}
      {error ? <p className="text-sm text-destructive">{error}</p> : null}

      <Button className="w-full" size="lg" type="submit" disabled={isLoading}>
        {isLoading ? 'Signing in...' : 'Sign in'}
      </Button>
    </form>
  )
}
