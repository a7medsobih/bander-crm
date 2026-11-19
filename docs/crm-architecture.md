# Bander CRM Dashboard Architecture

## Scope of this refactor

The former Bander Holding administration features were removed. The reusable
application infrastructure remains unchanged: Vite, dependencies, layouts,
shared UI components, React Query, Axios/interceptors, authentication, route
guards, error handling, toasts, and RTL/LTR i18n support.

## CRM feature boundaries

| Feature | Domain model | Route |
| --- | --- | --- |
| Companies | Company | `/companies` |
| Users | User | `/users` |
| Customers | Customer | `/customers` |
| Opportunities | Opportunity | `/opportunities` |
| Activities | Activity | `/activities` |

Every CRM feature has reserved `api`, `components`, `constants`, `hooks`,
`pages`, and `schemas` folders. Only feature entry pages exist now; they reuse
the application's existing placeholder page. Repositories, queries, forms,
validation, CRUD operations, and business behavior are intentionally deferred.

## Future implementation rules

- Use `src/shared/api/` and its existing Axios client for CRM requests.
- Use React Query through feature hooks; do not create a second data layer.
- Reuse `src/shared/components/` for tables, pagination, toolbars, dialogs,
  feedback, and layout before adding feature-specific components.
- Add every rendered translation key to both Arabic and English namespaces.
- Keep all CRM routes under the existing protected dashboard route.
- Treat `docs/models.md` as the source of truth for CRM models and access rules.
