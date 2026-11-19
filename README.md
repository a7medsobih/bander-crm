# Bander CRM Dashboard

Frontend foundation for the Bander CRM. It reuses the existing Vite, React,
Tailwind, shared UI, authentication, routing, API, React Query, and i18n
infrastructure from the former administration project.

## Current scope

This branch is a structural CRM refactor only. No CRM CRUD screens, forms,
business logic, or new API integrations are implemented yet.

Prepared CRM modules: Companies, Users, Customers, Opportunities, and Activities.

Each module provides a feature boundary with `api`, `components`, `constants`,
`hooks`, `pages`, and `schemas` folders. The routed pages intentionally display
the existing shared placeholder until feature implementation begins.

## Development

1. Copy `.env.example` to `.env` and set `VITE_API_BASE_URL`.
2. Run `npm run dev`.
3. Run `npm run lint` and `npm run build` before submitting changes.

## Architecture notes

- `src/shared/` is retained as the reusable UI and application infrastructure.
- `src/features/auth/` remains the active authentication integration.
- Protected routes, Axios interceptors, token handling, and RTL/LTR behavior
  are preserved.
- CRM module requirements and data models are documented in `docs/models.md`.
