# BondorFlow — AI-Powered Vessel Scheduling and Terminal Optimization

**Aethermind 2026 National Innovation Challenge — Preliminary Round Frontend-Only UI Prototype**

- **Problem Track:** Industry and Enterprise Automation
- **Target SDGs:** SDG 8.2, SDG 9.1, and SDG 9.4
- **Prototype Scope:** Static, frontend-only UI demonstration using hardcoded illustrative mock data.

---

## Project Overview

**BondorFlow** is a maritime terminal coordination and vessel scheduling concept designed for Bangladesh's private jetty operators, inland cargo terminals, seaport cargo-handling businesses, shipping/vessel operators, and industrial logistics companies.

This preliminary-round prototype demonstrates the complete end-to-end user experience across both primary stakeholder workspaces (**Terminal Operator** and **Vessel Operator**) without implementing any backend, database, real authentication, machine learning inference, or live scheduling algorithms.

### All 12 Finalized Features Represented

1. **Role-Based Authentication (UI Mockup)** — Role selection (`/roles`), login (`/login`), and registration (`/register`) mockups with Demo Access entry.
2. **Terminal and Berth Management** — Register/edit terminal profiles and inspect berth availability cards (`/terminal/management`, `/terminal/berths`).
3. **Vessel and Cargo Registration** — Register vessel specifications and cargo manifests in temporary UI state (`/vessel/vessels`, `/vessel/cargo`).
4. **Arrival-Slot Booking** — Terminal discovery (`/vessel/terminals`), slot request form with demonstration confirmation (`/vessel/request-slot`), and booking review (`/terminal/bookings`, `/vessel/bookings`).
5. **Digital Queue Management** — Stage-grouped queue (`Requested`, `Confirmed`, `Waiting`, `Unloading`, `Completed`) with table and 2D terminal views (`/terminal/queue`).
6. **AI Unloading-Duration Estimation (Illustrative)** — Pre-booking forecast panel (`/vessel/request-slot`) and request details modal (`/terminal/bookings`).
7. **Waiting-Time Estimation (Illustrative)** — 4-stage arrival-to-completion timeline (`/vessel/waiting-estimates`) and queue indicators.
8. **Intelligent Schedule Optimization (Mock Toggle)** — Gantt-style berth timeline switching between predefined Conventional and Optimized mock schedules (`/terminal/scheduling`).
9. **Adaptive Rescheduling (Mock Proposal)** — Fictional delay event panel presenting a predefined revised berth adjustment for operator approval (`/terminal/scheduling`).
10. **Waiting-Cost Ledger** — Financial visibility table and static trend chart estimating waiting-time cost exposure without payment processing (`/terminal/cost-ledger`).
11. **Virtual Terminal Simulator** — Conceptual 2D SVG/CSS terminal environment with visual controls and predefined Conventional vs. Intelligent scenario comparisons (`/terminal/simulator`).
12. **Operational Analytics Dashboard** — Static Recharts visualizations for arrivals, waiting times, unloading durations, berth utilization, and scenario comparisons (`/terminal/analytics`).

---

## Frontend Technology Stack

- **React 18** & **TypeScript**
- **Vite** (build tool and dev server)
- **Tailwind CSS** (custom maritime design system: Deep Ocean Navy `#071827`, Maritime Blue `#103B56`, Ocean Teal `#0891B2`, Turquoise Accent `#2DD4BF`, Space Grotesk + Inter typography)
- **React Router DOM v6** (client-side navigation across public, terminal, and vessel portals)
- **Lucide React** (maritime & operational iconography)
- **Recharts** (static demonstration charts)

---

## Installation & Local Development

Ensure **Node.js 18+** and **npm** are installed.

```bash
# Install dependencies
npm install

# Start local development server
npm run dev

# Build static production bundle (deployed via Vite to dist/)
npm run build
```

For static deployment on **Vercel**, `vercel.json` is included to rewrite SPA routes to `index.html`.

---

## Available Demonstration Pages

### Public Pages
- `/` — Maritime Landing Page (preserving hero, solutions bento grid, dashboard showcase, workflow, simulator preview, ecosystem alignment, SDG impact, and footer)
- `/roles` — Role Selection Page (Terminal Operator vs. Vessel Operator)
- `/login` — Login UI Mockup with Demo Access
- `/register` — Registration UI Mockup with Demo Access

### Terminal Operator Portal
- `/terminal` — Terminal Operator Dashboard
- `/terminal/management` — Terminal Management (Add/Edit Terminal modals)
- `/terminal/berths` — Berth Management (Add/Edit Berth modals)
- `/terminal/bookings` — Booking Requests (Approve/Reject/Details mock states)
- `/terminal/queue` — Digital Vessel Queue (5 grouped stages + 2D view)
- `/terminal/scheduling` — Intelligent Scheduling (Gantt timeline) & Adaptive Rescheduling
- `/terminal/simulator` — 2D Virtual Terminal Simulator
- `/terminal/cost-ledger` — Waiting-Cost Ledger
- `/terminal/analytics` — Operational Analytics Dashboard

### Vessel Operator Portal
- `/vessel` — Vessel Operator Dashboard
- `/vessel/vessels` — My Vessels Management & Add Vessel Modal
- `/vessel/cargo` — Cargo Registration Form
- `/vessel/terminals` — Find Terminals (search & cargo filters)
- `/vessel/request-slot` — Request Unloading Slot & Illustrative AI Estimation Panel
- `/vessel/bookings` — My Bookings & Visual Status Tracker
- `/vessel/waiting-estimates` — Arrival-to-Completion Waiting-Time Timeline
- `/vessel/history` — Completed Operation History

---

## How to Access Both User Roles

1. Click **Get Started** on the landing page to visit `/roles`, and click **Enter Terminal Portal** or **Enter Vessel Portal**.
2. Alternatively, use the **Switch Role** button in the top bar or sidebar of either portal, or open the **Demo Tour** floating button in the bottom-right corner to jump directly to any step of the evaluation walkthrough.

---

## AI Tools, Image Sources & Licenses Disclosure

- **External Libraries:** `react`, `react-dom`, `react-router-dom`, `lucide-react`, `recharts`, `tailwindcss`.
- **AI Coding Assistance:** Used during frontend component scaffolding, TypeScript/Tailwind assembly, and static asset optimization.
- **Locally Hosted Landing Page Images (`public/images/*.webp`):**
  The original Google AIDA image URLs were non-public/authenticated (`accounts.google.com` redirects) and were replaced with locally hosted, WebP-optimized static assets in `public/images/` (compiled into `dist/images/`):

| Local Asset | Subject | Source &amp; Attribution | License / Status |
| :--- | :--- | :--- | :--- |
| `/images/hero-seaport.webp` | Aerial commercial seaport &amp; gantry cranes | Generated via Antigravity `generate_image` | AI-Generated (Visibly labelled in UI) |
| `/images/waiting-vessels.webp` | Cargo vessels waiting offshore | Generated via Antigravity `generate_image` | AI-Generated (Visibly labelled in UI) |
| `/images/gantry-cranes.webp` | Industrial ship-to-shore gantry cranes | Generated via Antigravity `generate_image` | AI-Generated (Visibly labelled in UI) |
| `/images/container-terminal.webp` | Container yard &amp; terminal haulage | Generated via Antigravity `generate_image` | AI-Generated (Visibly labelled in UI) |
| `/images/private-jetty.webp` | Bangladeshi-style industrial river jetty | Generated via Antigravity `generate_image` | AI-Generated (Visibly labelled in UI) |
| `/images/inland-terminal.webp` | Inland river cargo terminal &amp; depot | Generated via Antigravity `generate_image` | AI-Generated (Visibly labelled in UI) |
| `/images/coastal-vessel.webp` | General cargo vessel on river waters | Wikimedia Commons (*Volgo-Balt 205*, Alexxx1979) | CC BY-SA 4.0 |
| `/images/bulk-cargo-terminal.webp` | Bulk cargo terminal unloader cranes | Wikimedia Commons (*Rotterdam EBS cranes*, AgainErick) | CC BY-SA 4.0 |
| `/images/cta-seaport.webp` | Container vessel at seaport at dusk | Wikimedia Commons (*Port Jersey sunset*, Eric Kilby) | CC BY-SA 2.0 |

- **Inline Vector Assets:** Custom SVG illustrations for the BondorFlow logo (`BrandLogo.tsx`) and 2D Virtual Terminal Simulator (`Terminal2DVisualizer.tsx`).

---

## Mock Data Disclosure & Hackathon Restrictions

In strict compliance with the **Aethermind 2026 Preliminary Round** rulebook:
- **No backend server, database schema, or external API** is connected.
- **No `localStorage` or `sessionStorage`** is used as a database substitute; interactive edits stay strictly in transient React component memory.
- **No real authentication, payment processing, or live vessel tracking** is implemented.
- **No machine learning model, scheduling algorithm, or simulation math** executes—all AI predictions, Gantt optimizations, adaptive rescheduling proposals, simulator comparisons, and waiting-cost figures are **hardcoded illustrative mock data** and are visibly labelled as such throughout the UI.

---

## Planned Features for the Functional Development Phase

Subject to advancing to the permitted functional round, planned engineering work includes:
- Backend REST/GraphQL API and relational database persistence (PostgreSQL) for terminals, berths, vessels, and bookings.
- Role-based authentication and audit logging.
- Historical unloading-duration regression/ML estimation trained on terminal operational logs.
- Constraint-based berth allocation and adaptive rescheduling optimization engine.
- Real-time queue notifications and CSV/PDF operational reporting exports.

---

## License

Released under the [MIT License](./LICENSE).
