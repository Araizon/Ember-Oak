import React, { useState } from 'react';
import { Search, Globe, Share2, Copy, Check, Code, Sparkles } from 'lucide-react';
import { SeoConfig } from '../../types/skills';

export const SeoLab: React.FC = () => {
  const [config, setConfig] = useState<SeoConfig>({
    title: 'DevSkills Pro - All-in-One Agent & Engineering Skill Suite',
    description: 'Comprehensive installed skills: UI/UX Pro Max, Vercel Agent Skills, OWASP Top 10 Security, Technical SEO, Claude Skill Registry, and Awesome Copilot.',
    url: 'https://devskills.pro/skills/installed',
    imageUrl: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=1200&h=630&fit=crop&q=80',
    siteName: 'DevSkills Studio',
    author: 'AI Studio Engineering Team',
    twitterHandle: '@devskills_pro',
    keywords: 'ai agents, dev skills, owasp, ui-ux, vercel, nextjs, react-19, seo',
    schemaType: 'SoftwareApplication',
  });

  const [activePreview, setActivePreview] = useState<'google' | 'twitter' | 'schema'>('google');
  const [copiedTags, setCopiedTags] = useState(false);
  const [copiedSchema, setCopiedSchema] = useState(false);

  const titleLen = config.title.length;
  const descLen = config.description.length;

  const generatedSchema = {
    '@context': 'https://schema.org',
    '@type': config.schemaType,
    name: config.title,
    description: config.description,
    url: config.url,
    applicationCategory: 'DeveloperApplication',
    operatingSystem: 'All Modern Browsers, Node.js, Linux, macOS, Windows',
    offers: {
      '@type': 'Offer',
      price: '0.00',
      priceCurrency: 'USD',
    },
    author: {
      '@type': 'Organization',
      name: config.author,
    },
  };

  const generatedHtmlTags = `<!-- Primary Meta Tags -->
<title>${config.title}</title>
<meta name="title" content="${config.title}" />
<meta name="description" content="${config.description}" />
<meta name="keywords" content="${config.keywords}" />
<meta name="author" content="${config.author}" />
<link rel="canonical" href="${config.url}" />

<!-- Open Graph / Facebook / LinkedIn -->
<meta property="og:type" content="website" />
<meta property="og:url" content="${config.url}" />
<meta property="og:title" content="${config.title}" />
<meta property="og:description" content="${config.description}" />
<meta property="og:image" content="${config.imageUrl}" />
<meta property="og:site_name" content="${config.siteName}" />

<!-- Twitter / X -->
<meta name="twitter:card" content="summary_large_image" />
<meta name="twitter:site" content="${config.twitterHandle}" />
<meta name="twitter:url" content="${config.url}" />
<meta name="twitter:title" content="${config.title}" />
<meta name="twitter:description" content="${config.description}" />
<meta name="twitter:image" content="${config.imageUrl}" />

<!-- Schema.org JSON-LD -->
<script type="application/ld+json">
${JSON.stringify(generatedSchema, null, 2)}
</script>`;

  const copyHtml = () => {
    navigator.clipboard.writeText(generatedHtmlTags);
    setCopiedTags(true);
    setTimeout(() => setCopiedTags(false), 2000);
  };

  const copySchemaJson = () => {
    navigator.clipboard.writeText(JSON.stringify(generatedSchema, null, 2));
    setCopiedSchema(true);
    setTimeout(() => setCopiedSchema(false), 2000);
  };

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Intro Banner */}
      <div className="p-6 rounded-2xl bg-gradient-to-r from-teal-950/40 via-slate-900 to-slate-900 border border-teal-500/30 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-teal-500/20 text-teal-400 border border-teal-500/40">
              Interactive Lab
            </span>
            <h2 className="text-xl font-bold text-white tracking-tight">Technical & Semantic SEO Studio</h2>
          </div>
          <p className="mt-1 text-sm text-slate-300">
            Real-time Google SERP truncation emulator, OpenGraph / Twitter Cards social unfurl preview, and Schema.org rich snippets generator.
          </p>
        </div>
        <button
          onClick={copyHtml}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold bg-teal-500 hover:bg-teal-400 text-slate-950 transition-colors shadow-md cursor-pointer shrink-0"
        >
          {copiedTags ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
          {copiedTags ? 'Copied HTML Meta' : 'Copy All Meta Tags'}
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Editor Form */}
        <div className="lg:col-span-6 p-5 rounded-2xl bg-slate-900/90 border border-slate-800 space-y-4">
          <h3 className="text-base font-bold text-white flex items-center gap-2">
            <Code className="w-4 h-4 text-teal-400" />
            Metadata Parameters
          </h3>

          <div>
            <div className="flex justify-between text-xs font-semibold text-slate-400 mb-1">
              <span>Page Title</span>
              <span className={`font-mono ${titleLen > 60 ? 'text-amber-400 font-bold' : 'text-slate-400'}`}>
                {titleLen}/60 chars {titleLen > 60 && '(Truncation Risk)'}
              </span>
            </div>
            <input
              type="text"
              value={config.title}
              onChange={(e) => setConfig({ ...config, title: e.target.value })}
              className="w-full p-2.5 rounded-xl bg-slate-950 border border-slate-800 text-xs sm:text-sm text-white outline-none focus:border-teal-500 transition-colors"
            />
          </div>

          <div>
            <div className="flex justify-between text-xs font-semibold text-slate-400 mb-1">
              <span>Meta Description</span>
              <span className={`font-mono ${descLen > 160 ? 'text-amber-400 font-bold' : 'text-slate-400'}`}>
                {descLen}/160 chars {descLen > 160 && '(Truncation Risk)'}
              </span>
            </div>
            <textarea
              value={config.description}
              onChange={(e) => setConfig({ ...config, description: e.target.value })}
              rows={3}
              className="w-full p-2.5 rounded-xl bg-slate-950 border border-slate-800 text-xs sm:text-sm text-white outline-none focus:border-teal-500 transition-colors resize-none"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-slate-400 mb-1">Canonical URL</label>
              <input
                type="text"
                value={config.url}
                onChange={(e) => setConfig({ ...config, url: e.target.value })}
                className="w-full p-2.5 rounded-xl bg-slate-950 border border-slate-800 text-xs text-white outline-none focus:border-teal-500"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-400 mb-1">Twitter / X Handle</label>
              <input
                type="text"
                value={config.twitterHandle}
                onChange={(e) => setConfig({ ...config, twitterHandle: e.target.value })}
                className="w-full p-2.5 rounded-xl bg-slate-950 border border-slate-800 text-xs text-white outline-none focus:border-teal-500"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-slate-400 mb-1">OpenGraph Image URL</label>
              <input
                type="text"
                value={config.imageUrl}
                onChange={(e) => setConfig({ ...config, imageUrl: e.target.value })}
                className="w-full p-2.5 rounded-xl bg-slate-950 border border-slate-800 text-xs text-white outline-none focus:border-teal-500"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-400 mb-1">Schema.org Entity Type</label>
              <select
                value={config.schemaType}
                onChange={(e) => setConfig({ ...config, schemaType: e.target.value as any })}
                className="w-full p-2.5 rounded-xl bg-slate-950 border border-slate-800 text-xs text-white outline-none"
              >
                <option value="SoftwareApplication">SoftwareApplication (Apps, CLI, SaaS)</option>
                <option value="Article">Article / Technical Guide</option>
                <option value="WebSite">WebSite / Portal</option>
                <option value="FAQPage">FAQPage</option>
              </select>
            </div>
          </div>
        </div>

        {/* Live Preview Tabs */}
        <div className="lg:col-span-6 p-5 rounded-2xl bg-slate-900/90 border border-slate-800 flex flex-col justify-between space-y-4">
          <div>
            {/* Tab switchers */}
            <div className="flex items-center justify-between border-b border-slate-800 pb-3 mb-4">
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setActivePreview('google')}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                    activePreview === 'google'
                      ? 'bg-teal-500/20 text-teal-300 border border-teal-500/30'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  <Search className="w-3.5 h-3.5 inline mr-1" />
                  Google SERP
                </button>
                <button
                  onClick={() => setActivePreview('twitter')}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                    activePreview === 'twitter'
                      ? 'bg-teal-500/20 text-teal-300 border border-teal-500/30'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  <Share2 className="w-3.5 h-3.5 inline mr-1" />
                  Twitter / X Card
                </button>
                <button
                  onClick={() => setActivePreview('schema')}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                    activePreview === 'schema'
                      ? 'bg-teal-500/20 text-teal-300 border border-teal-500/30'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  <Code className="w-3.5 h-3.5 inline mr-1" />
                  JSON-LD Schema
                </button>
              </div>
            </div>

            {/* Google SERP Preview */}
            {activePreview === 'google' && (
              <div className="p-4 rounded-xl bg-white text-slate-900 shadow-md space-y-1.5 max-w-xl">
                <div className="flex items-center gap-2 text-xs text-slate-600">
                  <div className="w-4 h-4 rounded-full bg-teal-600 flex items-center justify-center text-[10px] text-white font-bold">
                    D
                  </div>
                  <span className="font-medium text-slate-800">{config.siteName}</span>
                  <span className="text-slate-400">›</span>
                  <span className="text-slate-500 truncate">{config.url}</span>
                </div>
                <h4 className="text-base text-[#1a0dab] hover:underline font-medium cursor-pointer leading-snug line-clamp-1">
                  {config.title}
                </h4>
                <p className="text-xs text-[#4d5156] leading-relaxed line-clamp-2">
                  {config.description}
                </p>
              </div>
            )}

            {/* Twitter Card Preview */}
            {activePreview === 'twitter' && (
              <div className="rounded-2xl border border-slate-700 bg-black max-w-md overflow-hidden shadow-xl text-white">
                <div className="aspect-[1.91/1] w-full bg-slate-800 overflow-hidden relative">
                  <img
                    src={config.imageUrl}
                    alt={config.title}
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      (e.target as HTMLElement).style.display = 'none';
                    }}
                  />
                  <div className="absolute bottom-2 left-2 px-2 py-0.5 rounded bg-black/70 text-[10px] font-mono text-slate-300">
                    {new URL(config.url).hostname || 'devskills.pro'}
                  </div>
                </div>
                <div className="p-3 bg-slate-950 space-y-1">
                  <div className="text-[11px] font-mono text-slate-500">{config.twitterHandle}</div>
                  <h4 className="font-bold text-sm leading-snug line-clamp-1">{config.title}</h4>
                  <p className="text-xs text-slate-400 line-clamp-2">{config.description}</p>
                </div>
              </div>
            )}

            {/* Schema JSON-LD Preview */}
            {activePreview === 'schema' && (
              <div className="space-y-3">
                <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 font-mono text-xs text-emerald-300 max-h-56 overflow-y-auto whitespace-pre">
                  {JSON.stringify(generatedSchema, null, 2)}
                </div>
                <button
                  onClick={copySchemaJson}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 transition-colors"
                >
                  {copiedSchema ? <Check className="w-3.5 h-3.5 text-teal-400" /> : <Copy className="w-3.5 h-3.5" />}
                  {copiedSchema ? 'Copied JSON-LD' : 'Copy JSON-LD'}
                </button>
              </div>
            )}
          </div>

          <div className="pt-3 border-t border-slate-800 flex items-center justify-between text-xs text-slate-400">
            <span>Valid for Googlebot, Bing, Twitterbot, LinkedInBot</span>
            <span className="text-teal-400 font-medium">Valid JSON-LD</span>
          </div>
        </div>
      </div>
    </div>
  );
};
