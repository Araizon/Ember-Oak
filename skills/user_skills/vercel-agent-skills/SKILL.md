---
name: vercel-agent-skills
description: Vercel & modern React web application architecture, Core Web Vitals optimization, streaming SSR, edge functions, bundle splitting, and cache invalidation.
repository: https://github.com/vercel-labs/agent-skills
version: 1.8.0
tags: [react, nextjs, performance, web-vitals, edge, caching, streaming]
---

# Vercel Agent Skills

Architecture and runtime performance rules for high-scale React, Next.js, and modern full-stack web applications.

## Core Rules & Engineering Standards

### 1. Web Vitals Optimization (INP, LCP, CLS)
- **Interaction to Next Paint (INP < 200ms)**:
  - Avoid heavy computations inside synchronous event handlers.
  - Break long tasks into microtasks using `requestAnimationFrame`, `scheduler.postTask`, or Web Workers.
  - Prefer controlled debounced state updates for real-time search inputs.
- **Largest Contentful Paint (LCP < 2.5s)**:
  - Preload critical above-the-fold fonts with `<link rel="preload" as="font" crossorigin>`.
  - Prioritize hero images using `fetchpriority="high"` and responsive `srcset`.
  - Avoid blocking script tags in `<head>`.
- **Cumulative Layout Shift (CLS < 0.1)**:
  - Always reserve explicit `width` and `height` (or `aspect-ratio`) for images, videos, and dynamic embeds.
  - Never insert new DOM content above existing content without user initiation.
  - Use skeleton loaders that match exact dimensions of incoming components.

### 2. React 19 State Architecture
- Use `useTransition` for non-urgent state updates to keep input responsiveness high.
- Prefer Server Actions or immutable API client patterns over scattered global mutations.
- Minimize re-renders with targeted React hooks: memoize heavy derivations with `useMemo` and stable callbacks with `useCallback`.
- Clean up effect event listeners and AbortControllers to prevent memory leaks.

### 3. Edge Runtime & Streaming
- Stream responses progressively using Web Streams (`ReadableStream`) or React Suspense boundaries.
- Render shells immediately, stream expensive data payloads as asynchronous promises resolve.
- Implement stale-while-revalidate caching headers:
  `Cache-Control: public, s-maxage=3600, stale-while-revalidate=86400`.

### 4. Code Splitting & Bundle Discipline
- Dynamically import heavy charting (`recharts`, `chart.js`), 3D engines (`three`), or rich text editors via `React.lazy` and `Suspense`.
- Avoid monolithic barrel imports (e.g. `import * as Icons from 'lucide-react'`). Import individual components directly.
- Monitor bundle chunks to prevent exceeding 150kB gzipped per initial route.
