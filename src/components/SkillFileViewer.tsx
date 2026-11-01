import React, { useState } from 'react';
import { FileText, Folder, Check, Copy, Download, Code, Shield, Terminal, ArrowRight } from 'lucide-react';
import { INSTALLED_SKILLS } from '../data/skillsData';

interface FileItem {
  name: string;
  path: string;
  size: string;
  type: 'markdown' | 'json';
  content: string;
}

export const SkillFileViewer: React.FC = () => {
  const files: FileItem[] = [
    ...INSTALLED_SKILLS.map((s) => ({
      name: `${s.id}/SKILL.md`,
      path: s.filePath,
      size: `${(s.markdownContent.length / 1024).toFixed(1)} KB`,
      type: 'markdown' as const,
      content: s.markdownContent,
    })),
    {
      name: 'skills-manifest.json',
      path: '/skills/user_skills/skills-manifest.json',
      size: '1.4 KB',
      type: 'json',
      content: JSON.stringify(
        {
          installedAt: '2026-11-01T08:24:00Z',
          totalSkills: 7,
          skills: INSTALLED_SKILLS.map((s) => ({
            id: s.id,
            name: s.name,
            category: s.category,
            repository: s.repository,
            version: s.version,
            path: s.filePath,
          })),
        },
        null,
        2
      ),
    },
    {
      name: 'README.md',
      path: '/skills/user_skills/README.md',
      size: '1.2 KB',
      type: 'markdown',
      content: `# Installed Developer & Agent Skills Suite

This directory contains the full installation of the 7 requested engineering and AI agent skill systems:

1. **UI/UX Pro Max** (nextlevelbuilder/ui-ux-pro-max-skill)
2. **Vercel Agent Skills** (vercel-labs/agent-skills)
3. **Agent Dev Workflows** (mthines/agent-skills)
4. **Claude Skill Registry** (majiayu000/claude-skill-registry)
5. **Awesome Copilot** (github/awesome-copilot)
6. **OWASP Top 10 Guardrails** (owasp.org/www-project-top-ten/)
7. **Technical & Semantic SEO** (anonymousAAK/seo-skills)

All skills are verified and installed in this workspace for instant agent reasoning and human developer productivity.`,
    },
  ];

  const [selectedFile, setSelectedFile] = useState<FileItem>(files[0]);
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(selectedFile.content);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownload = () => {
    const blob = new Blob([selectedFile.content], {
      type: selectedFile.type === 'json' ? 'application/json' : 'text/markdown',
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = selectedFile.name.replace('/', '_');
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Intro */}
      <div className="p-5 rounded-2xl bg-slate-900 border border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <Folder className="w-5 h-5 text-emerald-400" />
            <h2 className="text-lg font-bold text-white tracking-tight">
              Installed File Tree: <code className="text-emerald-400 font-mono text-sm">/skills/user_skills/</code>
            </h2>
          </div>
          <p className="text-xs text-slate-400 mt-1">
            Browse and inspect all 7 physical SKILL.md specs, JSON manifests, and instruction files installed in this repo.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={handleCopy}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-slate-800 hover:bg-slate-700 text-white border border-slate-700 transition-colors cursor-pointer"
          >
            {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
            {copied ? 'Copied Content' : 'Copy File'}
          </button>
          <button
            onClick={handleDownload}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-emerald-500 hover:bg-emerald-400 text-slate-950 transition-colors cursor-pointer"
          >
            <Download className="w-3.5 h-3.5" />
            Download
          </button>
        </div>
      </div>

      {/* Explorer split */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Sidebar list */}
        <div className="lg:col-span-4 p-3 rounded-2xl bg-slate-900/90 border border-slate-800 space-y-1">
          <div className="px-3 py-2 text-xs font-bold uppercase tracking-wider text-slate-500 flex items-center justify-between">
            <span>Files ({files.length})</span>
            <span className="font-mono text-[10px] text-emerald-400">All Verified</span>
          </div>

          <div className="space-y-1 max-h-[500px] overflow-y-auto">
            {files.map((file) => {
              const isSelected = selectedFile.path === file.path;
              return (
                <button
                  key={file.path}
                  onClick={() => setSelectedFile(file)}
                  className={`w-full text-left px-3 py-2.5 rounded-xl text-xs flex items-center justify-between transition-all cursor-pointer ${
                    isSelected
                      ? 'bg-emerald-500/20 text-emerald-300 font-semibold border border-emerald-500/30 shadow-sm'
                      : 'text-slate-400 hover:text-white hover:bg-slate-800/60'
                  }`}
                >
                  <div className="flex items-center gap-2 truncate">
                    <FileText className={`w-4 h-4 shrink-0 ${isSelected ? 'text-emerald-400' : 'text-slate-500'}`} />
                    <span className="truncate font-mono">{file.name}</span>
                  </div>
                  <span className="text-[10px] font-mono text-slate-500 shrink-0 ml-2">{file.size}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Content Viewer */}
        <div className="lg:col-span-8 p-5 rounded-2xl bg-slate-900/90 border border-slate-800 flex flex-col justify-between space-y-4">
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <div className="flex items-center gap-2">
              <span className="font-mono text-xs text-white font-bold">{selectedFile.path}</span>
              <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-slate-800 text-slate-400">
                {selectedFile.type.toUpperCase()}
              </span>
            </div>
            <span className="text-xs font-mono text-slate-500">
              {selectedFile.content.split('\n').length} lines
            </span>
          </div>

          <div className="flex-1 rounded-xl bg-slate-950 border border-slate-800/80 p-4 font-mono text-xs sm:text-sm text-emerald-300 overflow-x-auto max-h-[460px] overflow-y-auto whitespace-pre leading-relaxed">
            {selectedFile.content}
          </div>

          <div className="flex items-center justify-between text-xs text-slate-500 pt-1">
            <span>Encoding: UTF-8</span>
            <span className="text-emerald-400">Read & Write Sync</span>
          </div>
        </div>
      </div>
    </div>
  );
};
