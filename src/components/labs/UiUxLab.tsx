import React, { useState } from 'react';
import { Sparkles, Check, X, Sliders, Palette, Type, Copy, CheckCircle2 } from 'lucide-react';

function getLuminance(r: number, g: number, b: number) {
  const a = [r, g, b].map((v) => {
    v /= 255;
    return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4);
  });
  return a[0] * 0.2126 + a[1] * 0.7152 + a[2] * 0.0722;
}

function hexToRgb(hex: string) {
  const cleanHex = hex.replace('#', '');
  if (cleanHex.length === 3) {
    return {
      r: parseInt(cleanHex[0] + cleanHex[0], 16),
      g: parseInt(cleanHex[1] + cleanHex[1], 16),
      b: parseInt(cleanHex[2] + cleanHex[2], 16),
    };
  }
  if (cleanHex.length === 6) {
    return {
      r: parseInt(cleanHex.substring(0, 2), 16),
      g: parseInt(cleanHex.substring(2, 4), 16),
      b: parseInt(cleanHex.substring(4, 6), 16),
    };
  }
  return null;
}

function calculateContrast(hex1: string, hex2: string): number {
  const rgb1 = hexToRgb(hex1);
  const rgb2 = hexToRgb(hex2);
  if (!rgb1 || !rgb2) return 1;
  const l1 = getLuminance(rgb1.r, rgb1.g, rgb1.b);
  const l2 = getLuminance(rgb2.r, rgb2.g, rgb2.b);
  const lightest = Math.max(l1, l2);
  const darkest = Math.min(l1, l2);
  return (lightest + 0.05) / (darkest + 0.05);
}

export const UiUxLab: React.FC = () => {
  // Contrast state
  const [bgColor, setBgColor] = useState('#090d16');
  const [fgColor, setFgColor] = useState('#10b981');
  const [copiedToken, setCopiedToken] = useState(false);

  // Typography scale state
  const [baseSize, setBaseSize] = useState(16);
  const [scaleRatio, setScaleRatio] = useState(1.25); // Major Third

  const contrast = calculateContrast(bgColor, fgColor);
  const passAANormal = contrast >= 4.5;
  const passAALarge = contrast >= 3.0;
  const passAAANormal = contrast >= 7.0;

  const fontSteps = [
    { name: 'xs (Micro)', step: -2 },
    { name: 'sm (Secondary)', step: -1 },
    { name: 'base (Body)', step: 0 },
    { name: 'lg (Lead)', step: 1 },
    { name: 'xl (H4)', step: 2 },
    { name: '2xl (H3)', step: 3 },
    { name: '3xl (H2)', step: 4 },
    { name: '4xl (H1)', step: 5 },
  ];

  const presets = [
    { name: 'Slate Night & Emerald', bg: '#090d16', fg: '#10b981' },
    { name: 'Obsidian & Cyan', bg: '#0b0f19', fg: '#06b6d4' },
    { name: 'Deep Violet & Gold', bg: '#0f0a1c', fg: '#f59e0b' },
    { name: 'Clean White & Midnight', bg: '#ffffff', fg: '#0f172a' },
  ];

  const copyTokens = () => {
    const cssVars = `:root {
  --canvas-bg: ${bgColor};
  --accent-primary: ${fgColor};
  --radius-button: 0.5rem; /* 8px - Zero-Pill discipline */
  --radius-card: 0.875rem; /* 14px */
  --font-base: ${baseSize}px;
  --ratio: ${scaleRatio};
}`;
    navigator.clipboard.writeText(cssVars);
    setCopiedToken(true);
    setTimeout(() => setCopiedToken(false), 2000);
  };

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Intro Banner */}
      <div className="p-6 rounded-2xl bg-gradient-to-r from-emerald-950/40 via-slate-900 to-slate-900 border border-emerald-500/30 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-emerald-500/20 text-emerald-400 border border-emerald-500/40">
              Interactive Lab
            </span>
            <h2 className="text-xl font-bold text-white tracking-tight">UI/UX Pro Max Studio</h2>
          </div>
          <p className="mt-1 text-sm text-slate-300">
            Enforces zero-pill discipline, WCAG accessibility validation, typography rhythm, and anti-AI slop styling.
          </p>
        </div>
        <button
          onClick={copyTokens}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold bg-emerald-500 hover:bg-emerald-400 text-slate-950 transition-colors shadow-md cursor-pointer shrink-0"
        >
          {copiedToken ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
          {copiedToken ? 'Copied Tokens!' : 'Copy Design Tokens'}
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* WCAG Contrast Checker */}
        <div className="p-5 rounded-2xl bg-slate-900/90 border border-slate-800 space-y-5">
          <div className="flex items-center justify-between">
            <h3 className="text-base font-bold text-white flex items-center gap-2">
              <Palette className="w-4 h-4 text-emerald-400" />
              WCAG 2.1 Contrast & APCA Calculator
            </h3>
            <span className="text-xs font-mono px-2 py-0.5 rounded bg-slate-800 text-slate-400">
              Rule #4 Compliance
            </span>
          </div>

          {/* Color pickers */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-400 mb-1.5">
                Background Surface
              </label>
              <div className="flex items-center gap-2 p-2 rounded-xl bg-slate-950 border border-slate-800">
                <input
                  type="color"
                  value={bgColor}
                  onChange={(e) => setBgColor(e.target.value)}
                  className="w-8 h-8 rounded cursor-pointer border-0 bg-transparent"
                />
                <input
                  type="text"
                  value={bgColor}
                  onChange={(e) => setBgColor(e.target.value)}
                  className="w-full text-xs font-mono bg-transparent text-white outline-none"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-400 mb-1.5">
                Foreground / Text
              </label>
              <div className="flex items-center gap-2 p-2 rounded-xl bg-slate-950 border border-slate-800">
                <input
                  type="color"
                  value={fgColor}
                  onChange={(e) => setFgColor(e.target.value)}
                  className="w-8 h-8 rounded cursor-pointer border-0 bg-transparent"
                />
                <input
                  type="text"
                  value={fgColor}
                  onChange={(e) => setFgColor(e.target.value)}
                  className="w-full text-xs font-mono bg-transparent text-white outline-none"
                />
              </div>
            </div>
          </div>

          {/* Quick presets */}
          <div>
            <div className="text-xs font-semibold text-slate-500 mb-1.5 uppercase tracking-wider">
              Sample Palettes
            </div>
            <div className="flex flex-wrap gap-2">
              {presets.map((p) => (
                <button
                  key={p.name}
                  onClick={() => {
                    setBgColor(p.bg);
                    setFgColor(p.fg);
                  }}
                  className="px-2.5 py-1 rounded-lg text-xs bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700/80 transition-colors"
                >
                  {p.name}
                </button>
              ))}
            </div>
          </div>

          {/* Live Contrast Card Preview */}
          <div
            className="p-5 rounded-xl border transition-all duration-300"
            style={{ backgroundColor: bgColor, color: fgColor, borderColor: fgColor + '40' }}
          >
            <div className="text-lg font-bold tracking-tight">Interactive Preview Text</div>
            <p className="text-xs mt-1 leading-relaxed opacity-90">
              The quick brown fox jumps over the lazy dog. Microcopy, body paragraphs, and UI actions must be legible without straining human eyes.
            </p>
            <div className="mt-3 flex items-center gap-2">
              <button
                className="px-3 py-1.5 rounded-lg text-xs font-semibold shadow-sm"
                style={{ backgroundColor: fgColor, color: bgColor }}
              >
                Zero-Pill Action (8px)
              </button>
            </div>
          </div>

          {/* Contrast Scorecard */}
          <div className="grid grid-cols-3 gap-3">
            <div className="p-3 rounded-xl bg-slate-950 border border-slate-800/80 text-center">
              <div className="text-xs text-slate-400">Contrast Ratio</div>
              <div className="text-xl font-bold font-mono text-emerald-400 mt-0.5">
                {contrast.toFixed(2)}:1
              </div>
            </div>

            <div className="p-3 rounded-xl bg-slate-950 border border-slate-800/80 text-center">
              <div className="text-xs text-slate-400">AA Normal (4.5:1)</div>
              <div className="flex items-center justify-center gap-1 font-bold text-xs mt-1">
                {passAANormal ? (
                  <span className="text-emerald-400 flex items-center gap-1">
                    <Check className="w-4 h-4" /> PASS
                  </span>
                ) : (
                  <span className="text-rose-400 flex items-center gap-1">
                    <X className="w-4 h-4" /> FAIL
                  </span>
                )}
              </div>
            </div>

            <div className="p-3 rounded-xl bg-slate-950 border border-slate-800/80 text-center">
              <div className="text-xs text-slate-400">AAA Enhanced (7:1)</div>
              <div className="flex items-center justify-center gap-1 font-bold text-xs mt-1">
                {passAAANormal ? (
                  <span className="text-emerald-400 flex items-center gap-1">
                    <Check className="w-4 h-4" /> PASS
                  </span>
                ) : (
                  <span className="text-rose-400 flex items-center gap-1">
                    <X className="w-4 h-4" /> FAIL
                  </span>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Typography Scale Engine */}
        <div className="p-5 rounded-2xl bg-slate-900/90 border border-slate-800 space-y-5">
          <div className="flex items-center justify-between">
            <h3 className="text-base font-bold text-white flex items-center gap-2">
              <Type className="w-4 h-4 text-emerald-400" />
              Dynamic Typography Scale
            </h3>
            <span className="text-xs font-mono px-2 py-0.5 rounded bg-slate-800 text-slate-400">
              Rule #3 Compliance
            </span>
          </div>

          {/* Scale controls */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <div className="flex justify-between text-xs font-semibold text-slate-400 mb-1">
                <span>Base Font Size</span>
                <span className="text-emerald-400 font-mono">{baseSize}px</span>
              </div>
              <input
                type="range"
                min="14"
                max="20"
                step="1"
                value={baseSize}
                onChange={(e) => setBaseSize(Number(e.target.value))}
                className="w-full accent-emerald-500 cursor-pointer"
              />
            </div>

            <div>
              <div className="flex justify-between text-xs font-semibold text-slate-400 mb-1">
                <span>Scale Ratio</span>
                <span className="text-emerald-400 font-mono">{scaleRatio}</span>
              </div>
              <select
                value={scaleRatio}
                onChange={(e) => setScaleRatio(Number(e.target.value))}
                className="w-full p-1.5 rounded-lg bg-slate-950 border border-slate-800 text-xs text-white"
              >
                <option value={1.2}>1.200 - Minor Third</option>
                <option value={1.25}>1.250 - Major Third (Standard)</option>
                <option value={1.333}>1.333 - Perfect Fourth</option>
                <option value={1.414}>1.414 - Augmented Fourth</option>
                <option value={1.5}>1.500 - Perfect Fifth</option>
              </select>
            </div>
          </div>

          {/* Scale Visualizer */}
          <div className="space-y-2 max-h-72 overflow-y-auto pr-2">
            {fontSteps.map((step) => {
              const computedSize = Math.round(baseSize * Math.pow(scaleRatio, step.step));
              const rem = (computedSize / 16).toFixed(3);
              return (
                <div
                  key={step.name}
                  className="p-2.5 rounded-xl bg-slate-950/70 border border-slate-800/80 flex items-center justify-between"
                >
                  <div className="flex items-center gap-3">
                    <span className="text-xs font-mono text-slate-400 w-24">{step.name}</span>
                    <span
                      className="font-bold text-white truncate max-w-[200px]"
                      style={{ fontSize: `${computedSize}px`, lineHeight: 1.2 }}
                    >
                      Headline Scale
                    </span>
                  </div>
                  <div className="text-right">
                    <span className="text-xs font-mono text-emerald-400">{computedSize}px</span>
                    <span className="text-[11px] font-mono text-slate-500 block">{rem}rem</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* AI Slop vs Pro Max Comparison */}
      <div className="p-6 rounded-2xl bg-slate-900/90 border border-slate-800 space-y-4">
        <h3 className="text-base font-bold text-white flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-amber-400" />
          The Anti-AI Slop Discipline in Practice
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* AI Slop Anti-Pattern */}
          <div className="p-5 rounded-2xl bg-gradient-to-br from-purple-900/40 via-indigo-900/20 to-pink-900/30 border border-purple-500/40 shadow-2xl shadow-purple-500/20 backdrop-blur-2xl relative overflow-hidden">
            <span className="px-2 py-0.5 rounded-full text-[11px] font-bold bg-rose-500/20 text-rose-400 border border-rose-500/30">
              AI Slop Anti-Pattern
            </span>
            <h4 className="mt-2 text-base font-bold text-purple-200">Generic Floating Glass</h4>
            <p className="mt-1 text-xs text-purple-300/80">
              Excessive backdrop blur, loud rainbow gradients, no content hierarchy, low-contrast text, full pill buttons everywhere.
            </p>
            <div className="mt-4 flex gap-2">
              <button className="px-5 py-2 rounded-full text-xs font-bold bg-gradient-to-r from-purple-500 to-pink-500 text-white shadow-lg shadow-pink-500/40">
                Pill Button
              </button>
            </div>
          </div>

          {/* Pro Max Architectural Pattern */}
          <div className="p-5 rounded-2xl bg-slate-950 border border-slate-800/90 shadow-lg relative overflow-hidden">
            <span className="px-2 py-0.5 rounded-md text-[11px] font-bold bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
              Pro Max Engineered
            </span>
            <h4 className="mt-2 text-base font-bold text-white">Crisp Hairline Elevation</h4>
            <p className="mt-1 text-xs text-slate-400">
              Subtle 1px border contrast, disciplined 60-30-10 color balance, tactile 8px corner radii, high-contrast legible typography.
            </p>
            <div className="mt-4 flex gap-2">
              <button className="px-4 py-2 rounded-lg text-xs font-semibold bg-emerald-500 hover:bg-emerald-400 text-slate-950 transition-all shadow-md shadow-emerald-500/10 active:scale-95">
                Engineered CTA (8px)
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
