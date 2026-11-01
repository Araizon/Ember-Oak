import React, { useState } from 'react';
import { Bot, Terminal, Copy, Check, Download, Sparkles, Sliders } from 'lucide-react';

export const CopilotLab: React.FC = () => {
  const [framework, setFramework] = useState('react-vite');
  const [styling, setStyling] = useState('tailwind-v4');
  const [persona, setPersona] = useState('architect');
  const [enforceOwasp, setEnforceOwasp] = useState(true);
  const [enforceZeroPill, setEnforceZeroPill] = useState(true);
  const [format, setFormat] = useState<'copilot' | 'cursor' | 'claude'>('copilot');

  const [copied, setCopied] = useState(false);

  const generateInstructions = () => {
    if (format === 'copilot') {
      return `# Repository Instructions for GitHub Copilot (.github/copilot-instructions.md)

## Tech Stack & Architecture
- Framework: ${
        framework === 'react-vite'
          ? 'React 19 + TypeScript (Vite Bundler)'
          : framework === 'nextjs'
          ? 'Next.js App Router (React Server Components)'
          : 'TypeScript Full-Stack'
      }
- Styling System: ${styling === 'tailwind-v4' ? 'Tailwind CSS v4 (@import "tailwindcss")' : 'Modular CSS'}
- State Architecture: Functional components with hooks, immutable transitions, zero redundant re-renders.

## UI/UX Pro Max Directives
${
  enforceZeroPill
    ? '- Zero-Pill Discipline: Avoid rounded-full on standard buttons and cards. Use intentional 6px (rounded-md) to 12px (rounded-xl) radii.\n- 60-30-10 Color Rule: 60% dominant base canvas, 30% structural neutral, 10% accent highlight.'
    : '- Maintain clean design tokens.'
}
- Accessibility: Minimum 4.5:1 text contrast (WCAG AA). Ensure interactive elements have explicit focus-visible rings.

## Security & Reliability (OWASP Guardrails)
${
  enforceOwasp
    ? '- Never interpolate user input directly into SQL queries or shell executions; use parameterized queries.\n- Sanitize all rendered HTML with DOMPurify.\n- Never hardcode API keys or secret credentials in client-side bundles.\n- Enforce strict server-side authorization checks on all endpoints.'
    : '- Follow general secure coding practices.'
}

## Agent Mode & Slash Commands
- /fix: Generate minimal targeted diffs without rewriting unaffected functions.
- /tests: Implement comprehensive unit tests including edge cases, null checks, and error branches.
- /doc: Write concise TSDoc specifications for exported interfaces and methods.`;
    }

    if (format === 'cursor') {
      return `# Cursor Rules (.cursorrules)

You are an expert ${
        persona === 'architect'
          ? 'Principal Software Architect'
          : persona === 'security'
          ? 'Security & OWASP Engineer'
          : 'Clean Code & TDD Craftsman'
      }.

- Framework: ${framework}
- Styling: ${styling}
- Strict TypeScript: No 'any'. Always type parameters, return values, and event signatures.
- Anti-AI Slop: Do not emit generic 40px blurry cards or excessive pill buttons. Use crisp 1px borders and purposeful contrast.
- Performance: Web Vitals first (INP < 200ms, LCP < 2.5s, CLS < 0.1).
- Error Handling: Never fail silently. Use explicit Result types or typed error boundaries.
`;
    }

    // Claude XML format
    return `<agent_system_prompt>
<persona>
  You are an expert ${
    persona === 'architect'
      ? 'Principal Software Architect'
      : persona === 'security'
      ? 'Security & OWASP Specialist'
      : 'Clean Code Craftsman'
  }.
</persona>

<runtime_stack>
  <framework>${framework}</framework>
  <styling>${styling}</styling>
  <type_system>Strict TypeScript with no implicit any</type_system>
</runtime_stack>

<rules>
  <rule id="1">Always verify assumptions inside private thinking tags before emitting code.</rule>
  <rule id="2">Enforce OWASP Top 10 security: parameterized queries, XSS sanitization, secret isolation.</rule>
  <rule id="3">Enforce UI/UX Pro Max standards: zero-pill button discipline, WCAG 4.5:1 contrast, crisp 1px borders.</rule>
  <rule id="4">Output-first: Avoid conversational fluff or sycophancy. Provide pristine, production-ready code.</rule>
</rules>

<instructions>
  1. Inspect file tree and current architecture before proposing edits.
  2. Write complete, functional implementations in a single pass.
  3. Verify type-checks and error boundaries.
</instructions>
</agent_system_prompt>`;
  };

  const outputText = generateInstructions();

  const handleCopy = () => {
    navigator.clipboard.writeText(outputText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownload = () => {
    const filename =
      format === 'copilot'
        ? 'copilot-instructions.md'
        : format === 'cursor'
        ? '.cursorrules'
        : 'claude-prompt.xml';
    const blob = new Blob([outputText], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Intro Banner */}
      <div className="p-6 rounded-2xl bg-gradient-to-r from-blue-950/40 via-slate-900 to-slate-900 border border-blue-500/30 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-blue-500/20 text-blue-400 border border-blue-500/40">
              Interactive Lab
            </span>
            <h2 className="text-xl font-bold text-white tracking-tight">
              Copilot & Claude Instruction Synthesizer
            </h2>
          </div>
          <p className="mt-1 text-sm text-slate-300">
            Powered by the installed Awesome-Copilot and Claude-Skill-Registry skills to generate fine-tuned agent instructions and .cursorrules.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={handleCopy}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold bg-blue-500 hover:bg-blue-400 text-slate-950 transition-colors shadow-md cursor-pointer shrink-0"
          >
            {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
            {copied ? 'Copied Instructions!' : 'Copy Instructions'}
          </button>
          <button
            onClick={handleDownload}
            className="p-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white border border-slate-700 transition-colors"
            title="Download file"
          >
            <Download className="w-4 h-4" />
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Controls */}
        <div className="lg:col-span-5 p-5 rounded-2xl bg-slate-900/90 border border-slate-800 space-y-4">
          <h3 className="text-base font-bold text-white flex items-center gap-2">
            <Sliders className="w-4 h-4 text-blue-400" />
            Target Specification
          </h3>

          <div>
            <label className="block text-xs font-semibold text-slate-400 mb-1">Target Format</label>
            <div className="grid grid-cols-3 gap-2">
              <button
                onClick={() => setFormat('copilot')}
                className={`py-2 px-2 rounded-lg text-xs font-medium border text-center transition-all ${
                  format === 'copilot'
                    ? 'bg-blue-500/20 text-blue-300 border-blue-500/40 font-bold'
                    : 'bg-slate-950 text-slate-400 border-slate-800 hover:text-white'
                }`}
              >
                Copilot MD
              </button>
              <button
                onClick={() => setFormat('cursor')}
                className={`py-2 px-2 rounded-lg text-xs font-medium border text-center transition-all ${
                  format === 'cursor'
                    ? 'bg-blue-500/20 text-blue-300 border-blue-500/40 font-bold'
                    : 'bg-slate-950 text-slate-400 border-slate-800 hover:text-white'
                }`}
              >
                .cursorrules
              </button>
              <button
                onClick={() => setFormat('claude')}
                className={`py-2 px-2 rounded-lg text-xs font-medium border text-center transition-all ${
                  format === 'claude'
                    ? 'bg-blue-500/20 text-blue-300 border-blue-500/40 font-bold'
                    : 'bg-slate-950 text-slate-400 border-slate-800 hover:text-white'
                }`}
              >
                Claude XML
              </button>
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-400 mb-1">Framework Stack</label>
            <select
              value={framework}
              onChange={(e) => setFramework(e.target.value)}
              className="w-full p-2.5 rounded-xl bg-slate-950 border border-slate-800 text-xs text-white outline-none"
            >
              <option value="react-vite">React 19 + TypeScript (Vite)</option>
              <option value="nextjs">Next.js 15 App Router</option>
              <option value="fullstack-node">Full-Stack Node.js / Express</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-400 mb-1">Styling System</label>
            <select
              value={styling}
              onChange={(e) => setStyling(e.target.value)}
              className="w-full p-2.5 rounded-xl bg-slate-950 border border-slate-800 text-xs text-white outline-none"
            >
              <option value="tailwind-v4">Tailwind CSS v4 (@import &quot;tailwindcss&quot;)</option>
              <option value="css-modules">CSS Modules + Design Tokens</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-400 mb-1">Agent Persona</label>
            <select
              value={persona}
              onChange={(e) => setPersona(e.target.value)}
              className="w-full p-2.5 rounded-xl bg-slate-950 border border-slate-800 text-xs text-white outline-none"
            >
              <option value="architect">Principal Full-Stack Architect</option>
              <option value="security">OWASP Security Engineer</option>
              <option value="tdd">Clean Code & TDD Specialist</option>
            </select>
          </div>

          <div className="space-y-2 pt-2 border-t border-slate-800">
            <label className="flex items-center gap-2 text-xs text-slate-300 cursor-pointer">
              <input
                type="checkbox"
                checked={enforceOwasp}
                onChange={(e) => setEnforceOwasp(e.target.checked)}
                className="accent-blue-500 rounded"
              />
              <span>Enforce OWASP Top 10 Security Guardrails</span>
            </label>
            <label className="flex items-center gap-2 text-xs text-slate-300 cursor-pointer">
              <input
                type="checkbox"
                checked={enforceZeroPill}
                onChange={(e) => setEnforceZeroPill(e.target.checked)}
                className="accent-blue-500 rounded"
              />
              <span>Enforce UI/UX Pro Max Zero-Pill & Anti-Slop</span>
            </label>
          </div>
        </div>

        {/* Live Output Preview */}
        <div className="lg:col-span-7 p-5 rounded-2xl bg-slate-900/90 border border-slate-800 flex flex-col justify-between space-y-3">
          <div className="flex items-center justify-between">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 flex items-center gap-2">
              <Bot className="w-4 h-4 text-blue-400" />
              Synthesized Agent Instructions
            </h4>
            <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-slate-800 text-slate-400">
              {format === 'copilot'
                ? '.github/copilot-instructions.md'
                : format === 'cursor'
                ? '.cursorrules'
                : 'claude_prompt.xml'}
            </span>
          </div>

          <div className="flex-1 rounded-xl bg-slate-950 border border-slate-800/90 p-4 font-mono text-xs text-emerald-300 overflow-y-auto max-h-[380px] whitespace-pre leading-relaxed">
            {outputText}
          </div>

          <div className="flex items-center justify-between text-xs text-slate-500 pt-2">
            <span>Ready to place directly into root of repository</span>
            <span className="text-blue-400 font-medium">100% Valid Format</span>
          </div>
        </div>
      </div>
    </div>
  );
};
