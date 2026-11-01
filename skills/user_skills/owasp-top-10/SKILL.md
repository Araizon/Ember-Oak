---
name: owasp-top-10
description: OWASP Top 10 web application security guardrails, vulnerability identification, secure coding patterns, automated AST checks, and defensive HTTP headers.
repository: https://owasp.org/www-project-top-ten/
version: 2021.3
tags: [security, owasp, xss, sqli, ssrf, authentication, headers, vulnerability]
---

# OWASP Top 10 Web Application Security Guardrails

The authoritative security standard for modern web developers, engineers, and AI code generation engines.

## The 10 Core Security Guardrails

### A01:2021 - Broken Access Control
- Enforce strict server-side authorization checks on EVERY route and data query. Never trust client-side claims or role flags.
- Disable directory listing and ensure file uploads validate permissions and paths to avoid Directory Traversal (`../`).
- Implement Role-Based Access Control (RBAC) with least privilege principles.

### A02:2021 - Cryptographic Failures
- Never store passwords in plain text; use salted `bcrypt`, `argon2`, or `scrypt`.
- Mandate TLS 1.3 for all endpoints with HTTP Strict Transport Security (HSTS).
- Never hardcode API keys, private tokens, or secrets in frontend bundles or public repositories.

### A03:2021 - Injection (SQL, NoSQL, OS Command, XSS)
- **SQL/NoSQL**: Always use parameterized queries or ORM query builders (e.g., Prisma, Drizzle, prepared statements). Never concatenate user input directly into query strings.
- **Cross-Site Scripting (XSS)**:
  - Sanitize all rendered HTML using trusted libraries like DOMPurify.
  - Never use `dangerouslySetInnerHTML` with unsanitized user inputs.
  - Set a strong Content Security Policy (CSP).

### A04:2021 - Insecure Design
- Integrate threat modeling into architecture discussions before writing code.
- Implement rate limiting on sensitive endpoints (login, password reset, token exchange).

### A05:2021 - Security Misconfiguration
- Disable default credentials, verbose stack traces in production error responses, and unnecessary debug endpoints.
- Configure secure HTTP headers:
  - `Content-Security-Policy: default-src 'self'`
  - `X-Content-Type-Options: nosniff`
  - `X-Frame-Options: DENY`
  - `Referrer-Policy: strict-origin-when-cross-origin`
  - `Permissions-Policy: geolocation=(), camera=(), microphone=()`

### A06:2021 - Vulnerable and Outdated Components
- Regularly run `npm audit` or automated dependency scanners (Dependabot, Snyk).
- Remove unused dependencies to reduce attack surface.

### A07:2021 - Identification and Authentication Failures
- Enforce Multi-Factor Authentication (MFA) where possible.
- Implement strict session management: use `HttpOnly`, `Secure`, `SameSite=Strict` cookies.
- Defend against brute force with exponential backoff and CAPTCHA rate limits.

### A08:2021 - Software and Data Integrity Failures
- Verify software supply chain integrity using subresource integrity (SRI) hashes on CDN scripts.
- Validate and sign serialized payloads (e.g., JWT signatures with asymmetric keys RS256/ES256).

### A09:2021 - Security Logging and Monitoring Failures
- Log all login failures, privilege escalations, and high-impact administrative actions.
- Avoid logging sensitive user data (PII, passwords, credit card details, session tokens).

### A10:2021 - Server-Side Request Forgery (SSRF)
- Validate and sanitize all remote URLs supplied by users.
- Block loopback (`127.0.0.1`, `localhost`) and private IP ranges (`10.0.0.0/8`, `172.16.0.0/12`, `192.168.0.0/16`, `169.254.169.254`).
- Maintain an explicit domain allowlist for webhooks and external image fetching.
