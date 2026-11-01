# EMBER & OAK — Premium Restaurant Digital Experience

EMBER & OAK is a high-end contemporary wood-fired restaurant website delivering an editorial, cinematic dining experience with craft typography, interactive floating ember physics, procedural fireplace soundscape, and a full-stack reservation engine.

---

### User Review & Critical Decisions

> [!IMPORTANT]
> The following architectural decisions have been confirmed through user consultation:

- **Confirmed Decision 1 (Persistence Strategy)**: Full-stack Express server (`server.ts`) running a persistent SQLite storage layer with a dual Supabase client adapter. This guarantees reliable, out-of-the-box local data persistence while adhering to the exact Supabase PostgreSQL schema and Row-Level Security contracts specified in the PRD.
- **Confirmed Decision 2 (Reservation Workflow)**: An interactive multi-step booking modal with instant confirmation slip pass, reference code generation (`EO-XXXX`), and VIP notes, backed by both client-side and server-side validation.
- **Confirmed Decision 3 (Atmosphere & Physics)**: Canvas-based floating ember particles in the hero coupled with a toggleable, procedural wood-fire crackle soundscape synthesized in-browser via the Web Audio API (zero broken third-party audio dependencies).

---

### 1. Overview & Core Concept

- **What It Does**: Establishes a luxury digital presence for EMBER & OAK, allowing guests to immerse themselves in the restaurant's wood-fired culinary philosophy, explore signature menus with interactive category filters, review dining spaces and private dining packages, inspect chef craftsmanship, and submit validated reservation requests stored in a persistent database.
- **Target Audience**: Discerning diners, couples seeking celebratory dining, culinary enthusiasts, and corporate organizers looking for intimate private dining.
- **Key Value**: Replaces generic restaurant templates with an editorial, high-craft brand narrative that balances sensory visual presence with intuitive reservation booking and fast performance.

---

### 2. User Experience & Visual Design

#### Key User Flows
1. **Discovery & Atmosphere**: Guests land on the hero section featuring high-resolution open-hearth culinary imagery, interactive rising ember particles, and an optional ambient wood-fire sound toggle.
2. **Culinary Exploration**: Users scroll into the Brand Story and Signature Menu, filtering between *Prime Cuts*, *Wood-Fired Mains*, *Starters & Raw Bar*, *Sides*, and *Pastry & Cocktails*, with dish details and pricing clearly presented.
3. **Dining Environment Inspection**: Guests explore the Main Dining Room, Ember Hearth Counter, and The Oak Room (Private Dining) via an asymmetric editorial grid.
4. **Reservation Booking**: Users click "Reserve a Table" anywhere on the page to open the multi-step reservation drawer/modal. They select date, time slot, party size (1–12), enter contact details and dietary notes, submit with server-side validation, and receive a digital confirmation reservation pass.

#### Visual Identity & Semantic Design Tokens
- **Aesthetic Direction**: Cinematic luxury editorial. Deep charcoal canvases, warm copper reflections, generous whitespace, and sharp hairline borders. Zero AI slop, zero generic pill buttons.
- **Color Palette (60-30-10 Rule)**:
  - `60% Canvas`: Deep Charcoal / Near-Black (`#0c0a09` / `bg-stone-950`).
  - `30% Structural Surfaces`: Warm Dark Brown & Muted Stone (`#1c1917` / `#292524`, hairline borders `border-stone-800/80`).
  - `10% Accent Pigment`: Muted Copper & Flame Ochre (`#c27847` / `#d97736`, active rings and highlights).
  - `Typography Neutrals`: Soft Ivory (`#faf7f2`) for headlines; Muted Warm Gray (`#a8a29e`) for body copy and metadata.
- **Typography Hierarchy**:
  - *Display Headings*: `Cormorant Garamond` (classic high-contrast serif), `font-serif tracking-tight leading-tight`.
  - *Body Text & Subtitles*: `Manrope` (clean, contemporary geometric grotesque), `font-sans leading-relaxed`.
  - *Data & Timestamps*: `JetBrains Mono` with `tabular-nums` for reservation times, pricing, and reference IDs.
- **Top Bar Contract**:
  - Exactly 3 zones: Single-line brand wordmark (`EMBER & OAK`), 5 concise nav links (`Our Story`, `Menu`, `Experience`, `Chef`, `Location`), and 1 primary CTA button (`Reserve a Table`).

---

### 3. Key Product Decisions & Trade-Offs

- **Decision 1: Full-Stack Express Server Integration**
  - *Chosen Approach*: Implement `server.ts` running Express on port 3000 mounting Vite dev middlewares, exposing `/api/reservations` with SQLite persistence (`better-sqlite3` or lightweight native JSON/SQLite driver) and optional Supabase environment variable integration (`SUPABASE_URL`, `SUPABASE_ANON_KEY`).
  - *Why*: Ensures 100% functional reservation persistence and server-side validation in the preview sandbox without requiring external cloud accounts, while allowing seamless handoff to production Supabase.
- **Decision 2: Procedural Web Audio Fireplace Synthesis**
  - *Chosen Approach*: Synthesize subtle wood crackle using a Web Audio API brown-noise buffer and periodic low-frequency pops.
  - *Why*: Eliminates 404 audio file errors, respects user autonomy with a default-muted toggle, and provides high aesthetic immersion.
- **Decision 3: Zero-Pill Architecture & Editorial Spacing**
  - *Chosen Approach*: Use 6px (`rounded-md`) to 8px (`rounded-lg`) corner radii for buttons and cards; render dish categories and metadata as unboxed clean text separated by middots (`·`).
  - *Why*: Fulfills PRD section 3.2 and the Frontend Design Constitution banning generic rounded pill cards.

---

### 4. Technical Architecture & System Flow

```
┌────────────────────────────────────────────────────────────────────────┐
│                        EMBER & OAK Client App                          │
│                                                                        │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐  ┌────────────┐  │
│  │ Top Nav Bar  │  │ Hero & Audio │  │ Brand Story  │  │ Menu Grid  │  │
│  │ (3-Zone CTA) │  │ Ember Canvas │  │ Craft Story  │  │ Filtering  │  │
│  └──────┬───────┘  └──────────────┘  └──────────────┘  └─────┬──────┘  │
│         │                                                    │         │
│         │ Opens Modal                        Direct Select   │         │
│         ▼                                                    ▼         │
│  ┌──────────────────────────────────────────────────────────────────┐  │
│  │                   Reservation Engine Modal                       │  │
│  │  - Step 1: Date, Time & Party Size                               │  │
│  │  - Step 2: Guest Details, Phone, Email & Dietary Notes           │  │
│  │  - Step 3: Server Validation & Instant Confirmation Slip Pass    │  │
│  └──────────────────────────────────┬───────────────────────────────┘  │
└─────────────────────────────────────┼──────────────────────────────────┘
                                      │ POST /api/reservations
                                      ▼
┌────────────────────────────────────────────────────────────────────────┐
│                     Express Backend (`server.ts`)                      │
│                                                                        │
│  - Input Validation (OWASP A03 / A01)                                  │
│  - Rate Limiting & Security Headers                                    │
│  - Reservation Controller & Status Transition                          │
│                                                                        │
│  ┌──────────────────────────────────┴───────────────────────────────┐  │
│  │             Database Layer: SQLite + Supabase Adapter            │  │
│  │  Table: reservations                                             │  │
│  │  - id (UUID / text)             - reservation_time (text)        │  │
│  │  - customer_name (text)         - guest_count (integer)          │  │
│  │  - email (text)                 - special_request (text)         │  │
│  │  - phone (text)                 - status (pending/confirmed)     │  │
│  │  - reservation_date (text)      - created_at (iso text)          │  │
│  └──────────────────────────────────────────────────────────────────┘  │
└────────────────────────────────────────────────────────────────────────┘
```

---

### 5. Phased Implementation Roadmap

1. **Phase 1: Foundation & Design Tokens**
   - Configure Tailwind v4 tokens, load Google Fonts (`Cormorant Garamond` + `Manrope`), set up semantic CSS variables for dark charcoal, copper, and ivory.
   - Update `index.html` with restaurant SEO meta tags, OpenGraph previews, and Schema.org JSON-LD `Restaurant` schema.
2. **Phase 2: Full-Stack Server & Database Layer**
   - Create `server.ts` with Express and SQLite reservation database.
   - Implement `/api/reservations` (POST and GET routes) with strict input validation and sanitized error handling.
   - Provide SQL migration script (`supabase/migrations/20261101_init_reservations.sql`).
3. **Phase 3: Core Visual Sections**
   - **Top Navigation**: Sticky 3-zone header with backdrop blur and mobile drawer.
   - **Hero Section**: Open-hearth photography, interactive canvas ember particle system, and toggleable Web Audio soundscape.
   - **Brand Story**: Asymmetric editorial layout detailing the wood-fired heritage.
   - **Signature Menu**: 6+ dishes with photography, interactive category filtering, and dietary indicators.
   - **Dining Experience**: Editorial spaces showcase (Main Hearth, Private Oak Room, Wine Vault).
   - **Chef's Philosophy**: Executive Chef spotlight and wood-fire manifesto.
   - **Testimonials & Press**: Editorial reviews from Michelin and Food & Wine.
   - **Location & Contact**: NYC West Village address, hours, interactive map card, and directions trigger.
   - **Footer**: Brand wordmark, copyright, quick links, and smooth back-to-top button.
4. **Phase 4: Multi-Step Reservation Modal & Confirmation Pass**
   - Multi-step booking drawer with date picker, time slot selector, guest count slider, contact validation, submission feedback, and printable/downloadable reservation slip.
5. **Phase 5: Verification & Testing**
   - Run `compile_applet` and `lint_applet` to confirm zero errors.
   - Validate form submissions, responsive layouts across mobile/desktop, and keyboard accessibility.
