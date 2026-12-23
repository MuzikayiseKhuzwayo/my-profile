import type { Metadata } from 'next';
import { Geist, Geist_Mono } from 'next/font/google';
import AppShell from '@/components/AppShell';
import './globals.css';

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
});

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
});

export const metadata: Metadata = {
  metadataBase: new URL('https://muzikhuzwayo.xyz'),
  alternates: { canonical: './' },
  title: 'Muzi Khuzwayo — Builder, Systems & AI',
  description:
    'Personal site of Muzi Khuzwayo in Cape Town. AI systems, market tools, active ventures, YouTube videos, and essays.',
  keywords: [
    'Muzi Khuzwayo',
    'Dubstrata',
    'TechFusion Alchemy',
    'Quantix',
    'AI Automation',
    'Cape Town',
  ],
  authors: [{ name: 'Muzi Khuzwayo', url: 'https://x.com/3mk4y_' }],
  openGraph: {
    title: 'Muzi Khuzwayo — Builder, Systems & AI',
    description:
      'What I am building, coding, filming, and writing out of Cape Town.',
    url: 'https://muzikhuzwayo.xyz',
    type: 'website',
    locale: 'en_ZA',
    images: [
      {
        url: 'https://muzikhuzwayo.xyz/ceo_profile_2.jpg',
        alt: 'Muzikayise Wiston Khuzwayo (Muzi Khuzwayo)',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Muzi Khuzwayo — Builder, Systems & AI',
    description:
      'What I am building, coding, filming, and writing out of Cape Town.',
    creator: '@3mk4y_',
    images: ['https://muzikhuzwayo.xyz/ceo_profile_2.jpg'],
  },
};

const entityGraphJsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebSite',
      '@id': 'https://muzikhuzwayo.xyz/#website',
      url: 'https://muzikhuzwayo.xyz',
      name: 'Muzi Khuzwayo — Builder, Systems & AI',
      inLanguage: 'en-ZA',
      publisher: { '@id': 'https://muzikhuzwayo.xyz/#person' },
    },
    {
      '@type': 'Person',
      '@id': 'https://muzikhuzwayo.xyz/#person',
      name: 'Muzikayise Wiston Khuzwayo',
      alternateName: ['Muzi Khuzwayo', '3mk4y'],
      description:
        'Founder & CEO of Techfusion Automata (Pty) Ltd, Dubstrata, TechFusion Alchemy, Quantix, and Hyperstition. Builds deterministic AI automation, multi-agent systems, and causal market infrastructure in Cape Town.',
      disambiguatingDescription:
        'South African AI systems engineer, quantitative developer, and founder of Techfusion Automata (Pty) Ltd, Dubstrata, TechFusion Alchemy, Quantix, and Hyperstition in Cape Town (distinct from South African advertising executive and author Muzi Kuzwayo).',
      url: 'https://muzikhuzwayo.xyz',
      image: 'https://muzikhuzwayo.xyz/ceo_profile_2.jpg',
      email: 'mailto:muzikhuzwayo@techfusion-ventures.xyz',
      telephone: '+27-81-813-1933',
      homeLocation: {
        '@type': 'Place',
        name: 'Cape Town, South Africa',
        address: {
          '@type': 'PostalAddress',
          addressLocality: 'Cape Town',
          addressRegion: 'Western Cape',
          addressCountry: 'ZA',
        },
      },
      workLocation: {
        '@type': 'Place',
        name: 'Cape Town, South Africa',
        address: {
          '@type': 'PostalAddress',
          addressLocality: 'Cape Town',
          addressRegion: 'Western Cape',
          addressCountry: 'ZA',
        },
      },
      alumniOf: {
        '@type': 'CollegeOrUniversity',
        name: 'University of Cape Town',
        url: 'https://www.uct.ac.za',
      },
      jobTitle: 'Fractional Principal AI Systems Architect & Founder',
      worksFor: { '@id': 'https://techfusion-ventures.xyz/#organization' },
      founder: [
        { '@id': 'https://techfusion-ventures.xyz/#organization' },
        { '@id': 'https://dubstrata.com/#organization' },
        { '@id': 'https://quantix-ai.app/#organization' },
        { '@id': 'https://hyperstition.site/#organization' },
      ],
      knowsAbout: [
        'Agentic AI Orchestration',
        'Deterministic MCP Gateways',
        'POPIA Section 71 HITL',
        'Playwright Persona UAT',
        'Bi-Temporal Causal Alt-Data',
        'AI Agents',
        'Workflow Automation',
        'B2B Workflow Automation',
        'Deterministic Dead-Letter Queues',
        'Causal Machine Learning',
        'Prediction Market Infrastructure',
        'Point-in-Time Alternative Data',
        'Quantitative Systems Engineering',
        'n8n',
        'FastAPI',
        'Next.js',
        'Playwright',
        'MetaTrader 5',
        'PostgreSQL',
      ],
      sameAs: [
        'https://www.linkedin.com/in/muzikayise-khuzwayo-121b43171/',
        'https://www.linkedin.com/company/techfusion-automata/',
        'https://www.crunchbase.com/organization/techfusion-automata',
        'https://github.com/MuzikayiseKhuzwayo',
        'https://www.youtube.com/@MuziKhuzwayoSystems',
        'https://www.youtube.com/@MuziKhuzwayoBusiness',
        'https://www.youtube.com/@MuziKhuzwayoUnscripted',
        'https://x.com/3mk4y_',
        'https://www.instagram.com/3mk4y_/',
        'https://3mk4y.substack.com',
        'https://techfusion-automata.xyz',
        'https://techfusion-ventures.xyz',
        'https://techfusion-alchemy.xyz',
        'https://dubstrata.com',
        'https://paper.dubstrata.com',
        'https://quantix-ai.app',
        'https://hyperstition.site',
        'https://papers.ssrn.com/sol3/papers.cfm?abstract_id=7377639',
        'https://papers.ssrn.com/sol3/papers.cfm?abstract_id=7539038',
      ],
    },
    {
      '@type': 'Organization',
      '@id': 'https://techfusion-ventures.xyz/#organization',
      name: 'Techfusion Automata (Pty) Ltd',
      url: 'https://techfusion-automata.xyz',
      sameAs: [
        'https://techfusion-automata.xyz',
        'https://techfusion-ventures.xyz',
        'https://www.linkedin.com/company/techfusion-automata/',
        'https://www.crunchbase.com/organization/techfusion-automata',
      ],
      identifier: {
        '@type': 'PropertyValue',
        propertyID: 'CIPC Registration Number',
        value: '2026/399837/07',
      },
      subOrganization: {
        '@type': 'Organization',
        '@id': 'https://techfusion-alchemy.xyz/#organization',
        name: 'TechFusion Alchemy',
        url: 'https://techfusion-alchemy.xyz',
      },
    },
    {
      '@type': 'Organization',
      '@id': 'https://dubstrata.com/#organization',
      name: 'Dubstrata',
      url: 'https://dubstrata.com',
      sameAs: ['https://paper.dubstrata.com'],
    },
    {
      '@type': 'WebApplication',
      '@id': 'https://paper.dubstrata.com/#app',
      name: 'Dubstrata Paper Desk',
      url: 'https://paper.dubstrata.com',
      applicationCategory: 'FinanceApplication',
      isPartOf: { '@id': 'https://dubstrata.com/#organization' },
    },
    {
      '@type': 'Organization',
      '@id': 'https://quantix-ai.app/#organization',
      name: 'Quantix',
      url: 'https://quantix-ai.app',
    },
    {
      '@type': 'WebApplication',
      '@id': 'https://hyperstition.site/#organization',
      name: 'Hyperstition',
      url: 'https://hyperstition.site',
      applicationCategory: 'FinanceApplication',
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `(() => { try { const s = localStorage.getItem("color-scheme"); if (s === "light" || s === "dark") document.documentElement.setAttribute("data-color-scheme", s); if (localStorage.getItem("sidebar-collapsed") === "true") document.documentElement.setAttribute("data-sidebar", "collapsed"); } catch {} })();`,
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(entityGraphJsonLd) }}
        />
      </head>
      <body>
        <AppShell>{children}</AppShell>
      </body>
    </html>
  );
}
