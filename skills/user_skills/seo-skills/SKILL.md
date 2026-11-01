---
name: seo-skills
description: Technical & Semantic SEO engineering, Schema.org JSON-LD generation, OpenGraph/Twitter social cards, Core Web Vitals, canonical architecture, and indexing rules.
repository: https://github.com/anonymousAAK/seo-skills
version: 2.1.0
tags: [seo, json-ld, opengraph, twitter-cards, metadata, structured-data, sitemaps]
---

# Technical & Semantic SEO Skills

Comprehensive rules for modern web search visibility, social graph unfurling, and structured search data.

## Core Rules & Engineering Checklist

### 1. Essential Meta Architecture
Ensure every page renders unique, high-value meta tags:
```html
<title>Primary Keyword - Compelling Brand Pitch | Brand</title>
<meta name="description" content="Engaging 150-160 character meta description containing target keywords and clear call to action." />
<link rel="canonical" href="https://example.com/canonical-page-path" />
<meta name="robots" content="index, follow, max-image-preview:large" />
```

### 2. OpenGraph & Twitter Social Cards
Ensure rich social sharing previews across Twitter/X, LinkedIn, Facebook, Slack, Discord, and iMessage:
```html
<meta property="og:title" content="Catchy Social Headline" />
<meta property="og:description" content="Punchy 1-2 sentence social description." />
<meta property="og:type" content="website" />
<meta property="og:url" content="https://example.com/page" />
<meta property="og:image" content="https://example.com/og-image-1200x630.png" />
<meta property="og:image:width" content="1200" />
<meta property="og:image:height" content="630" />
<meta name="twitter:card" content="summary_large_image" />
<meta name="twitter:site" content="@handle" />
<meta name="twitter:title" content="Catchy Social Headline" />
<meta name="twitter:description" content="Punchy 1-2 sentence social description." />
<meta name="twitter:image" content="https://example.com/og-image-1200x630.png" />
```

### 3. Schema.org JSON-LD Structured Data
Inject structured JSON-LD into `<head>` to qualify for Google Rich Snippets (Product, Article, SoftwareApplication, FAQ, BreadcrumbList):
```json
{
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  "name": "DevSkills Pro",
  "operatingSystem": "All",
  "applicationCategory": "DeveloperApplication",
  "offers": {
    "@type": "Offer",
    "price": "0",
    "priceCurrency": "USD"
  },
  "aggregateRating": {
    "@type": "AggregateRating",
    "ratingValue": "4.9",
    "ratingCount": "128"
  }
}
```

### 4. Technical Crawlability & Indexing Rules
- **Robots.txt**: Provide explicit crawling directives and link to `sitemap.xml`.
- **Semantic HTML**: Exactly one `<h1>` per page; logical sequential nesting of `<h2>` and `<h3>`.
- **Image Optimization**: All images must feature descriptive `alt` tags and lazy-loading for offscreen assets.
- **URL Structure**: Clean lowercase hyphen-separated slugs (e.g., `/skills/technical-seo`).
