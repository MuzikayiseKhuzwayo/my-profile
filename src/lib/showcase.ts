import fs from 'fs';
import path from 'path';

export interface ShowcaseConfig {
  file: string;
  slug: string;
  name: string;
  description: string;
  applicationCategory: string;
  codeRepository: string;
}

const BASE_URL = 'https://muzikhuzwayo.xyz';

function escapeAttr(value: string): string {
  return value.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
}

export function serveShowcase(config: ShowcaseConfig): Response {
  const filePath = path.join(process.cwd(), 'showcases', config.file);
  let html = fs.readFileSync(filePath, 'utf-8');

  const canonicalUrl = `${BASE_URL}/${config.slug}`;
  const headInjections: string[] = [];

  if (!/<link[^>]+rel=["']canonical["']/i.test(html)) {
    headInjections.push(`<link rel="canonical" href="${canonicalUrl}">`);
  }

  if (!/<meta[^>]+name=["']description["']/i.test(html)) {
    headInjections.push(`<meta name="description" content="${escapeAttr(config.description)}">`);
  }

  if (!/application\/ld\+json/i.test(html)) {
    const jsonLd = {
      '@context': 'https://schema.org',
      '@type': 'SoftwareApplication',
      name: config.name,
      description: config.description,
      applicationCategory: config.applicationCategory,
      operatingSystem: 'Web',
      url: canonicalUrl,
      codeRepository: config.codeRepository,
      author: {
        '@type': 'Person',
        '@id': `${BASE_URL}/#person`,
        name: 'Muzikayise Wiston Khuzwayo',
        url: BASE_URL,
      },
    };
    headInjections.push(
      `<script type="application/ld+json">${JSON.stringify(jsonLd)}</script>`,
    );
  }

  if (!/<meta[^>]+property=["']og:image["']/i.test(html)) {
    headInjections.push(
      `<meta property="og:url" content="${canonicalUrl}">`,
      `<meta property="og:image" content="${BASE_URL}/ceo_profile_2.jpg">`,
      `<meta name="twitter:card" content="summary_large_image">`,
    );
  }

  if (headInjections.length > 0 && /<\/head>/i.test(html)) {
    html = html.replace(/<\/head>/i, `  ${headInjections.join('\n  ')}\n</head>`);
  }

  const navBarHtml = `<nav aria-label="Muzi Khuzwayo portfolio breadcrumb" style="position:relative;z-index:9999;border-top:1px solid rgba(148,163,184,0.22);background:rgba(10,12,16,0.94);color:#e2e8f0;font:13px/1.5 system-ui,-apple-system,sans-serif;padding:12px 20px;display:flex;flex-wrap:wrap;gap:14px;align-items:center;justify-content:space-between;"><span>Built by <a href="${BASE_URL}/about" style="color:#93c5fd;text-decoration:underline;">Muzikayise (Muzi) Khuzwayo</a> · Cape Town</span><span style="display:flex;gap:14px;flex-wrap:wrap;"><a href="${BASE_URL}/projects" style="color:#cbd5e1;text-decoration:underline;">All 11 Projects</a><a href="${BASE_URL}/research" style="color:#cbd5e1;text-decoration:underline;">Research</a><a href="${BASE_URL}/ventures" style="color:#cbd5e1;text-decoration:underline;">Ventures</a><a href="${escapeAttr(config.codeRepository)}" target="_blank" rel="noopener noreferrer" style="color:#cbd5e1;text-decoration:underline;">GitHub Repo</a></span></nav>`;

  if (!html.includes(`${BASE_URL}/projects`) && /<\/body>/i.test(html)) {
    html = html.replace(/<\/body>/i, `${navBarHtml}\n</body>`);
  }

  return new Response(html, {
    headers: {
      'Content-Type': 'text/html; charset=utf-8',
    },
  });
}
