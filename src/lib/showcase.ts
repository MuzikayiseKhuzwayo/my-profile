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

  if (headInjections.length > 0 && /<\/head>/i.test(html)) {
    html = html.replace(/<\/head>/i, `  ${headInjections.join('\n  ')}\n</head>`);
  }

  return new Response(html, {
    headers: {
      'Content-Type': 'text/html; charset=utf-8',
    },
  });
}
