import { AppShell } from '@/components/layout/app-shell'
import { ApiBootstrapCard } from '@/features/home/components/api-bootstrap-card'
import { StarterOverviewCard } from '@/features/home/components/starter-overview-card'
import { useHealthCheck } from '@/features/home/hooks/use-health-check'

export function HomePage() {
  const healthCheck = useHealthCheck()
  const apiBaseUrl = import.meta.env.VITE_API_BASE_URL ?? 'Not configured'

  return (
    <AppShell
      eyebrow="Frontend Starter"
      title="Build feature modules with confidence"
      description="This React and TypeScript starter keeps shared UI and app wiring lean while feature folders own their pages, services, hooks, types, and domain components."
    >
      <div className="grid gap-6 xl:grid-cols-[1.15fr_0.85fr]">
        <StarterOverviewCard />
        <ApiBootstrapCard apiBaseUrl={apiBaseUrl} {...healthCheck} />
      </div>
    </AppShell>
  )
}
