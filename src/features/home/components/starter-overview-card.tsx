import { ArrowRight, FolderTree } from 'lucide-react'

import { Button } from '@/components/ui/button'

const folderGroups = [
  'app: router and app-level providers',
  'components: shared layout and UI primitives',
  'features/home: page, hook, service, and types',
  'hooks: shared hooks only',
  'services: shared infrastructure only',
  'types: shared contracts only',
  'lib: cross-feature utilities',
]

export function StarterOverviewCard() {
  return (
    <section className="rounded-[28px] border border-border/80 bg-card/95 p-6 shadow-[0_18px_60px_-40px_rgba(23,33,38,0.35)] sm:p-8">
      <div className="flex items-start justify-between gap-4">
        <div className="space-y-3">
          <h2 className="text-2xl font-semibold tracking-tight text-foreground">
            Project starter
          </h2>
          <p className="max-w-2xl text-sm leading-7 text-muted-foreground">
            We replaced the Vite demo with a clean production-ready entry
            point, alias support, routing, reusable UI primitives, and API
            scaffolding.
          </p>
        </div>
        <div className="rounded-2xl bg-secondary p-3 text-secondary-foreground">
          <FolderTree className="size-5" />
        </div>
      </div>

      <div className="mt-8 grid gap-3 sm:grid-cols-2">
        {folderGroups.map((item) => (
          <div
            key={item}
            className="rounded-2xl border border-border/70 bg-background/80 px-4 py-4 text-sm text-muted-foreground"
          >
            {item}
          </div>
        ))}
      </div>

      <div className="mt-8 flex flex-col gap-3 sm:flex-row">
        <Button asChild size="lg">
          <a
            href="https://ui.shadcn.com/docs"
            target="_blank"
            rel="noreferrer"
          >
            Open shadcn docs
            <ArrowRight className="size-4" />
          </a>
        </Button>
        <Button asChild variant="outline" size="lg">
          <a
            href="https://tailwindcss.com/docs/installation/using-vite"
            target="_blank"
            rel="noreferrer"
          >
            Tailwind with Vite
          </a>
        </Button>
      </div>
    </section>
  )
}
