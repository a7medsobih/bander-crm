# AGENTS.md — Bander CRM Frontend

Build the current Bander CRM MVP phase as simply as possible.

- `docs/management-system-SRS.md` defines requirements.
- `docs/collection.json` defines the API.
- If requirements or API behavior are unclear, ask. Do not guess.
- Implement only the current phase. No extra features, dependencies, or architecture.
- Preserve existing working code and changes. Do not use destructive Git commands.

## UI and Components

- **Use shadcn/ui as the first choice for UI components.** Check its available components before making a custom one: https://ui.shadcn.com/docs/components
- Then reuse existing project shared components. Avoid custom components when shadcn or a shared component already works.
- Use the existing shared Spinner for loading states on every page.
- Use existing styles, tokens, and `cn()`. Keep the UI responsive and RTL/LTR-friendly.
- Use logical direction classes (`ms-*`, `me-*`, `ps-*`, `pe-*`, `start-*`, `end-*`).
- Kanban uses the existing `@dnd-kit` setup and must also support an accessible non-drag action.
- Keep pages focused on routing, data orchestration, and page-level state; extract substantial forms, dialogs, filters, and table actions when they have a clear responsibility.
- Place feature-specific components, hooks, and schemas inside their feature. Put code in `shared/` only when it serves multiple features.
- Reuse existing UI and feature components before creating new ones; keep one-off markup inline when extraction would not improve readability or reuse.
- Preserve existing behavior, API contracts, translations, accessibility, and RTL support during refactors; avoid speculative abstractions and unnecessary dependencies.
- Use the shared `PageBreadcrumb` for detail pages and other nested pages that need navigation to their ancestors; compose it from the existing breadcrumb UI primitives instead of duplicating markup. Translate labels and preserve RTL support.

## Text and Translations

- Arabic is the default.
- Put all user-facing text only in the Arabic and English translation files.
- **Do not hardcode text** in JSX, components, Toasts, validation messages, or `aria-label`s.
- Every translation key must exist in both Arabic and English.
- Translate API errors by error code.
- Translate enum values (for example Status, Stage, and Follow-up Type); never show raw enum values.
- Format dates, numbers, and currencies with `Intl` for the active language.
- Do not change or implement the existing language or Light/Dark theme systems.

## State and API

- Use the existing project structure and patterns; keep implementation straightforward.
- Use React Query for API/server data. Do not copy server data into Redux, Context, or local state.
- Use Context for simple shared client state; use `useState` for local UI state.
- Use Redux Toolkit only for genuinely complex shared state that Context cannot handle simply.
- Keep Axios requests in the feature repository/API layer; pages must not call Axios directly.
- Check the SRS and API collection before using endpoints or fields. Do not invent them.
- Keep query keys with the feature and invalidate relevant queries after mutations.
- The backend is the source of truth for business rules and status transitions.

## Forms, Auth, and Errors

- Use React Hook Form + Zod for forms. Validation messages must come from translations.
- Use existing permission helpers; do not check role names in components.
- Use shared API error handling and translated error codes.
- Handle loading, error, empty, and success states with existing shared UI.
- Disable submit while a request is pending.
- Auth uses HttpOnly cookies and Axios `withCredentials`. Never store tokens in browser storage.
- Follow existing protected-route and `401` handling.
- Never use `dangerouslySetInnerHTML` with user content.

## Complete the Current Phase

- Check the work against the relevant SRS requirements.
- Verify translations, permissions, and relevant RTL/LTR and responsive behavior.
- Run the relevant existing checks and fix issues.
- Update `docs/frontend-guide.md` only if project patterns changed.
- Commit the completed phase clearly. Do not start the next phase before it is verified.
