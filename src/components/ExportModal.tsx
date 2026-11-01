import React, { useState } from 'react';
import { X, Download, Archive, Check, FileCheck, Layers, Sparkles } from 'lucide-react';
import JSZip from 'jszip';
import { INSTALLED_SKILLS } from '../data/skillsData';

interface ExportModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ExportModal: React.FC<ExportModalProps> = ({ isOpen, onClose }) => {
  const [isExporting, setIsExporting] = useState(false);
  const [exported, setExported] = useState(false);

  if (!isOpen) return null;

  const handleDownloadZip = async () => {
    setIsExporting(true);
    try {
      const zip = new JSZip();

      // Folder structure inside the zip
      const skillsFolder = zip.folder('skills');

      // Add each installed skill
      INSTALLED_SKILLS.forEach((skill) => {
        const skillSubFolder = skillsFolder?.folder(skill.id);
        skillSubFolder?.file('SKILL.md', skill.markdownContent);
      });

      // Add skills manifest
      const manifest = {
        name: 'DevSkills Pro Installed Bundle',
        version: '1.0.0',
        exportedAt: new Date().toISOString(),
        skillsCount: INSTALLED_SKILLS.length,
        skills: INSTALLED_SKILLS.map((s) => ({
          id: s.id,
          name: s.name,
          category: s.category,
          repository: s.repository,
          version: s.version,
          rulesCount: s.rulesCount,
        })),
      };
      zip.file('skills-manifest.json', JSON.stringify(manifest, null, 2));

      // Add .github/copilot-instructions.md
      const githubFolder = zip.folder('.github');
      githubFolder?.file(
        'copilot-instructions.md',
        `# Repository Instructions for GitHub Copilot\n\n- UI/UX: Enforce zero-pill discipline (6px to 12px radii), 60-30-10 color rule, WCAG 4.5:1 text contrast.\n- Security: Enforce OWASP Top 10 rules. Parameterize all SQL queries, sanitize HTML with DOMPurify, never hardcode secrets.\n- Vercel Performance: Maintain Web Vitals (INP < 200ms, LCP < 2.5s, CLS < 0.1).\n- Quality: Adhere to TDD Red-Green-Refactor workflows and clean domain architecture.`
      );

      // Add .cursorrules
      zip.file(
        '.cursorrules',
        `# Cursor Rules\nYou are an autonomous senior software engineer grounded in the 7 installed DevSkills: UI/UX Pro Max, Vercel Agent Skills, OWASP Top 10, Technical SEO, Claude Skill Registry, Awesome Copilot, and Agent Dev Workflows.`
      );

      // Add README.md
      zip.file(
        'README.md',
        `# DevSkills Pro - Complete Installed Skill Suite\n\nThis bundle packages all 7 installed engineering and AI agent skill systems:\n\n1. UI/UX Pro Max (Design Systems & Anti-Slop)\n2. Vercel Agent Skills (Web Vitals & Performance)\n3. Agent Dev Workflows (TDD & Quality)\n4. Claude Skill Registry (Agent Prompts & Tool-Use)\n5. Awesome Copilot (Workspace Grounding)\n6. OWASP Top 10 Guardrails (Web Security)\n7. Technical & Semantic SEO (Meta & Structured Data)\n\nPlace into any codebase or agent directory for instant grounding!`
      );

      // Generate blob
      const content = await zip.generateAsync({ type: 'blob' });
      const url = URL.createObjectURL(content);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'devskills-installed-bundle.zip';
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);

      setExported(true);
      setTimeout(() => setExported(false), 3000);
    } catch (err) {
      console.error('Failed to export zip:', err);
    } finally {
      setIsExporting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm animate-fade-in">
      <div
        className="relative w-full max-w-xl bg-slate-900 border border-slate-700/80 rounded-2xl shadow-2xl p-6 text-slate-200 space-y-6"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-800 pb-4">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400">
              <Archive className="w-6 h-6" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-white tracking-tight">
                Export All 7 Installed Skills Bundle
              </h3>
              <p className="text-xs text-slate-400">
                Single-click package ready for Cursor, Claude Code, Copilot, Cline, or AI Studio.
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Contents Included */}
        <div className="space-y-3">
          <div className="text-xs font-bold uppercase tracking-wider text-slate-400 flex items-center gap-2">
            <Layers className="w-4 h-4 text-emerald-400" />
            Files Included in Archive (.zip)
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 max-h-56 overflow-y-auto pr-1">
            {INSTALLED_SKILLS.map((skill) => (
              <div
                key={skill.id}
                className="p-2.5 rounded-xl bg-slate-950/80 border border-slate-800/80 flex items-center gap-2.5 text-xs"
              >
                <FileCheck className="w-4 h-4 text-emerald-400 shrink-0" />
                <div className="truncate">
                  <span className="font-semibold text-white truncate block">{skill.name}</span>
                  <span className="font-mono text-[10px] text-slate-500 block truncate">
                    skills/{skill.id}/SKILL.md
                  </span>
                </div>
              </div>
            ))}
            <div className="p-2.5 rounded-xl bg-slate-950/80 border border-slate-800/80 flex items-center gap-2.5 text-xs">
              <FileCheck className="w-4 h-4 text-cyan-400 shrink-0" />
              <div className="truncate">
                <span className="font-semibold text-white">Copilot Instructions</span>
                <span className="font-mono text-[10px] text-slate-500 block">
                  .github/copilot-instructions.md
                </span>
              </div>
            </div>
            <div className="p-2.5 rounded-xl bg-slate-950/80 border border-slate-800/80 flex items-center gap-2.5 text-xs">
              <FileCheck className="w-4 h-4 text-amber-400 shrink-0" />
              <div className="truncate">
                <span className="font-semibold text-white">Cursor Rules</span>
                <span className="font-mono text-[10px] text-slate-500 block">.cursorrules</span>
              </div>
            </div>
          </div>
        </div>

        {/* CTA */}
        <div className="pt-2 border-t border-slate-800 flex items-center justify-between gap-3">
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-xl text-xs sm:text-sm font-medium text-slate-400 hover:text-white bg-slate-800/80 hover:bg-slate-800 transition-colors"
          >
            Cancel
          </button>
          <button
            onClick={handleDownloadZip}
            disabled={isExporting}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold bg-emerald-500 hover:bg-emerald-400 text-slate-950 transition-all shadow-lg shadow-emerald-500/20 active:scale-95 cursor-pointer disabled:opacity-50"
          >
            {exported ? (
              <>
                <Check className="w-4 h-4" /> Downloaded ZIP!
              </>
            ) : isExporting ? (
              'Packaging Archive...'
            ) : (
              <>
                <Download className="w-4 h-4" /> Download Complete ZIP
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};
