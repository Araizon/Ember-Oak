import React, { useState } from 'react';
import { ExternalLink, Copy, Check, Terminal, Sparkles, BookOpen } from 'lucide-react';
import { InstalledSkill } from '../types/skills';

interface SkillCardProps {
  skill: InstalledSkill;
  onOpenDetails: (skill: InstalledSkill) => void;
  onOpenLab?: (skillId: string) => void;
}

export const SkillCard: React.FC<SkillCardProps> = ({
  skill,
  onOpenDetails,
  onOpenLab,
}) => {
  const [copied, setCopied] = useState(false);

  const handleCopySkill = (e: React.MouseEvent) => {
    e.stopPropagation();
    navigator.clipboard.writeText(skill.markdownContent);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const badgeColorClasses: Record<string, string> = {
    emerald: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30',
    cyan: 'bg-cyan-500/10 text-cyan-400 border-cyan-500/30',
    violet: 'bg-violet-500/10 text-violet-400 border-violet-500/30',
    amber: 'bg-amber-500/10 text-amber-400 border-amber-500/30',
    blue: 'bg-blue-500/10 text-blue-400 border-blue-500/30',
    rose: 'bg-rose-500/10 text-rose-400 border-rose-500/30',
    teal: 'bg-teal-500/10 text-teal-400 border-teal-500/30',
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
    <div
      onClick={() => onOpenDetails(skill)}
      className="group relative flex flex-col justify-between p-5 rounded-2xl bg-slate-900/80 hover:bg-slate-900 border border-slate-800/90 hover:border-slate-700 transition-all duration-200 cursor-pointer shadow-lg hover:shadow-xl hover:shadow-emerald-950/20"
    >
      <div>
        {/* Top Header */}
        <div className="flex items-start justify-between gap-3 mb-3">
          <div className="flex flex-wrap items-center gap-2">
            <span
              className={`inline-flex items-center px-2.5 py-0.5 rounded-md text-xs font-semibold border ${
                badgeColorClasses[skill.badgeColor] || badgeColorClasses.emerald
              }`}
            >
              {skill.category}
            </span>
            <span className="text-xs font-mono text-slate-500 bg-slate-800/60 px-2 py-0.5 rounded">
              v{skill.version}
            </span>
          </div>

          <div className="flex items-center gap-1.5" onClick={(e) => e.stopPropagation()}>
            <button
              onClick={handleCopySkill}
              title="Copy SKILL.md Content"
              className="p-1.5 rounded-lg text-slate-400 hover:text-white bg-slate-800/60 hover:bg-slate-800 border border-slate-700/60 transition-colors"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
            </button>
            <a
              href={skill.repository}
              target="_blank"
              rel="noreferrer"
              title="View Source on GitHub"
              className="p-1.5 rounded-lg text-slate-400 hover:text-white bg-slate-800/60 hover:bg-slate-800 border border-slate-700/60 transition-colors"
            >
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>

        {/* Skill Title & Description */}
        <h3 className="text-lg font-bold text-white group-hover:text-emerald-300 transition-colors tracking-tight">
          {skill.name}
        </h3>
        <p className="mt-1.5 text-xs sm:text-sm text-slate-400 leading-relaxed line-clamp-2">
          {skill.description}
        </p>

        {/* Directives Preview */}
        <div className="mt-4 space-y-2">
          <div className="text-xs font-semibold uppercase tracking-wider text-slate-500 flex items-center gap-1.5">
            <Terminal className="w-3.5 h-3.5 text-emerald-400" />
            Key Directives & Rules
          </div>
          <div className="space-y-1.5">
            {skill.keyDirectives.slice(0, 2).map((dir, idx) => (
              <div
                key={idx}
                className="text-xs p-2 rounded-lg bg-slate-950/60 border border-slate-800/80 text-slate-300"
              >
                <div className="font-medium text-slate-200">{dir.title}</div>
                <div className="text-slate-400 text-xs mt-0.5 line-clamp-1">{dir.summary}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Footer Tags & Actions */}
      <div className="mt-5 pt-4 border-t border-slate-800/70 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-1.5">
          {skill.tags.slice(0, 3).map((tag) => (
            <span
              key={tag}
              className="text-[11px] font-mono px-2 py-0.5 rounded bg-slate-800/80 text-slate-400 border border-slate-700/50"
            >
              #{tag}
            </span>
          ))}
          {skill.tags.length > 3 && (
            <span className="text-[11px] font-mono px-1.5 py-0.5 text-slate-500">
              +{skill.tags.length - 3}
            </span>
          )}
        </div>

        <div className="flex items-center gap-2" onClick={(e) => e.stopPropagation()}>
          {onOpenLab && (
            <button
              onClick={() => onOpenLab(getLabId(skill.id))}
              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 transition-all cursor-pointer"
            >
              <Sparkles className="w-3 h-3 text-amber-400" />
              Launch Lab
            </button>
          )}
          <button
            onClick={() => onOpenDetails(skill)}
            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-medium text-slate-300 hover:text-white bg-slate-800/80 hover:bg-slate-800 border border-slate-700/60 transition-all cursor-pointer"
          >
            <BookOpen className="w-3 h-3" />
            Inspect
          </button>
        </div>
      </div>
    </div>
  );
};
