import React, { useState } from 'react';
import { ShieldAlert, ShieldCheck, AlertTriangle, Bug, Check, Copy, RefreshCw, Terminal, Lock } from 'lucide-react';
import { VULNERABILITY_CATALOG } from '../../data/skillsData';
import { AuditResult } from '../../types/skills';

const SAMPLE_CODE_SNIPPETS = [
  {
    name: 'Vulnerable SQL Concatenation (A03)',
    code: `// Express API endpoint with raw user input in SQL
app.get('/api/users', async (req, res) => {
  const email = req.query.email;
  // VULNERABLE: Direct string interpolation into query
  const query = "SELECT * FROM accounts WHERE email = '" + req.query.email + "'";
  const results = await db.raw(query);
  res.json(results);
});`,
  },
  {
    name: 'Unsanitized React XSS (A03)',
    code: `// Profile page displaying user bio
export function UserBio({ bioHtml }: { bioHtml: string }) {
  // VULNERABLE: Injected HTML without DOMPurify
  return (
    <div className="bio-container">
      <div dangerouslySetInnerHTML={{ __html: bioHtml }} />
    </div>
  );
}`,
  },
  {
    name: 'Hardcoded Secret Key (A02)',
    code: `// Payment integration gateway setup
import Stripe from 'stripe';

// VULNERABLE: Hardcoded production credential in codebase
const apiKey = "sk_live_51M0abc1234567890abcdefghijklmnopqrstuvwxyz";
const stripe = new Stripe(apiKey);`,
  },
  {
    name: 'Unrestricted SSRF Request (A10)',
    code: `// Proxy avatar image fetching endpoint
app.post('/api/fetch-avatar', async (req, res) => {
  const targetUrl = req.body.url;
  // VULNERABLE: SSRF allows reaching internal AWS metadata (169.254.169.254)
  const response = await fetch(targetUrl);
  const buffer = await response.arrayBuffer();
  res.send(Buffer.from(buffer));
});`,
  },
  {
    name: 'Hardened Secure Implementation',
    code: `// Secure API Endpoint
import DOMPurify from 'dompurify';

app.get('/api/users', async (req, res) => {
  const userId = req.user.id;
  // SECURE: Parameterized query + session ID isolation
  const results = await db.query(
    "SELECT id, username FROM accounts WHERE id = $1 AND org_id = $2",
    [req.query.id, req.user.orgId]
  );
  res.json(results);
});`,
  },
];

export const OwaspLab: React.FC = () => {
  const [inputCode, setInputCode] = useState(SAMPLE_CODE_SNIPPETS[0].code);
  const [results, setResults] = useState<AuditResult[]>([]);
  const [hasScanned, setHasScanned] = useState(false);
  const [copiedHeaders, setCopiedHeaders] = useState(false);

  // Headers configuration state
  const [headersConfig, setHeadersConfig] = useState({
    csp: true,
    hsts: true,
    nosniff: true,
    frameOptions: true,
    referrerPolicy: true,
    permissionsPolicy: true,
  });

  const runAudit = (codeToScan: string = inputCode) => {
    const lines = codeToScan.split('\n');
    const detected: AuditResult[] = [];

    VULNERABILITY_CATALOG.forEach((vuln) => {
      lines.forEach((lineText, idx) => {
        if (vuln.vulnerablePattern.test(lineText) || vuln.vulnerablePattern.test(codeToScan)) {
          // Check if not already added
          if (!detected.some((d) => d.ruleId === vuln.id)) {
            detected.push({
              ruleId: vuln.id,
              title: `${vuln.name} (${vuln.cwe})`,
              severity: vuln.severity,
              line: idx + 1,
              matchedText: lineText.trim(),
              message: vuln.description,
              remediation: vuln.remediationAdvice,
            });
          }
        }
      });
    });

    setResults(detected);
    setHasScanned(true);
  };

  const handleApplyPreset = (snippet: { name: string; code: string }) => {
    setInputCode(snippet.code);
    runAudit(snippet.code);
  };

  const copyHeadersConfig = () => {
    const config = `// Express Helmet / Security Headers Configuration
app.use((req, res, next) => {
  ${headersConfig.csp ? `res.setHeader("Content-Security-Policy", "default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline'; img-src 'self' data: https:;");` : ''}
  ${headersConfig.hsts ? `res.setHeader("Strict-Transport-Security", "max-age=31536000; includeSubDomains; preload");` : ''}
  ${headersConfig.nosniff ? `res.setHeader("X-Content-Type-Options", "nosniff");` : ''}
  ${headersConfig.frameOptions ? `res.setHeader("X-Frame-Options", "DENY");` : ''}
  ${headersConfig.referrerPolicy ? `res.setHeader("Referrer-Policy", "strict-origin-when-cross-origin");` : ''}
  ${headersConfig.permissionsPolicy ? `res.setHeader("Permissions-Policy", "camera=(), microphone=(), geolocation=()");` : ''}
  next();
});`;
    navigator.clipboard.writeText(config);
    setCopiedHeaders(true);
    setTimeout(() => setCopiedHeaders(false), 2000);
  };

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Intro Banner */}
      <div className="p-6 rounded-2xl bg-gradient-to-r from-rose-950/40 via-slate-900 to-slate-900 border border-rose-500/30 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-rose-500/20 text-rose-400 border border-rose-500/40">
              Interactive Lab
            </span>
            <h2 className="text-xl font-bold text-white tracking-tight">OWASP Top 10 Security Auditor</h2>
          </div>
          <p className="mt-1 text-sm text-slate-300">
            Automated AST-style vulnerability detection for SQLi, XSS, SSRF, hardcoded credentials, and HTTP security header hardening.
          </p>
        </div>
        <button
          onClick={() => runAudit()}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold bg-rose-500 hover:bg-rose-400 text-slate-950 transition-colors shadow-md cursor-pointer shrink-0"
        >
          <ShieldAlert className="w-4 h-4" />
          Scan Code Now
        </button>
      </div>

      {/* Code Scanner Section */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-7 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <label className="text-xs font-bold uppercase tracking-wider text-slate-400 flex items-center gap-2">
              <Terminal className="w-4 h-4 text-rose-400" />
              Source Code to Audit
            </label>
            <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
              <span className="text-[11px] text-slate-500 mr-1">Presets:</span>
              {SAMPLE_CODE_SNIPPETS.slice(0, 3).map((snippet) => (
                <button
                  key={snippet.name}
                  onClick={() => handleApplyPreset(snippet)}
                  className="text-[11px] px-2 py-0.5 rounded bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700 transition-colors"
                >
                  {snippet.name.split(' ')[0]}
                </button>
              ))}
            </div>
          </div>

          <div className="relative rounded-2xl bg-slate-950 border border-slate-800 overflow-hidden shadow-inner">
            <textarea
              value={inputCode}
              onChange={(e) => setInputCode(e.target.value)}
              rows={12}
              className="w-full p-4 font-mono text-xs sm:text-sm bg-transparent text-emerald-300 outline-none resize-none leading-relaxed"
              placeholder="// Paste JavaScript, TypeScript, React, or SQL code here to scan against OWASP Top 10 guardrails..."
            />
            <div className="px-4 py-2 bg-slate-900/80 border-t border-slate-800 flex items-center justify-between text-xs text-slate-400">
              <span>Lines: {inputCode.split('\n').length}</span>
              <button
                onClick={() => runAudit()}
                className="px-3 py-1 rounded-md text-xs font-semibold bg-rose-500/20 text-rose-300 border border-rose-500/30 hover:bg-rose-500/30 transition-colors cursor-pointer"
              >
                Re-scan AST
              </button>
            </div>
          </div>
        </div>

        {/* Scan Results Panel */}
        <div className="lg:col-span-5 flex flex-col justify-between p-5 rounded-2xl bg-slate-900/90 border border-slate-800 space-y-4">
          <div>
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-base font-bold text-white flex items-center gap-2">
                <Bug className="w-4 h-4 text-rose-400" />
                Vulnerability Diagnostic
              </h3>
              {hasScanned && (
                <span
                  className={`px-2 py-0.5 rounded-full text-xs font-semibold ${
                    results.length === 0
                      ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'
                      : 'bg-rose-500/20 text-rose-400 border border-rose-500/30'
                  }`}
                >
                  {results.length === 0 ? 'Zero Vulnerabilities' : `${results.length} Flaw(s) Found`}
                </span>
              )}
            </div>

            {!hasScanned ? (
              <div className="p-8 text-center text-slate-500 text-xs sm:text-sm border border-dashed border-slate-800 rounded-xl">
                Click &quot;Scan Code Now&quot; to inspect this snippet against the OWASP Top 10 rule engine.
              </div>
            ) : results.length === 0 ? (
              <div className="p-6 rounded-xl bg-emerald-950/20 border border-emerald-500/30 text-center space-y-2">
                <ShieldCheck className="w-10 h-10 text-emerald-400 mx-auto" />
                <h4 className="text-sm font-bold text-emerald-300">Clean Code Signature</h4>
                <p className="text-xs text-slate-400">
                  No critical OWASP injection, broken auth, or credential exposure patterns detected.
                </p>
              </div>
            ) : (
              <div className="space-y-3 max-h-[280px] overflow-y-auto pr-1">
                {results.map((res, i) => (
                  <div
                    key={i}
                    className="p-3.5 rounded-xl bg-rose-950/20 border border-rose-500/40 space-y-1.5"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-xs text-rose-300">{res.title}</span>
                      <span className="px-1.5 py-0.5 rounded text-[10px] font-bold bg-rose-500/20 text-rose-400 border border-rose-500/30">
                        {res.severity}
                      </span>
                    </div>
                    <p className="text-xs text-slate-300 leading-normal">{res.message}</p>
                    <div className="pt-1.5 border-t border-rose-500/20">
                      <span className="text-[11px] font-semibold text-emerald-400">
                        Remediation:{' '}
                      </span>
                      <span className="text-[11px] text-slate-400">{res.remediation}</span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="pt-3 border-t border-slate-800">
            <button
              onClick={() => handleApplyPreset(SAMPLE_CODE_SNIPPETS[4])}
              className="w-full py-2 rounded-lg text-xs font-semibold bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 transition-colors text-center cursor-pointer"
            >
              Load Hardened Reference Pattern
            </button>
          </div>
        </div>
      </div>

      {/* Security Headers Generator */}
      <div className="p-6 rounded-2xl bg-slate-900/90 border border-slate-800 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h3 className="text-base font-bold text-white flex items-center gap-2">
              <Lock className="w-4 h-4 text-emerald-400" />
              OWASP A05: Defensive HTTP Security Headers
            </h3>
            <p className="text-xs text-slate-400 mt-0.5">
              Generate production-ready headers for Express, Nginx, or Next.js to prevent clickjacking, MIME-sniffing, and XSS.
            </p>
          </div>
          <button
            onClick={copyHeadersConfig}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-slate-800 hover:bg-slate-700 text-white border border-slate-700 transition-colors cursor-pointer shrink-0"
          >
            {copiedHeaders ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
            {copiedHeaders ? 'Copied Middleware' : 'Copy Middleware'}
          </button>
        </div>

        {/* Checkbox grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
          {[
            { key: 'csp', label: 'Content-Security-Policy (CSP)', desc: 'Blocks unauthorized script injections' },
            { key: 'hsts', label: 'Strict-Transport-Security (HSTS)', desc: 'Forces encrypted HTTPS connections' },
            { key: 'nosniff', label: 'X-Content-Type-Options', desc: 'Prevents MIME-type confusion attacks' },
            { key: 'frameOptions', label: 'X-Frame-Options: DENY', desc: 'Prevents iframe clickjacking' },
            { key: 'referrerPolicy', label: 'Referrer-Policy: strict-origin', desc: 'Protects outbound referrers' },
            { key: 'permissionsPolicy', label: 'Permissions-Policy', desc: 'Disables camera & microphone APIs' },
          ].map((item) => (
            <label
              key={item.key}
              className="flex items-start gap-2.5 p-3 rounded-xl bg-slate-950 border border-slate-800 cursor-pointer hover:border-slate-700 transition-colors"
            >
              <input
                type="checkbox"
                checked={headersConfig[item.key as keyof typeof headersConfig]}
                onChange={(e) =>
                  setHeadersConfig((prev) => ({ ...prev, [item.key]: e.target.checked }))
                }
                className="mt-0.5 accent-emerald-500 rounded cursor-pointer"
              />
              <div>
                <div className="text-xs font-semibold text-slate-200">{item.label}</div>
                <div className="text-[11px] text-slate-500">{item.desc}</div>
              </div>
            </label>
          ))}
        </div>
      </div>
    </div>
  );
};
