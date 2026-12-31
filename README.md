# Arena

Arena is a sports community and prediction platform built with React, TypeScript, and Vite. It brings sports discussion, match coverage, predictions, tipster profiles, communities, messaging, notifications, and wallet experiences into one responsive application.

The interface supports three application roles:

- **User** — participate in the community and explore sports content.
- **Tipster** — publish and manage prediction-related content and view tipster tools.
- **Admin** — access administration and moderation interfaces.

> **Project status:** This repository contains a substantial frontend interface and supporting service/model scaffolding. Many screens and flows currently use mock data or placeholder services. Do not assume that payments, live sports data, messaging persistence, subscriptions, or administrative actions are production-connected until their integrations are implemented and verified.

## Technology

- React 19
- TypeScript
- Vite 5
- React Router
- Tailwind CSS
- Framer Motion
- Lucide icons

## Getting started

### Requirements

- Node.js 18 or newer
- npm

### Install dependencies

```bash
npm install
```

### Start the frontend

```bash
npm run dev
```

Vite prints the local development URL in the terminal.

### Check the production build

```bash
npm run build
```

### Preview a production build

```bash
npm run preview
```

### Run lint checks

```bash
npm run lint
```

## Application structure

The project is organized by application responsibility. The main areas under `src/` include:

| Directory | Responsibility |
|---|---|
| `auth/` | Authentication screens, context, and related flows |
| `users/` | User-facing pages and features |
| `tipsters/` | Tipster-facing functionality |
| `admin/` | Administration interfaces |
| `dashboard/` | Role-oriented dashboard experiences |
| `components/` | Shared interface components |
| `layout/` | Main application shell and navigation |
| `services/` | Client-side service abstractions |
| `contexts/` | Shared React context providers |
| `middleware/` | Route and access guards |
| `database/` | Data model and schema scaffolding |
| `api/` | Backend server scaffolding and API-related code |

The exact contents may evolve as the application develops.

## User roles and access

Arena has three role concepts: `user`, `tipster`, and `admin`. Route guards and role-aware navigation are part of the frontend.

Frontend route guards improve the user experience; they are not a substitute for server-side authorization. Any production API must independently authenticate requests and enforce permissions on the server.

## Design direction

Arena uses a dark interface with a red accent and sports-focused visual language. The responsive product is intended to work across:

- Mobile phones
- Tablets
- Desktop computers and laptops
- Modern web browsers

The interface should adapt to each screen size rather than simply scaling a mobile layout up or shrinking a desktop layout down. The design system and screen specifications are documented in [DESIGN.md](./DESIGN.md).

## Current implementation status

The repository includes UI and supporting scaffolding for areas such as:

- Home feed and sports discovery
- Live match views
- Predictions and tipster experiences
- Videos
- Communities and messaging
- Notifications and bookmarks
- User profiles and settings
- Wallet screens
- Tipster dashboard and application flows
- Admin dashboard

Some features are interface-only or use mock data. Backend endpoints, persistent storage, real-time delivery, payment processing, live sports feeds, and production moderation workflows require separate implementation and verification. Refer to [FEATURE_IMPLEMENTATION_STATUS.md](./FEATURE_IMPLEMENTATION_STATUS.md) for the project's recorded feature assessment.

## Backend-related scripts

The package currently defines these optional scripts:

```bash
npm run backend:dev
npm run backend:build
npm run backend:start
npm run fullstack:dev
```

These scripts do not imply that a production-ready backend or database is configured. Review the API and service implementation and configure the required environment before using backend workflows. The frontend can be started independently with `npm run dev`.

## Development guidance

- Use TypeScript for new application code.
- Reuse shared components and design tokens where practical.
- Keep layouts responsive and accessible.
- Respect reduced-motion preferences and keyboard navigation.
- Preserve existing route behaviour and service contracts when making UI changes.
- Keep frontend presentation separate from trusted server-side business rules.
- Do not commit secrets, private keys, access tokens, or production credentials.

Before submitting changes, run:

```bash
npm run lint
npm run build
```

Record any checks that could not be completed and the reason.

## Contributing

1. Create a focused feature or fix branch.
2. Keep changes scoped to the intended task.
3. Test the affected screens at mobile, tablet, and desktop widths.
4. Run the lint and production build checks.
5. Update the relevant documentation when behaviour or setup changes.

## License

The repository includes a `LICENSE` file. Refer to that file for the applicable license terms.


## Navigation and interaction review

See [NAVIGATION_AUDIT.md](./NAVIGATION_AUDIT.md) for the frontend route map, button destinations, local preview interactions, and controls intentionally disabled without backend services.
