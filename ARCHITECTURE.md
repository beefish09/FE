# Frontend Architecture Rules

This frontend uses a feature-based React + TypeScript structure.

## Source Structure

```text
src/
  app/                 app setup (router, providers, config)
  assets/              static assets (images, fonts, icons)
  components/
    ui/                shared reusable UI components
    layout/            shared layout components
  features/
    <feature-name>/
      components/      feature-specific UI
      hooks/           feature-specific logic
      pages/           route-level screens
      services/        feature-specific API/data access
      types/           feature-specific TypeScript types
  hooks/               shared hooks used across multiple features
  lib/                 shared utilities, helpers, constants
  services/            shared services used globally
  types/               shared global types
```

## Decision Process

Before creating or editing a file, decide:

1. Is this UI?
2. Is this business logic?
3. Is this API or data access?
4. Is this a route page?
5. Is this a type definition?

Put the file in the folder that matches that responsibility.

## Folder Responsibilities

### `components/`

- Feature-specific UI only
- Local UI state is allowed
- No direct API calls

### `hooks/`

- Feature-specific business logic
- Compose services and manage loading or error state
- No JSX

### `pages/`

- Route-level screens
- Compose components and hooks
- Handle navigation
- No direct API logic

### `services/`

- HTTP requests and data access only
- No React code
- No JSX

### `types/`

- Interfaces and shared types for the feature

## Shared vs Feature-Local

- If code is only used by one feature, keep it inside that feature.
- If code is reused across multiple features, move it to a shared global folder.
- When unsure, prefer feature-local placement first.

## Auth Rules

All authentication-related code belongs in `src/features/auth/` unless it is truly reusable across multiple features.

Examples:

- `src/features/auth/components/LoginForm.tsx`
- `src/features/auth/hooks/useAuth.ts`
- `src/features/auth/pages/LoginPage.tsx`
- `src/features/auth/services/auth.api.ts`
- `src/features/auth/types/auth.types.ts`

## Prohibited

- No JSX inside services
- No API calls inside components unless trivial and intentionally local
- No business logic inside pages
- No feature-specific code in global folders
- No route pages inside components

## Enforcement

Architecture boundaries are partially enforced in `eslint.config.js`.
If a rule is not automatically linted yet, treat this document as the source of truth.
