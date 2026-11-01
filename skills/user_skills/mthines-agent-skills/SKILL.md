---
name: mthines-agent-skills
description: Autonomous developer workflow, Test-Driven Development (TDD), refactoring patterns, clean architecture, automated regression guardrails, and type safety.
repository: https://github.com/mthines/agent-skills
version: 1.4.2
tags: [tdd, testing, refactoring, clean-code, architecture, automation]
---

# Agent Developer Workflows (mthines/agent-skills)

Engineering discipline, testing frameworks, and verification protocols designed for autonomous AI agents and professional software developers.

## Core Rules & Execution Flow

### 1. Test-Driven Verification Cycle (Red -> Green -> Refactor)
- **Phase 1: Specification (Red)**: Write unit and integration test fixtures defining expected inputs, edge cases, and error boundaries BEFORE authoring business logic.
- **Phase 2: Minimal Solution (Green)**: Implement the cleanest direct code that passes all assertions. Avoid speculative over-engineering.
- **Phase 3: Structural Polish (Refactor)**: Eliminate duplicate logic, extract domain services, and enforce strict TypeScript typing while keeping tests green.

### 2. Error Boundary & Defensive Programming
- Avoid uncaught asynchronous rejections: Wrap I/O operations with structured `Result<T, E>` or `try/catch` handlers that produce descriptive user-friendly error states.
- Validate inputs at trust boundaries with strict schemas (e.g. `zod` or TypeScript discriminated unions).
- Never fail silently: Log actionable context (status code, component name, timestamp, input parameters).

### 3. Clean Domain Architecture
- Separate UI layer (React components) from application logic (custom hooks/services) and data transport (API clients/fetch wrappers).
- Keep pure utility functions deterministic with zero side-effects.
- Prefer single-responsibility modules: File size ideally under 300 lines of code.

### 4. Continuous Integration & Git Discipline
- Commit messages follow Conventional Commits format: `feat:`, `fix:`, `refactor:`, `test:`, `docs:`, `chore:`.
- Enforce strict TypeScript compiler flags (`strict: true`, `noImplicitAny: true`, `noUnusedLocals: true`).
- Maintain zero compiler warnings and zero lint errors before merging changes.
