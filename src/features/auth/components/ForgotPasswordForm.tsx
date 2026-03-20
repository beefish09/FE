import { useState, type FormEvent } from 'react'

import { Button } from '@/components/ui/button'
import type { ForgotPasswordPayload } from '@/features/auth/types/auth.types'

type ForgotPasswordFormProps = {
  isLoading?: boolean
  error?: string | null
  onSubmit: (values: ForgotPasswordPayload) => Promise<void> | void
}

const initialValues: ForgotPasswordPayload = {
  email: '',
}

function isEmailValid(email: string) {
  return /\S+@\S+\.\S+/.test(email)
}

export function ForgotPasswordForm({
  isLoading = false,
  error = null,
  onSubmit,
}: ForgotPasswordFormProps) {
  const [values, setValues] = useState<ForgotPasswordPayload>(initialValues)
  const [validationError, setValidationError] = useState<string | null>(null)

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    if (!isEmailValid(values.email)) {
      setValidationError('Enter a valid email address.')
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

      {validationError ? (
        <p className="text-sm text-destructive">{validationError}</p>
      ) : null}
      {error ? <p className="text-sm text-destructive">{error}</p> : null}

      <Button className="w-full" size="lg" type="submit" disabled={isLoading}>
        {isLoading ? 'Sending reset link...' : 'Send reset link'}
      </Button>
    </form>
  )
}
