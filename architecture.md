# NirmaanTech Frontend Architecture

## 1. Overview

NirmaanTech is a frontend-only construction management application built with React and Vite. The current implementation uses in-memory mock state and service functions so that product workflows can be developed and tested before a backend is introduced.

The architecture is organized around four main layers:

1. **Application shell and routing** — global navigation, responsive layout, route definitions, and lazy loading.
2. **Feature modules** — module-specific pages, components, context providers, hooks, and styles.
3. **Mock domain services** — validation, calculations, state transitions, and record creation.
4. **Seed data and design system** — centralized demonstration data, typography, colors, spacing, and reusable UI conventions.

The frontend stack is:

- React 19 with functional components and hooks.
- React Router DOM for nested routing.
- Vite for development and production builds.
- Vanilla CSS for the design system and feature styles.
- Lucide React for icons.
- Recharts for charts and analytics.

No backend, database, browser storage, or external state-management library is currently used.

## 2. High-Level Runtime Structure

```mermaid
flowchart TD
    Entry[main.jsx] --> App[App.jsx]
    App --> Providers[Application-lifetime feature providers]
    Providers --> Router[RouterProvider]
    Router --> Shell[AppLayout]
    Shell --> Sidebar
    Shell --> Topbar
    Shell --> Outlet[Route outlet]
    Outlet --> Feature[Lazy-loaded feature page]
    Feature --> Hook[Feature context hook]
    Hook --> Context[Feature context/provider]
    Context --> Service[services/mock domain service]
    Service --> Seed[data seed records]
```

`App.jsx` establishes the application-lifetime provider hierarchy before rendering the router. This keeps mutable mock state available while users navigate between major modules during the same application session.

The current provider order is:

```text
ProjectsProvider
└── TasksProvider
    └── WorkforceProvider
        └── InventoryProvider
            └── EquipmentProvider
                └── FinanceProvider
                    └── DocumentsProvider
                        └── IssuesRisksProvider
                            └── RouterProvider
```

The order reflects dependencies between domains. For example, Tasks reads current Projects, Finance reads current Projects and Procurement orders, and Issues & Risks reads current Tasks.

Daily Progress Reports uses a route-level provider because all DPR routes share a dedicated nested layout. Its module-level retained snapshot preserves state if the route layout unmounts and is later mounted again.

## 3. Source Layout

```text
src/
├── app/                    Route configuration, lazy imports, loading fallback
├── assets/                 Static frontend assets
├── components/             Cross-feature reusable components
│   └── navigation/         Sidebar, topbar, breadcrumbs
├── data/                   Centralized seed and reference data
├── features/               Feature-based product modules
├── layouts/                Application-level layouts
├── pages/                  Cross-application pages and placeholders
├── services/
│   └── mock/               Domain rules and in-memory service functions
├── styles/                 Design tokens and global styles
├── App.jsx                 Provider composition and router entry
└── main.jsx                React DOM bootstrap
```

### `src/app`

- `router.jsx` defines the complete route tree and nested route parameters.
- `routeElements.jsx` centralizes `React.lazy()` imports for route-level code splitting.
- `RouteLoading.jsx` provides the consistent loading state shown by `Suspense`.

### `src/components`

Contains components shared across modules. Navigation components remain independent from business feature code.

### `src/data`

Contains centralized seed records and reference lists. Files are grouped by domain, such as `projects.js`, `tasks.js`, `workforce.js`, `inventory.js`, `finance.js`, and `dailyReports.js`.

Seed data is treated as the initial state, not as a mutable datastore. Providers or mock services clone data before applying changes where nested data could otherwise be shared.

### `src/features`

Each product domain owns its pages, feature-specific components, context, hook, and CSS. A typical feature follows this structure:

```text
features/example/
├── components/
├── hooks/
├── pages/
├── ExampleContext.js
├── ExampleFeatureLayout.jsx or ExampleProvider.jsx
└── example.css
```

### `src/services/mock`

Mock services form the domain layer. They are responsible for:

- Validating user input.
- Enforcing status transitions.
- Calculating totals, progress, risk scores, and availability.
- Creating stable record shapes and identifiers.
- Updating related records atomically.
- Rejecting invalid, duplicate, conflicting, or over-limit operations.

UI components call provider actions; providers delegate business rules to these services. Components should not recreate service calculations locally.

### `src/styles`

- `tokens.css` defines the shared color, typography, spacing, radius, and shadow variables.
- `global.css` supplies the reset, Inter typography, base element rules, and global utility conventions.

Feature styles use the shared tokens rather than defining separate visual systems.

## 4. Application Shell

`AppLayout.jsx` owns the responsive shell:

```text
AppLayout
├── Sidebar
├── Mobile backdrop
└── App main
    ├── Topbar
    │   └── Breadcrumbs
    └── Workspace
        └── Router Outlet
```

Responsibilities:

- The sidebar remains fixed on desktop and supports its collapsed state.
- Sidebar navigation has independent scrolling.
- The topbar remains sticky.
- The workspace owns main-page scrolling.
- Mobile navigation becomes a slide-out drawer controlled by `AppLayout`.
- Feature pages render only inside the workspace outlet and do not recreate shell navigation.

## 5. Routing and Code Splitting

All major feature pages are lazy-loaded through `routeElements.jsx`. `router.jsx` wraps each route element in a common `Suspense` fallback.

Primary route groups:

| Module | Base route | Notable nested routes |
|---|---|---|
| Dashboard | `/` and `/dashboard` | — |
| Projects | `/projects` | new, edit, project workspace tabs |
| Tasks | `/tasks` | new, edit, details, calendar |
| Workforce | `/workforce` | workers, attendance, shifts, allocation, leave |
| Materials & Inventory | `/inventory` | materials, stock, requests, movements, suppliers |
| Procurement | `/procurement` | requests, suppliers, quotations, orders, deliveries, history |
| Equipment & Resources | `/resources` | equipment, allocation, usage, maintenance, requests |
| Financial Management | `/finance` | budgets, expenses, invoices, payments, costs, reports |
| Documents | `/documents` | all, projects, approvals, shared, archived, activity |
| Issues & Risks | `/issues-risks` | issues, risks, actions, mitigation, activity |
| Daily Progress Reports | `/daily-reports` | reports, create, reviews, observations, analytics, activity |

Compatibility redirects currently include:

- `/financial-management/*` → `/finance`
- `/issues` → `/issues-risks`

Reports & Analytics, Notifications, global Activity Log, Team Management, Organisation Settings, Auth, and Organisation Onboarding currently use the shared placeholder page.

## 6. State Management

### Application-lifetime providers

The following providers are mounted above `RouterProvider`:

- Projects
- Tasks
- Workforce
- Inventory
- Equipment
- Finance
- Documents
- Issues & Risks

This prevents ordinary sidebar navigation from resetting module state.

### Retained feature snapshots

Several modules maintain a module-scoped in-memory snapshot in addition to React state. This supports remount retention without local or session storage:

- Workforce
- Equipment
- Finance
- Documents
- Issues & Risks
- Daily Progress Reports

Inventory and Procurement use shared in-memory service snapshots with subscriptions. This allows Procurement deliveries to update Inventory stock while keeping both modules synchronized.

### Session boundaries

State retention is intentionally limited to the running JavaScript session:

- Navigation between modules preserves updates.
- A full browser refresh resets mock data to its seed state.
- No data is written to `localStorage`, `sessionStorage`, a server, or a database.

This limitation should be removed when backend persistence is introduced.

## 7. Feature Responsibilities

### Dashboard

Aggregates current provider state for portfolio KPIs, workforce deployment, equipment allocation, inventory health, procurement fulfilment, project rows, task deadlines, and issue/risk alerts. The historical planned-versus-actual chart remains a clearly labeled demonstration baseline because the mock architecture does not retain historical snapshots.

### Projects

Owns project creation, editing, directory views, and the project workspace. Workspace tabs consume authoritative records from Tasks, Workforce, Finance, Documents, Issues & Risks, Inventory, and Equipment rather than maintaining independent copies where live data is supported.

### Tasks & Scheduling

Owns task validation, status changes, dependency rules, list/board/timeline views, task details, comments, and the calendar. Tasks are enriched with current project records from `ProjectsProvider`.

### Workforce

Owns workers, attendance, shifts, leave requests, project allocation, and workforce activity. Workforce state is retained during application navigation.

### Materials & Inventory

Owns material definitions, supplier records, stock by project/location, reservations, movements, requests, and fulfilment. Available and reserved stock are maintained separately.

### Procurement

Owns purchase requests, suppliers, quotation comparison, purchase orders, deliveries, and procurement activity. Accepted delivery quantities create Inventory stock movements; damaged quantities do not increase usable stock.

### Equipment & Resources

Owns equipment records, allocations, usage logs, maintenance, and equipment requests. Allocation rules prevent overlapping use and disallow allocation of unavailable equipment.

### Financial Management

Owns budgets, expenses, invoices, payments, costs, and reports. It also reads Procurement purchase orders to calculate outstanding commitments.

Accounting boundaries currently used by the frontend:

- Approved, partially paid, and paid expenses contribute to actual expenditure.
- Payments affect cash flow and outstanding balances but do not duplicate expenditure.
- Outstanding approved/sent order quantities contribute to commitments.
- Receiving goods reduces commitments but does not automatically create an expense.

### Documents

Owns document metadata, versions, reviews, sharing settings, archive/restore state, and document activity. Files are represented by metadata only in the mock frontend.

### Issues & Risks

Owns issue workflows, risk assessment, mitigation plans/actions, My Actions derivation, and activity history. Risk score is `probability × impact`, with severity derived by the domain service.

### Daily Progress Reports

Owns report creation, submission, review decisions, linked tasks/issues, observations, attachments metadata, analytics, and DPR activity history. It reads current Projects and Tasks for validation and associations.

## 8. Cross-Module Data Flow

```mermaid
flowchart LR
    Projects --> Tasks
    Projects --> Workforce
    Projects --> Equipment
    Projects --> Finance
    Projects --> Documents
    Projects --> Issues
    Projects --> DPR
    Tasks --> Issues
    Tasks --> DPR
    Procurement --> Inventory
    Procurement --> Finance
    Workforce --> Dashboard
    Inventory --> Dashboard
    Equipment --> Dashboard
    Finance --> Dashboard
    Issues --> Dashboard
    Projects --> Dashboard
    Tasks --> Dashboard
```

Authoritative ownership rules:

- Project identity belongs to Projects.
- Task identity and scheduling belong to Tasks.
- Worker identity and allocation belong to Workforce.
- Material stock and movements belong to Inventory.
- Purchase orders and receipts belong to Procurement.
- Equipment and equipment allocation belong to Equipment.
- Budgets, expenses, invoices, and payments belong to Finance.
- Document workflow belongs to Documents.
- Issues, risks, and mitigation actions belong to Issues & Risks.
- Daily site reports and observations belong to DPR.

Consumers should reference records by ID and derive views from the owning provider rather than copying mutable records into a second feature state.

## 9. Data and Validation Conventions

- Dates use `YYYY-MM-DD` strings for form and comparison consistency.
- Display formatting is handled separately from stored values.
- Monetary values are stored as numbers and displayed in INR.
- Quantities and percentages are normalized to numbers by services.
- Forms perform user-facing validation, while services enforce the domain rules again.
- Empty denominators return `0`, avoiding `NaN` and division-by-zero output.
- Invalid relationships are rejected rather than silently replaced with misleading values.
- Activity records are appended for meaningful state transitions.
- IDs are generated within each mock domain using the existing prefix convention.

## 10. Styling and Responsiveness

The shared visual identity is defined by the existing design system:

- Primary orange: `#F47721`
- Secondary blue: `#4B83D4`
- Workspace background: `#F1F3F5`
- Surface: `#FFFFFF`
- Primary text: `#20242C`
- Secondary text: `#858B96`
- Border: `#E5E7EB`

Layout conventions:

- CSS Grid is used for responsive card and analytics layouts.
- Flexbox is used for controls, navigation, metadata, and compact rows.
- Wide tables use feature-local horizontal scrolling containers.
- Modals and forms collapse to smaller column counts on narrow viewports.
- The page shell must not acquire horizontal overflow from feature tables.
- Interactive states use the shared colors, radii, borders, and typography.

## 11. Adding or Extending a Feature

When adding a feature:

1. Add seed/reference data under `src/data` only when required.
2. Implement validation and mutations in `src/services/mock`.
3. Add a feature context and a small hook for consuming it.
4. Mount the provider at the narrowest lifetime that still satisfies navigation retention.
5. Keep pages focused on composition and interaction.
6. Keep reusable feature UI in `components`.
7. Add lazy route exports to `routeElements.jsx`.
8. Add route definitions to `router.jsx` without changing existing paths.
9. Use shared tokens and existing component conventions.
10. Verify lint, production build, route navigation, empty states, and responsive behavior.

Avoid:

- Duplicating authoritative records in another feature.
- Calling service logic directly from unrelated visual components.
- Placing an entire module in one page component.
- Introducing browser storage as an unplanned persistence layer.
- Adding a global dependency when a small existing abstraction is sufficient.

## 12. Backend Migration Boundary

The provider APIs and mock services form the intended seam for future backend integration. A backend migration should replace mock service persistence while preserving component-facing actions where practical.

Expected future layers:

```text
UI component
  → feature hook/context
    → API service
      → HTTP client
        → backend application
          → database and object storage
```

The migration should introduce authentication, authorization, server-side validation, concurrency handling, durable audit history, file storage, pagination, and error/retry behavior without coupling those concerns directly to presentational components.

## 13. Quality Gates

The current project quality commands are:

```bash
npm run lint
npm run build
git diff --check
```

There is no automated test script configured in `package.json` yet. Until one is added, domain services should remain deterministic and side-effect-light so they can be covered easily by future unit tests, while critical workflows continue to receive real browser verification.
