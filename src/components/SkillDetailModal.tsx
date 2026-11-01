import React, { useState } from 'react';
import { X, Copy, Check, ExternalLink, Terminal, Shield, FileText, Download } from 'lucide-react';
import { InstalledSkill } from '../types/skills';

interface SkillDetailModalProps {
  skill: InstalledSkill | null;
  onClose: () => void;
  onLaunchLab?: (labId: string) => void;
}

export const SkillDetailModal: React.FC<SkillDetailModalProps> = ({
  skill,
  onClose,
  onLaunchLab,
}) => {
  const [viewRaw, setViewRaw] = useState(false);
  const [copied, setCopied] = useState(false);

  if (!skill) return null;

  const handleCopy = () => {
    navigator.clipboard.writeText(skill.markdownContent);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownload = () => {
    const blob = new Blob([skill.markdownContent], { type: 'text/markdown' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${skill.id}-SKILL.md`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const getLabId = (skillId: string) => {
    if (skillId === 'ui-ux-pro-max') return 'ui-ux';
    if (skillId === 'owasp-top-10') return 'owasp';
    if (skillId === 'seo-skills') return 'seo';
    if (skillId === 'awesome-copilot' || skillId === 'claude-skill-registry') return 'copilot';
    if (skillId === 'vercel-agent-skills' || skillId === 'mthines-agent-skills') return 'vitals';
    return 'ui-ux';
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-slate-950/80 backdrop-blur-sm animate-fade-in">
      <div
        className="relative w-full max-w-4xl max-h-[90vh] flex flex-col bg-slate-900 border border-slate-700/80 rounded-2xl shadow-2xl overflow-hidden text-slate-200"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-800 bg-slate-950/50">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400">
              <Shield className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-lg font-bold text-white tracking-tight">{skill.name}</h2>
                <span className="font-mono text-xs px-2 py-0.5 rounded bg-slate-800 text-slate-400 border border-slate-700">
                  v{skill.version}
                </span>
              </div>
              <p className="text-xs text-slate-400 font-mono mt-0.5">{skill.filePath}</p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setViewRaw(!viewRaw)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-all ${
                viewRaw
                  ? 'bg-emerald-500 text-slate-950 border-emerald-400 font-bold'
                  : 'bg-slate-800 text-slate-300 border-slate-700 hover:text-white'
              }`}
            >
              <FileText className="w-3.5 h-3.5 inline mr-1" />
              {viewRaw ? 'Formatted' : 'Raw Markdown'}
            </button>
            <button
              onClick={handleCopy}
              className="p-2 rounded-lg bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-300 hover:text-white transition-colors"
              title="Copy SKILL.md"
            >
              {copied ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
            </button>
            <button
              onClick={handleDownload}
              className="p-2 rounded-lg bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-300 hover:text-white transition-colors"
              title="Download SKILL.md"
            >
              <Download className="w-4 h-4" />
            </button>
            <button
              onClick={onClose}
              className="p-2 rounded-lg bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-400 hover:text-white transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Content Body */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {viewRaw ? (
            <div className="rounded-xl bg-slate-950 p-4 border border-slate-800 font-mono text-xs sm:text-sm text-emerald-300 overflow-x-auto whitespace-pre leading-relaxed">
              {skill.markdownContent}
            </div>
          ) : (
            <>
              {/* Description & Source */}
              <div className="p-4 rounded-xl bg-slate-950/60 border border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h4 className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Description</h4>
                  <p className="mt-1 text-sm text-slate-200">{skill.description}</p>
                </div>
                <div className="flex items-center gap-2">
                  <a
                    href={skill.repository}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-slate-800 hover:bg-slate-700 text-white border border-slate-700 transition-colors whitespace-nowrap"
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                    Source GitHub
                  </a>
                  {onLaunchLab && (
                    <button
                      onClick={() => {
                        onClose();
                        onLaunchLab(getLabId(skill.id));
                      }}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-emerald-500 hover:bg-emerald-400 text-slate-950 transition-colors whitespace-nowrap cursor-pointer"
                    >
                      Open Interactive Lab
                    </button>
                  )}
                </div>
              </div>

              {/* Key Directives */}
              <div>
                <h3 className="text-sm font-bold uppercase tracking-wider text-slate-400 mb-3 flex items-center gap-2">
                  <Terminal className="w-4 h-4 text-emerald-400" />
                  Key Directives & Implementation Patterns
                </h3>
                <div className="grid grid-cols-1 gap-3">
                  {skill.keyDirectives.map((dir, idx) => (
                    <div
                      key={idx}
                      className="p-4 rounded-xl bg-slate-950/80 border border-slate-800/90 space-y-2"
                    >
                      <div className="font-semibold text-white text-sm sm:text-base">{dir.title}</div>
                      <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">{dir.summary}</p>
                      {dir.codeSnippet && (
                        <div className="mt-2 p-3 rounded-lg bg-slate-950 border border-slate-800/80 font-mono text-xs text-emerald-400 overflow-x-auto whitespace-pre">
                          {dir.codeSnippet}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              {/* Tags */}
              <div className="pt-2">
                <h4 className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">Capabilities & Tags</h4>
                <div className="flex flex-wrap gap-2">
                  {skill.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2.5 py-1 rounded-md text-xs font-mono bg-slate-800 text-slate-300 border border-slate-700"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>
              </div>
            </>
          )}
        </div>

        {/* Footer */}
        <div className="px-6 py-3 border-t border-slate-800 bg-slate-950/50 flex items-center justify-between text-xs text-slate-400">
          <span>Installed at: <code className="text-slate-300">{skill.filePath}</code></span>
          <button
            onClick={onClose}
            className="px-4 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-white font-medium transition-colors"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};
