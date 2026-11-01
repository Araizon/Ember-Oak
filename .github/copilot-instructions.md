# Repository Instructions for GitHub Copilot & Coding Agents

This project has all 7 core engineering and AI agent skill systems installed:

## 1. UI/UX Pro Max Directives
- **Zero-Pill Discipline**: Avoid overuse of `rounded-full` on standard buttons and cards. Use purposeful `rounded-md` (6px) or `rounded-lg` (8px) for buttons, and `rounded-xl` (12px) to `rounded-2xl` (16px) for cards.
- **Anti-AI Slop Mandate**: Avoid indiscriminate 40px heavy blur glassmorphism and repetitive purple-cyan drop shadows. Build contrast through crisp 1px hairline borders (`border-slate-800`) and the 60-30-10 color rule.
- **Typography & Accessibility**: Ensure minimum 4.5:1 text contrast (WCAG AA). Always include clear `focus-visible:ring-2` keyboard focus rings.

## 2. OWASP Top 10 Security Guardrails
- **A01 Broken Access Control**: Verify permissions and session user IDs on all queries.
- **A02 Cryptographic Failures**: Never hardcode API keys or secret tokens. Store credentials in environment variables (`.env`).
- **A03 Injection**: Parameterize all database queries. Sanitize rendered HTML with `DOMPurify`.
- **A05 Misconfiguration**: Enforce defensive HTTP headers (CSP, HSTS, X-Content-Type-Options: nosniff, X-Frame-Options: DENY).
- **A10 SSRF**: Validate remote URLs against an explicit hostname allowlist. Reject internal IPs (`127.0.0.1`, `169.254.169.254`).

## 3. Vercel Web Vitals & Architecture
- Maintain Core Web Vitals thresholds: INP < 200ms, LCP < 2.5s, CLS < 0.1.
- Wrap non-urgent state transitions in `startTransition`.
- Reserve explicit `aspect-ratio` or `width`/`height` on all media containers to eliminate layout shift.
- Avoid large barrel imports. Import individual icons and components directly.

## 4. Agent Dev Workflows (TDD & Clean Code)
- Follow Red-Green-Refactor cycles.
- Separate UI components, custom hooks, and data transport layers.
- Maintain zero compiler errors and zero lint warnings.
