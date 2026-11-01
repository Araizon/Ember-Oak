import { InstalledSkill, SecurityVulnerability } from '../types/skills';

export const INSTALLED_SKILLS: InstalledSkill[] = [
  {
    id: 'ui-ux-pro-max',
    name: 'UI/UX Pro Max',
    category: 'Design & UI/UX',
    repository: 'https://github.com/nextlevelbuilder/ui-ux-pro-max-skill',
    repoOwner: 'nextlevelbuilder',
    repoName: 'ui-ux-pro-max-skill',
    version: '2.5.0',
    description: 'Modern UI/UX design intelligence, design token scales, contrast rules, anti-slop principles, micro-interactions, and component architecture.',
    filePath: '/skills/user_skills/ui-ux-pro-max/SKILL.md',
    tags: ['design-systems', 'tailwind', 'typography', 'accessibility', 'micro-interactions', 'anti-slop'],
    rulesCount: 8,
    badgeColor: 'emerald',
    keyDirectives: [
      {
        title: 'Anti-AI Slop Mandate',
        summary: 'Eliminate repetitive frosted glasscards with 40px cyan glows. Rely on intentional 1px hairline borders and 60-30-10 color discipline.',
        codeSnippet: '/* 60% Canvas / 30% Structural / 10% Accent */\nclassName="bg-slate-950 border border-slate-800/80 text-slate-100"'
      },
      {
        title: 'Zero-Pill Discipline',
        summary: 'Reserve rounded-full for circular avatar chips and badges only. Buttons and cards use purposeful 6px (rounded-md) to 12px (rounded-xl) radii.',
        codeSnippet: '<button className="px-4 py-2 rounded-lg font-medium bg-emerald-500 hover:bg-emerald-400 active:scale-[0.98] transition-all">'
      },
      {
        title: 'Contrast & Accessibility (WCAG 2.1 AA/AAA)',
        summary: 'Verify 4.5:1 minimum contrast for body text and 3:1 for large display elements. Always include clear focus-visible outlines.',
        codeSnippet: 'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 focus-visible:ring-offset-2'
      },
      {
        title: 'Spring Physics & Micro-Interactions',
        summary: 'Replace mechanical linear animations with organic spring transitions (scale 0.98 on press, staggered list reveals 40ms).',
        codeSnippet: 'transition: all 0.2s cubic-bezier(0.16, 1, 0.3, 1);'
      }
    ],
    markdownContent: `---
name: ui-ux-pro-max
description: Modern UI/UX design system intelligence, anti-slop rules, design token scales, contrast rules, typography hierarchy, micro-interactions, and component architecture.
repository: https://github.com/nextlevelbuilder/ui-ux-pro-max-skill
version: 2.5.0
tags: [ui, ux, design-systems, tailwind, accessibility, animations, typography]
---

# UI/UX Pro Max Skill

A rigorous, battle-tested design intelligence skill built for software engineers and AI coding agents to create clean, human-crafted web and mobile interfaces.

## Core Directives & Principles

### 1. The Anti-AI Slop Mandate
- No generic floating glass cards with blur-3xl and heavy violet dropshadows.
- Intentional Contrast & Elevation: 1px border contrast with subtle directional lighting.
- Color Discipline (60-30-10 Rule): 60% Dominant Base, 30% Structural Neutral, 10% Accent.

### 2. Zero-Pill Discipline
- Avoid slapping full-radius pill buttons everywhere.
- Use intentional radii aligned with the design token scale (6px to 12px).

### 3. Typography Hierarchy
- Pair distinctive high-legibility sans-serif with crisp monospaced font for tabular data.
- Strict typographic scale: Display (4xl-6xl), Headings (xl-2xl), Body (sm-base), Micro (xs).`
  },
  {
    id: 'vercel-agent-skills',
    name: 'Vercel Agent Skills',
    category: 'Performance & Architecture',
    repository: 'https://github.com/vercel-labs/agent-skills',
    repoOwner: 'vercel-labs',
    repoName: 'agent-skills',
    version: '1.8.0',
    description: 'Vercel & modern React web application architecture, Core Web Vitals optimization, streaming SSR, edge functions, and bundle splitting.',
    filePath: '/skills/user_skills/vercel-agent-skills/SKILL.md',
    tags: ['react-19', 'nextjs', 'web-vitals', 'edge-runtime', 'streaming', 'bundle-splitting'],
    rulesCount: 6,
    badgeColor: 'cyan',
    keyDirectives: [
      {
        title: 'Core Web Vitals Thresholds',
        summary: 'Target INP < 200ms, LCP < 2.5s, CLS < 0.1. Offload heavy computation from synchronous click handlers using requestAnimationFrame or Web Workers.',
        codeSnippet: '// Defer non-urgent state updates\nstartTransition(() => {\n  setFilterQuery(query);\n});'
      },
      {
        title: 'React 19 State Architecture',
        summary: 'Leverage useTransition, useOptimistic, and Server Actions. Avoid global state cascading updates that cause full DOM re-renders.',
        codeSnippet: 'const [isPending, startTransition] = useTransition();'
      },
      {
        title: 'Zero Layout Shift (CLS) Rules',
        summary: 'Mandate explicit aspect-ratio or width/height on all images and containers. Dynamic banners must never push existing content down.',
        codeSnippet: '<img src="/hero.png" width="800" height="400" className="aspect-[2/1] object-cover" />'
      },
      {
        title: 'Bundle Budget & Selective Imports',
        summary: 'Never use broad wildcard/barrel imports from icon or charting libraries. Import atomic modules to keep initial bundle < 150kB.',
        codeSnippet: 'import { ShieldCheck } from "lucide-react"; // Good\n// Avoid: import * as Lucide from "lucide-react"'
      }
    ],
    markdownContent: `---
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
- Interaction to Next Paint (INP < 200ms)
- Largest Contentful Paint (LCP < 2.5s)
- Cumulative Layout Shift (CLS < 0.1)`
  },
  {
    id: 'mthines-agent-skills',
    name: 'Agent Dev Workflows',
    category: 'Testing & Quality',
    repository: 'https://github.com/mthines/agent-skills',
    repoOwner: 'mthines',
    repoName: 'agent-skills',
    version: '1.4.2',
    description: 'Autonomous developer workflow, Test-Driven Development (TDD), refactoring patterns, clean architecture, and type safety.',
    filePath: '/skills/user_skills/mthines-agent-skills/SKILL.md',
    tags: ['tdd', 'clean-code', 'type-safety', 'refactoring', 'ci-cd', 'error-boundaries'],
    rulesCount: 5,
    badgeColor: 'violet',
    keyDirectives: [
      {
        title: 'Red-Green-Refactor Cycle',
        summary: 'Write explicit assertions for inputs and error conditions before implementing business logic. Write minimal passing code, then clean up.',
        codeSnippet: 'describe("calculateVoucherDiscount", () => {\n  it("applies 20% discount on valid code", () => { ... });\n});'
      },
      {
        title: 'Defensive Trust Boundaries',
        summary: 'Validate all external input data at system boundaries with schemas or discriminated unions before passing deeper into the app.',
        codeSnippet: 'type Result<T, E = Error> = { ok: true; data: T } | { ok: false; error: E };'
      },
      {
        title: 'Clean Domain Separation',
        summary: 'Keep React components purely focused on UI presentation. Extract side-effects and API communication into dedicated service hooks.',
        codeSnippet: 'export function useSkillRegistry() {\n  // State and business logic extracted cleanly\n}'
      }
    ],
    markdownContent: `---
name: mthines-agent-skills
description: Autonomous developer workflow, Test-Driven Development (TDD), refactoring patterns, clean architecture, automated regression guardrails, and type safety.
repository: https://github.com/mthines/agent-skills
version: 1.4.2
tags: [tdd, testing, refactoring, clean-code, architecture, automation]
---

# Agent Developer Workflows (mthines/agent-skills)

Engineering discipline, testing frameworks, and verification protocols designed for autonomous AI agents and professional software developers.`
  },
  {
    id: 'claude-skill-registry',
    name: 'Claude Skill Registry',
    category: 'AI Agent Protocols',
    repository: 'https://github.com/majiayu000/claude-skill-registry',
    repoOwner: 'majiayu000',
    repoName: 'claude-skill-registry',
    version: '3.1.0',
    description: 'Curated registry of Claude agent skills, XML structured prompting, tool calling orchestration, and Chain-of-Thought reasoning schemas.',
    filePath: '/skills/user_skills/claude-skill-registry/SKILL.md',
    tags: ['claude-3-7', 'xml-prompts', 'chain-of-thought', 'tool-use', 'agentic-reasoning'],
    rulesCount: 6,
    badgeColor: 'amber',
    keyDirectives: [
      {
        title: 'Semantic XML Tag Structure',
        summary: 'Frame instructions with explicit <context>, <rules>, <instructions>, and <output_format> XML tags to minimize prompt drift.',
        codeSnippet: '<rules>\n  <rule id="1">Always validate inputs before calling tools</rule>\n</rules>'
      },
      {
        title: 'Chain-of-Thought Scratchpad',
        summary: 'Encourage explicit internal thinking blocks to verify dependencies and edge cases prior to emitting irreversible actions.',
        codeSnippet: '<thinking>\n1. User requested export\n2. Verify zip payload size\n3. Trigger download event\n</thinking>'
      },
      {
        title: 'Action-First Zero-Filler Response',
        summary: 'Skip conversational preamble and sycophantic greetings. Execute tool calls or concise structured output directly.',
        codeSnippet: '// Immediately invoke required tool without conversational delays'
      }
    ],
    markdownContent: `---
name: claude-skill-registry
description: Curated registry of Claude agent skills, XML structured prompting, tool calling orchestration, Chain-of-Thought reasoning schemas, and agent delegation protocols.
repository: https://github.com/majiayu000/claude-skill-registry
version: 3.1.0
tags: [claude, agents, prompt-engineering, tool-use, reasoning, xml-tags]
---

# Claude Skill Registry (majiayu000)

Comprehensive prompt orchestration and tool execution patterns optimized for Anthropic Claude and modern frontier LLM agents.`
  },
  {
    id: 'awesome-copilot',
    name: 'Awesome Copilot',
    category: 'IDE & Prompts',
    repository: 'https://github.com/github/awesome-copilot',
    repoOwner: 'github',
    repoName: 'awesome-copilot',
    version: '2.2.0',
    description: 'GitHub Copilot instructions, workspace configuration (.github/copilot-instructions.md), slash commands, and prompt engineering recipes.',
    filePath: '/skills/user_skills/awesome-copilot/SKILL.md',
    tags: ['copilot', 'github', 'ide-prompts', 'slash-commands', 'copilot-instructions'],
    rulesCount: 7,
    badgeColor: 'blue',
    keyDirectives: [
      {
        title: '.github/copilot-instructions.md Standard',
        summary: 'Place clear project architecture, styling standards, and testing criteria in root .github folder to calibrate GitHub Copilot suggestions.',
        codeSnippet: '# Repository Instructions for GitHub Copilot\n- Strict TypeScript: no any\n- Tailwind CSS utility classes only'
      },
      {
        title: 'File Grounding & Workspace Mentions',
        summary: 'Use @workspace and #file: references to guide context window precision rather than open-ended queries.',
        codeSnippet: '@workspace #file:src/App.tsx how does state propagate to child components?'
      },
      {
        title: 'Slash Command Conventions',
        summary: 'Standardize on /fix (minimal targeted diff), /tests (comprehensive edge cases), /doc (TSDoc types).',
        codeSnippet: '/tests generate edge-case specs including undefined and network error states'
      }
    ],
    markdownContent: `---
name: awesome-copilot
description: GitHub Copilot instructions, workspace configuration (.github/copilot-instructions.md), slash-command patterns, prompt engineering recipes, and contextual memory rules.
repository: https://github.com/github/awesome-copilot
version: 2.2.0
tags: [github-copilot, copilot-instructions, prompt-engineering, developer-tools, ide]
---

# Awesome Copilot & Agent Instructions

The community-standard collection of .github/copilot-instructions.md, agent instructions, and context rules for VS Code, GitHub Copilot, and agentic IDEs.`
  },
  {
    id: 'owasp-top-10',
    name: 'OWASP Top 10 Guardrails',
    category: 'Security & Hardening',
    repository: 'https://owasp.org/www-project-top-ten/',
    repoOwner: 'owasp',
    repoName: 'www-project-top-ten',
    version: '2021.3',
    description: 'OWASP Top 10 web application security guardrails, vulnerability identification, secure coding patterns, and defensive HTTP headers.',
    filePath: '/skills/user_skills/owasp-top-10/SKILL.md',
    tags: ['owasp', 'security', 'xss-prevention', 'sql-injection', 'headers', 'ssrf-guard'],
    rulesCount: 10,
    badgeColor: 'rose',
    keyDirectives: [
      {
        title: 'A01 Broken Access Control',
        summary: 'Enforce server-side role validation on every API endpoint. Never rely on client state flags or unvalidated ID parameters.',
        codeSnippet: 'if (!user.roles.includes("admin")) throw new ForbiddenError("Insufficient permissions");'
      },
      {
        title: 'A03 Injection (SQL, Command, XSS)',
        summary: 'Always use parameterized queries. Sanitize rendered HTML with DOMPurify. Never interpolate raw user input into SQL or shell execution.',
        codeSnippet: 'const user = await db.query("SELECT * FROM users WHERE id = $1", [userId]);'
      },
      {
        title: 'A05 Security Misconfiguration & Headers',
        summary: 'Enforce CSP (Content-Security-Policy), X-Content-Type-Options: nosniff, and strict HSTS headers on all HTTP responses.',
        codeSnippet: 'res.setHeader("Content-Security-Policy", "default-src \'self\'; frame-ancestors \'none\';");'
      },
      {
        title: 'A10 Server-Side Request Forgery (SSRF)',
        summary: 'Enforce strict domain allowlists and reject requests to internal IPs (127.0.0.1, 169.254.169.254, 10.0.0.0/8).',
        codeSnippet: 'const ALLOWED_HOSTS = ["api.github.com", "cdn.example.com"];\nif (!ALLOWED_HOSTS.includes(url.hostname)) throw new Error("Untrusted Host");'
      }
    ],
    markdownContent: `---
name: owasp-top-10
description: OWASP Top 10 web application security guardrails, vulnerability identification, secure coding patterns, automated AST checks, and defensive HTTP headers.
repository: https://owasp.org/www-project-top-ten/
version: 2021.3
tags: [security, owasp, xss, sqli, ssrf, authentication, headers, vulnerability]
---

# OWASP Top 10 Web Application Security Guardrails

The authoritative security standard for modern web developers, engineers, and AI code generation engines.`
  },
  {
    id: 'seo-skills',
    name: 'Technical & Semantic SEO',
    category: 'SEO & Growth',
    repository: 'https://github.com/anonymousAAK/seo-skills',
    repoOwner: 'anonymousAAK',
    repoName: 'seo-skills',
    version: '2.1.0',
    description: 'Technical & Semantic SEO engineering, Schema.org JSON-LD generation, OpenGraph/Twitter social cards, Core Web Vitals, and indexing rules.',
    filePath: '/skills/user_skills/seo-skills/SKILL.md',
    tags: ['seo', 'json-ld', 'opengraph', 'twitter-cards', 'sitemaps', 'schema-markup'],
    rulesCount: 6,
    badgeColor: 'teal',
    keyDirectives: [
      {
        title: 'Essential Meta Architecture',
        summary: 'Title under 60 characters with primary brand keywords; meta description between 150-160 characters with high-converting call to action.',
        codeSnippet: '<title>DevSkills Pro - All-in-One Agent Skill Suite</title>\n<meta name="description" content="Explore installed engineering skills..." />'
      },
      {
        title: 'OpenGraph & Twitter Card Unfurling',
        summary: 'Include 1200x630px high-contrast OG image, explicit aspect ratio tags, and twitter:card summary_large_image.',
        codeSnippet: '<meta property="og:image" content="https://app.dev/og.png" />\n<meta name="twitter:card" content="summary_large_image" />'
      },
      {
        title: 'Schema.org JSON-LD Rich Results',
        summary: 'Embed structured schema in <head> to qualify for Google rich snippets (SoftwareApplication, FAQ, Breadcrumbs).',
        codeSnippet: '<script type="application/ld+json">\n{\n  "@context": "https://schema.org",\n  "@type": "SoftwareApplication",\n  "name": "DevSkills"\n}\n</script>'
      }
    ],
    markdownContent: `---
name: seo-skills
description: Technical & Semantic SEO engineering, Schema.org JSON-LD generation, OpenGraph/Twitter social cards, Core Web Vitals, canonical architecture, and indexing rules.
repository: https://github.com/anonymousAAK/seo-skills
version: 2.1.0
tags: [seo, json-ld, opengraph, twitter-cards, metadata, structured-data, sitemaps]
---

# Technical & Semantic SEO Skills

Comprehensive rules for modern web search visibility, social graph unfurling, and structured search data.`
  }
];

export const VULNERABILITY_CATALOG: SecurityVulnerability[] = [
  {
    id: 'vuln-sqli',
    name: 'SQL String Concatenation Injection',
    owaspCategory: 'A03:2021 - Injection',
    severity: 'Critical',
    cwe: 'CWE-89',
    description: 'Unsanitized user input is directly concatenated into a SQL statement, allowing attackers to bypass authentication or execute arbitrary database queries.',
    vulnerablePattern: /(SELECT|INSERT|UPDATE|DELETE|FROM)\s+.*(\+|`|\$\{.*req\.|\$\{.*params\.)/i,
    remediationAdvice: 'Use parameterized queries ($1, $2) or an ORM prepared statement.',
    safeExample: 'const result = await db.query("SELECT * FROM users WHERE email = $1", [userEmail]);'
  },
  {
    id: 'vuln-xss',
    name: 'Cross-Site Scripting (dangerouslySetInnerHTML)',
    owaspCategory: 'A03:2021 - Injection',
    severity: 'High',
    cwe: 'CWE-79',
    description: 'Rendering unsanitized HTML via dangerouslySetInnerHTML or innerHTML permits malicious script execution in user browsers.',
    vulnerablePattern: /dangerouslySetInnerHTML=\{\s*\{\s*__html:\s*(?!DOMPurify\.sanitize)/,
    remediationAdvice: 'Sanitize HTML with DOMPurify.sanitize(content) or use standard React text rendering.',
    safeExample: '<div dangerouslySetInnerHTML={{ __html: DOMPurify.sanitize(userContent) }} />'
  },
  {
    id: 'vuln-hardcoded-secret',
    name: 'Hardcoded Secret or API Key',
    owaspCategory: 'A02:2021 - Cryptographic Failures',
    severity: 'Critical',
    cwe: 'CWE-798',
    description: 'Hardcoded API tokens, private keys, or passwords embedded in client or server code can be extracted and abused.',
    vulnerablePattern: /(api_key|apiKey|secret_key|secretKey|private_key|token)\s*[:=]\s*['"][A-Za-z0-9_-]{16,}['"]/,
    remediationAdvice: 'Store secrets in environment variables (.env) accessed strictly on the server side via process.env.',
    safeExample: 'const apiKey = process.env.API_SECRET_KEY;'
  },
  {
    id: 'vuln-ssrf',
    name: 'Unrestricted SSRF (fetch on arbitrary user URL)',
    owaspCategory: 'A10:2021 - Server-Side Request Forgery',
    severity: 'High',
    cwe: 'CWE-918',
    description: 'Fetching user-supplied URLs without hostname validation allows internal network reconnaissance (e.g., targeting AWS metadata 169.254.169.254 or localhost).',
    vulnerablePattern: /fetch\(\s*(req\.body\.url|req\.query\.url|targetUrl|userUrl)\s*\)/,
    remediationAdvice: 'Validate URL protocols (only https:) and verify hostnames against a strict domain allowlist.',
    safeExample: 'const parsed = new URL(targetUrl);\nif (!ALLOWED_HOSTS.has(parsed.hostname)) throw new Error("Forbidden host");\nawait fetch(parsed.toString());'
  },
  {
    id: 'vuln-broken-auth',
    name: 'Insecure Direct Object Reference (IDOR)',
    owaspCategory: 'A01:2021 - Broken Access Control',
    severity: 'High',
    cwe: 'CWE-639',
    description: 'Fetching or modifying records based strictly on user-supplied request params without checking if the current authenticated user owns the resource.',
    vulnerablePattern: /db\.find\(\s*req\.params\.id\s*\)(?!.*req\.user)/,
    remediationAdvice: 'Always filter queries by both resourceId AND the authenticated session userId.',
    safeExample: 'const doc = await db.findOne({ id: req.params.id, userId: req.user.id });'
  }
];
