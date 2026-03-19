import { RefreshCcw, ShieldCheck } from 'lucide-react'

import type { HealthStatus } from '@/features/home/types/system'

type ApiBootstrapCardProps = {
  apiBaseUrl: string
  data: HealthStatus | null
  error: string | null
  isLoading: boolean
}

export function ApiBootstrapCard({
  apiBaseUrl,
  data,
  error,
  isLoading,
}: ApiBootstrapCardProps) {
  return (
    <div className="rounded-[28px] border border-border/80 bg-card/95 p-6 shadow-[0_18px_60px_-40px_rgba(23,33,38,0.35)]">
      <div className="flex items-center gap-3">
        <div className="rounded-2xl bg-accent/70 p-3 text-accent-foreground">
          <ShieldCheck className="size-5" />
        </div>
        <div>
          <h2 className="text-lg font-semibold text-foreground">
            API bootstrap status
          </h2>
          <p className="text-sm text-muted-foreground">
            Axios service layer with loading, success, and error states.
          </p>
        </div>
      </div>

      <div className="mt-6 rounded-2xl border border-border/70 bg-background/80 p-4">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-muted-foreground">
          Base URL
        </p>
        <p className="mt-2 break-all text-sm text-foreground">{apiBaseUrl}</p>
      </div>

      <div className="mt-4 rounded-2xl border border-border/70 bg-background/80 p-4">
        <div className="flex items-center gap-2 text-sm font-medium text-foreground">
          <RefreshCcw className="size-4" />
          Health check
        </div>

        {isLoading ? (
          <p className="mt-3 text-sm text-muted-foreground">
            Checking backend connection...
          </p>
        ) : null}

        {data ? (
          <div className="mt-3 space-y-2 text-sm">
            <p className="text-foreground">API connection succeeded.</p>
            <p className="text-muted-foreground">Message: {data.message}</p>
            <p className="text-muted-foreground">Source: {data.source}</p>
          </div>
        ) : null}

        {error ? <p className="mt-3 text-sm text-destructive">{error}</p> : null}
      </div>
    </div>
  )
}
