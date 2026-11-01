---
name: awesome-copilot
description: GitHub Copilot instructions, workspace configuration (.github/copilot-instructions.md), slash-command patterns, prompt engineering recipes, and contextual memory rules.
repository: https://github.com/github/awesome-copilot
version: 2.2.0
tags: [github-copilot, copilot-instructions, prompt-engineering, developer-tools, ide]
---

# Awesome Copilot & Agent Instructions

The community-standard collection of `.github/copilot-instructions.md`, agent instructions, and context rules for VS Code, GitHub Copilot, and agentic IDEs.

## Core Rules & Templates

### 1. The Standard `.github/copilot-instructions.md` Blueprint
Place this file in the `.github/` folder of any repository to ground GitHub Copilot with project-specific constraints:

```markdown
# Repository Instructions for GitHub Copilot

## Tech Stack
- Framework: React 19 + TypeScript (Vite bundler)
- Styling: Tailwind CSS v4 (using @import "tailwindcss")
- State Management: React hooks + custom state machines
- Testing: Vitest + Testing Library

## Code Quality Requirements
- Strict TypeScript: No `any` types; define explicit interfaces.
- Component Architecture: Functional components with explicit prop types.
- Styling: Tailwind utility classes only. No inline styles.
- Imports: Group external dependencies first, followed by internal aliases (`@/...`).

## Testing & Safety
- Run linting before proposing commits.
- Ensure all asynchronous promises handle error states gracefully.
- Follow OWASP secure coding guidelines for all user inputs.
```

### 2. Context Grounding Recipes
- Use file references (`#file:src/App.tsx`, `@workspace`) to pin exact dependencies instead of asking the model to guess file structure.
- Prefix prompts with role anchors: "Act as a principal frontend architect..."
- Specify negative constraints explicitly: "Do not use deprecated class components. Do not install additional npm packages without explicit request."

### 3. Agent Mode & Slash Commands
- `/fix`: Diagnose compile errors and provide minimal diffs.
- `/tests`: Generate edge-case testing matrices including nullish inputs and network timeouts.
- `/explain`: Provide step-by-step conceptual explanations without dumping excessive boilerplate.
- `/doc`: Generate JSDoc/TSDoc with parameter types and return contracts.
