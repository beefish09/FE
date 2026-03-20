import { useState, type FormEvent } from 'react'

import { Button } from '@/components/ui/button'
import type { RegisterPayload } from '@/features/auth/types/auth.types'

type RegisterFormProps = {
  isLoading?: boolean
  error?: string | null
  onSubmit: (values: RegisterPayload) => Promise<void> | void
}

const initialValues: RegisterPayload = {
  email: '',
  password: '',
  confirmPassword: '',
}

function isEmailValid(email: string) {
  return /\S+@\S+\.\S+/.test(email)
}

export function RegisterForm({
  isLoading = false,
  error = null,
  onSubmit,
}: RegisterFormProps) {
  const [values, setValues] = useState<RegisterPayload>(initialValues)
  const [validationError, setValidationError] = useState<string | null>(null)

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    if (!isEmailValid(values.email)) {
      setValidationError('Enter a valid email address.')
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
          autoComplete="new-password"
          value={values.password}
          onChange={(event) =>
            setValues((current) => ({
              ...current,
              password: event.target.value,
            }))
          }
          className="h-11 w-full rounded-xl border border-input bg-background px-4 text-sm text-foreground outline-none transition focus-visible:ring-2 focus-visible:ring-ring"
          placeholder="Create a password"
        />
      </div>

      <div className="space-y-2">
        <label
          className="text-sm font-medium text-foreground"
          htmlFor="confirmPassword"
        >
          Confirm password
        </label>
        <input
          id="confirmPassword"
          type="password"
          autoComplete="new-password"
          value={values.confirmPassword}
          onChange={(event) =>
            setValues((current) => ({
              ...current,
              confirmPassword: event.target.value,
            }))
          }
          className="h-11 w-full rounded-xl border border-input bg-background px-4 text-sm text-foreground outline-none transition focus-visible:ring-2 focus-visible:ring-ring"
          placeholder="Re-enter your password"
        />
      </div>

      {validationError ? (
        <p className="text-sm text-destructive">{validationError}</p>
      ) : null}
      {error ? <p className="text-sm text-destructive">{error}</p> : null}

      <Button className="w-full" size="lg" type="submit" disabled={isLoading}>
        {isLoading ? 'Creating account...' : 'Create account'}
      </Button>
    </form>
  )
}
