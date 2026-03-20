# Auth Feature Rules

This feature owns authentication-related code.

## Keep Auth Code Here

Default location for auth work:

- `src/features/auth/components/` for auth UI
- `src/features/auth/hooks/` for auth business logic
- `src/features/auth/pages/` for auth route screens
- `src/features/auth/services/` for auth API calls
- `src/features/auth/types/` for auth TypeScript types

If a module is only used by auth, keep it inside this feature.
Only move code to shared global folders when it is genuinely reusable across multiple features.

## Responsibilities

- Components: UI and local state only, no direct API calls
- Hooks: auth flow logic, loading, errors, service orchestration, no JSX
- Pages: compose components and hooks, handle navigation, no direct API logic
- Services: HTTP requests and data access only, no React code
- Types: payloads, responses, and auth-related interfaces

## Quick Placement Check

Before adding a file, ask:

1. Is this UI?
2. Is this business logic?
3. Is this API or data access?
4. Is this a page?
5. Is this a type?

When unsure, keep the code inside `src/features/auth/` first.
