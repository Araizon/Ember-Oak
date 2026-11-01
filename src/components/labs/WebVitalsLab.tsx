import React, { useState } from 'react';
import { Gauge, CheckCircle2, AlertTriangle, XCircle, Zap, Shield, Layers, FileCode } from 'lucide-react';

export const WebVitalsLab: React.FC = () => {
  const [inp, setInp] = useState(120); // ms
  const [lcp, setLcp] = useState(1.8); // s
  const [cls, setCls] = useState(0.04);

  const getInpStatus = (val: number) => {
    if (val <= 200) return { label: 'Good', color: 'text-emerald-400', bg: 'bg-emerald-500/20', border: 'border-emerald-500/30' };
    if (val <= 500) return { label: 'Needs Improvement', color: 'text-amber-400', bg: 'bg-amber-500/20', border: 'border-amber-500/30' };
    return { label: 'Poor', color: 'text-rose-400', bg: 'bg-rose-500/20', border: 'border-rose-500/30' };
  };

  const getLcpStatus = (val: number) => {
    if (val <= 2.5) return { label: 'Good', color: 'text-emerald-400', bg: 'bg-emerald-500/20', border: 'border-emerald-500/30' };
    if (val <= 4.0) return { label: 'Needs Improvement', color: 'text-amber-400', bg: 'bg-amber-500/20', border: 'border-amber-500/30' };
    return { label: 'Poor', color: 'text-rose-400', bg: 'bg-rose-500/20', border: 'border-rose-500/30' };
  };

  const getClsStatus = (val: number) => {
    if (val <= 0.1) return { label: 'Good', color: 'text-emerald-400', bg: 'bg-emerald-500/20', border: 'border-emerald-500/30' };
    if (val <= 0.25) return { label: 'Needs Improvement', color: 'text-amber-400', bg: 'bg-amber-500/20', border: 'border-amber-500/30' };
    return { label: 'Poor', color: 'text-rose-400', bg: 'bg-rose-500/20', border: 'border-rose-500/30' };
  };

  const inpStatus = getInpStatus(inp);
  const lcpStatus = getLcpStatus(lcp);
  const clsStatus = getClsStatus(cls);

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Intro Banner */}
      <div className="p-6 rounded-2xl bg-gradient-to-r from-cyan-950/40 via-slate-900 to-slate-900 border border-cyan-500/30 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-cyan-500/20 text-cyan-400 border border-cyan-500/40">
              Interactive Lab
            </span>
            <h2 className="text-xl font-bold text-white tracking-tight">
              Vercel Core Web Vitals & Performance Matrix
            </h2>
          </div>
          <p className="mt-1 text-sm text-slate-300">
            Real-time scoring and architectural remediation guidelines from vercel-labs/agent-skills for INP, LCP, and CLS.
          </p>
        </div>
      </div>

      {/* Vitals Metric Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* INP */}
        <div className="p-5 rounded-2xl bg-slate-900/90 border border-slate-800 space-y-4">
          <div className="flex items-center justify-between">
            <span className="font-bold text-sm text-white">Interaction to Next Paint (INP)</span>
            <span className={`px-2 py-0.5 rounded text-xs font-semibold border ${inpStatus.bg} ${inpStatus.color} ${inpStatus.border}`}>
              {inpStatus.label}
            </span>
          </div>

          <div className="text-center py-2">
            <span className="text-4xl font-extrabold font-mono text-white">{inp}</span>
            <span className="text-sm font-mono text-slate-400 ml-1">ms</span>
            <div className="text-xs text-slate-500 mt-1">Target: &lt; 200ms</div>
          </div>

          <input
            type="range"
            min="20"
            max="800"
            step="10"
            value={inp}
            onChange={(e) => setInp(Number(e.target.value))}
            className="w-full accent-cyan-500 cursor-pointer"
          />

          <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 text-xs text-slate-300 space-y-1">
            <span className="font-semibold text-cyan-400">Vercel Rule:</span>
            <p>
              Avoid synchronous blocking handlers on click/input. Wrap non-urgent updates in React 19{' '}
              <code className="text-emerald-300">startTransition</code> or yield with microtasks.
            </p>
          </div>
        </div>

        {/* LCP */}
        <div className="p-5 rounded-2xl bg-slate-900/90 border border-slate-800 space-y-4">
          <div className="flex items-center justify-between">
            <span className="font-bold text-sm text-white">Largest Contentful Paint (LCP)</span>
            <span className={`px-2 py-0.5 rounded text-xs font-semibold border ${lcpStatus.bg} ${lcpStatus.color} ${lcpStatus.border}`}>
              {lcpStatus.label}
            </span>
          </div>

          <div className="text-center py-2">
            <span className="text-4xl font-extrabold font-mono text-white">{lcp.toFixed(1)}</span>
            <span className="text-sm font-mono text-slate-400 ml-1">s</span>
            <div className="text-xs text-slate-500 mt-1">Target: &lt; 2.5s</div>
          </div>

          <input
            type="range"
            min="0.5"
            max="6.0"
            step="0.1"
            value={lcp}
            onChange={(e) => setLcp(Number(e.target.value))}
            className="w-full accent-cyan-500 cursor-pointer"
          />

          <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 text-xs text-slate-300 space-y-1">
            <span className="font-semibold text-cyan-400">Vercel Rule:</span>
            <p>
              Preload primary hero image with{' '}
              <code className="text-emerald-300">fetchpriority=&quot;high&quot;</code> and preload webfonts with crossorigin.
            </p>
          </div>
        </div>

        {/* CLS */}
        <div className="p-5 rounded-2xl bg-slate-900/90 border border-slate-800 space-y-4">
          <div className="flex items-center justify-between">
            <span className="font-bold text-sm text-white">Cumulative Layout Shift (CLS)</span>
            <span className={`px-2 py-0.5 rounded text-xs font-semibold border ${clsStatus.bg} ${clsStatus.color} ${clsStatus.border}`}>
              {clsStatus.label}
            </span>
          </div>

          <div className="text-center py-2">
            <span className="text-4xl font-extrabold font-mono text-white">{cls.toFixed(2)}</span>
            <div className="text-xs text-slate-500 mt-1">Target: &lt; 0.10</div>
          </div>

          <input
            type="range"
            min="0.0"
            max="0.5"
            step="0.01"
            value={cls}
            onChange={(e) => setCls(Number(e.target.value))}
            className="w-full accent-cyan-500 cursor-pointer"
          />

          <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 text-xs text-slate-300 space-y-1">
            <span className="font-semibold text-cyan-400">Vercel Rule:</span>
            <p>
              Always set explicit dimensions or CSS <code className="text-emerald-300">aspect-ratio</code> on media. Match skeleton placeholders exactly to dynamic content.
            </p>
          </div>
        </div>
      </div>

      {/* Architecture Checklist */}
      <div className="p-6 rounded-2xl bg-slate-900/90 border border-slate-800 space-y-4">
        <h3 className="text-base font-bold text-white flex items-center gap-2">
          <Zap className="w-4 h-4 text-cyan-400" />
          Vercel Agent Skills: Production Performance Checklist
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {[
            {
              title: 'Dynamic Code Splitting for Heavy Modules',
              desc: 'Use React.lazy() and Suspense for charts, 3D canvases, and complex modals to keep first bundle < 150kB.',
            },
            {
              title: 'Stale-While-Revalidate Edge Caching',
              desc: 'Include Cache-Control: public, s-maxage=3600, stale-while-revalidate=86400 on public CDN assets.',
            },
            {
              title: 'Zero Barrel/Wildcard Imports',
              desc: 'Import named icons individually (e.g., import { Check } from "lucide-react") instead of full namespace bundles.',
            },
            {
              title: 'Streaming & Progressive Hydration',
              desc: 'Stream critical application shells immediately and stream deferred data dependencies with Suspense.',
            },
          ].map((item, idx) => (
            <div
              key={idx}
              className="p-3.5 rounded-xl bg-slate-950 border border-slate-800/80 flex items-start gap-3"
            >
              <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
              <div>
                <h4 className="text-xs font-bold text-white">{item.title}</h4>
                <p className="text-xs text-slate-400 mt-0.5 leading-relaxed">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
