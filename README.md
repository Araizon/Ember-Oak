# EMBER & OAK — Premium Restaurant Digital Experience

A contemporary luxury restaurant web application built with React 19, TypeScript, Tailwind CSS, Express, and persistent data storage.

![Ember & Oak](src/assets/images/hero_wood_fire_steak_1793550875391.jpg)

## 1. Project Overview
- **Brand Concept**: Premium wood-fired steakhouse and contemporary culinary destination located in the historic West Village, New York City.
- **Visual Language**: Cinematic editorial, deep charcoal (`#0c0a09`), warm dark brown, muted copper (`#c27847`), and soft ivory typography (`Cormorant Garamond` + `Manrope`).
- **Atmosphere**: Canvas-based interactive floating ember physics paired with a procedural Web Audio API wood-fire crackle soundscape (zero third-party audio dependencies).

---

## 2. Core Architecture & Features

### 2.1 Navigation & Top Bar Contract
- Strict 3-zone contract:
  1. Single-element brand wordmark (`EMBER & OAK`).
  2. 5 concise single-line nav links (`Our Story`, `Menu`, `Experience`, `Chef`, `Location`).
  3. Primary reservation CTA button + procedural soundscape toggle.
- Seamless transition from transparent over hero to solid charcoal with backdrop blur on scroll (`window.scrollY > 40`).
- Responsive mobile drawer.

### 2.2 Signature Wood-Fired Menu
- 6+ signature dishes with high-resolution food photography, pricing in tabular numerals (`tabular-nums`), descriptions, and sommelier wine pairings.
- Category filtering tabs (`Prime Cuts`, `Wood-Fired Mains`, `Starters & Raw`, `Sides`, `Pastry & Sweets`).
- Interactive dish detail modal with ingredient breakdowns.

### 2.3 Dining Experience & Ambiance
- The Main Hearth Room (Exhibition kitchen view).
- The Oak Room (Private dining for 12–22 guests).
- The Ember Counter (Exclusive 8-seat chef's omakase tasting counter).
- Sommelier Wine Vault (1,400+ vintage library).

### 2.4 Chef's Philosophy
- Executive Chef Marcus Vance spotlight and open-hearth cooking manifesto.

### 2.5 Full-Stack Reservation Engine
- Multi-step modal booking workflow and embedded inline reservation section.
- Client-side and server-side validation against OWASP Top 10 guidelines.
- Express API (`POST /api/reservations` & `GET /api/reservations`).
- Local persistent storage (`data/reservations.json`) with auto-generated booking code (`EO-XXXX`).
- Digital reservation slip pass with printable layout.

### 2.6 Location & Contact
- 432 Hudson Street, West Village, New York, NY 10014.
- Manhattan grid map card with directions link.
- Operating hours and concierge contacts.

---

## 3. Database Schema & Supabase Integration

The repository includes a ready-to-run PostgreSQL / Supabase migration in `supabase/migrations/20261101_init_reservations.sql`:

```sql
CREATE TABLE public.reservations (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  code VARCHAR(16) NOT NULL UNIQUE,
  customer_name VARCHAR(120) NOT NULL,
  email VARCHAR(255) NOT NULL,
  phone VARCHAR(40) NOT NULL,
  reservation_date DATE NOT NULL,
  reservation_time VARCHAR(10) NOT NULL,
  guest_count INTEGER NOT NULL CHECK (guest_count >= 1 AND guest_count <= 12),
  special_request TEXT,
  status VARCHAR(20) NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'approved', 'rejected')),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

ALTER TABLE public.reservations ENABLE ROW LEVEL SECURITY;
```

---

## 4. Getting Started

### Installation
```bash
npm install
```

### Development
```bash
npm run dev
```
Runs the Express backend mounting Vite middlewares at `http://localhost:3000`.

### Production Build
```bash
npm run build
npm start
```

---

## 5. Security & Quality Assurance
- **OWASP Top 10 Compliance**: Parameterized queries, input sanitization against XSS, payload size limits (100kb), security headers (`nosniff`, `SAMEORIGIN`, `strict-origin-when-cross-origin`).
- **Accessibility**: High-contrast ratios compliant with WCAG 2.1 AA/AAA standards, keyboard focus rings (`focus-visible`), touch targets ≥ 44px.
- **SEO & Structured Data**: Native Schema.org `Restaurant` JSON-LD snippet, OpenGraph cards, Twitter large summary card, and semantic HTML5 hierarchy.
