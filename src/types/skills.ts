export interface InstalledSkill {
  id: string;
  name: string;
  category: 'Design & UI/UX' | 'Performance & Architecture' | 'Testing & Quality' | 'AI Agent Protocols' | 'IDE & Prompts' | 'Security & Hardening' | 'SEO & Growth';
  repository: string;
  repoOwner: string;
  repoName: string;
  version: string;
  description: string;
  filePath: string;
  tags: string[];
  rulesCount: number;
  badgeColor: 'emerald' | 'cyan' | 'violet' | 'amber' | 'blue' | 'rose' | 'teal';
  markdownContent: string;
  keyDirectives: {
    title: string;
    summary: string;
    codeSnippet?: string;
  }[];
}

export interface SecurityVulnerability {
  id: string;
  name: string;
  owaspCategory: string;
  severity: 'Critical' | 'High' | 'Medium' | 'Low';
  cwe: string;
  description: string;
  vulnerablePattern: RegExp;
  remediationAdvice: string;
  safeExample: string;
}

export interface AuditResult {
  ruleId: string;
  title: string;
  severity: 'Critical' | 'High' | 'Medium' | 'Low';
  line?: number;
  matchedText?: string;
  message: string;
  remediation: string;
}

export interface SeoConfig {
  title: string;
  description: string;
  url: string;
  imageUrl: string;
  siteName: string;
  author: string;
  twitterHandle: string;
  keywords: string;
  schemaType: 'SoftwareApplication' | 'Article' | 'WebSite' | 'Organization' | 'FAQPage';
}
