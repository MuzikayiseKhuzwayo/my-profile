import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowUpRight, Mail } from 'lucide-react';
import { venturesList, profileInfo } from '@/data/profileData';

export const metadata: Metadata = {
  title: 'Ventures | Muzi Khuzwayo',
  description:
    'Dubstrata, TechFusion Alchemy, and Quantix — the three businesses and products built by Muzi Khuzwayo under Techfusion Automata (Pty) Ltd.',
};

const VENTURE_CREDENTIALS = [
  { label: 'Legal Entity', value: 'Techfusion Automata (Pty) Ltd (CIPC: 2026/399837/07)' },
  { label: 'B-BBEE Status', value: 'Level 1 Contributor (100% Black Youth-Owned EME, 135% recognition)' },
  { label: 'Microsoft', value: 'Verified Partner (Partner ID: 7188030)' },
  { label: 'OpenAI', value: 'Partner Network — Approved Member' },
  { label: 'Google Cloud & AWS', value: 'Google Cloud Partner Advantage Member · AWS Registered Partner' },
];

const VENTURE_FAQS = [
  {
    q: 'How do Techfusion Automata, TechFusion Alchemy, Dubstrata, and Quantix differ?',
    a: 'Techfusion Automata (Pty) Ltd (techfusion-ventures.xyz) is the registered South African parent consultancy for sovereign AI and enterprise tenders; TechFusion Alchemy (techfusion-alchemy.xyz) delivers custom B2B workflow automation; Dubstrata (dubstrata.com) provides causal alt-data and prediction-market intelligence; and Quantix (quantix-ai.app) is a plain-English portfolio risk co-pilot.',
  },
  {
    q: 'Which entity handles commercial contracts and Level 1 B-BBEE procurement?',
    a: 'All commercial AI automation, enterprise data, and public-sector advisory mandates are contracted through Techfusion Automata (Pty) Ltd (CIPC 2026/399837/07, Level 1 B-BBEE 100% Black Youth-Owned EME).',
  },
];

const venturesJsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'CollectionPage',
      '@id': 'https://muzikhuzwayo.xyz/ventures#collection',
      url: 'https://muzikhuzwayo.xyz/ventures',
      name: 'Ventures | Muzikayise Wiston Khuzwayo',
      author: { '@id': 'https://muzikhuzwayo.xyz/#person' },
      mainEntity: {
        '@type': 'ItemList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, item: { '@id': 'https://dubstrata.com/#organization' } },
          { '@type': 'ListItem', position: 2, item: { '@id': 'https://techfusion-alchemy.xyz/#organization' } },
          { '@type': 'ListItem', position: 3, item: { '@id': 'https://quantix-ai.app/#organization' } },
        ],
      },
    },
    {
      '@type': 'FAQPage',
      '@id': 'https://muzikhuzwayo.xyz/ventures#faq',
      mainEntity: VENTURE_FAQS.map((item) => ({
        '@type': 'Question',
        name: item.q,
        acceptedAnswer: { '@type': 'Answer', text: item.a },
      })),
    },
  ],
};

export default function VenturesPage() {
  return (
    <div className="pageStack">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(venturesJsonLd) }}
      />
      <header className="heroHeader">
        <h1 className="pageTitle">Ventures</h1>
        <p className="pageLead">
          The three businesses I spend my days building — spanning market data infrastructure,
          hands-on business automation, and plain-English investing tools
        </p>
      </header>

      <div className="ventureDetailList">
        {venturesList.map((venture) => (
          <article key={venture.id} className="ventureDetailCard" data-slot="venture-card">
            <div className="ventureDetailHeader">
              <div>
                <h2 className="ventureDetailTitle">{venture.title}</h2>
                <p className="ventureDetailTagline">{venture.tagline}</p>
              </div>

              <a
                href={venture.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Visit ${venture.title} at ${venture.displayUrl}`}
                className="secondaryActionBtn compact"
              >
                <span>{venture.displayUrl}</span>
                <ArrowUpRight size={15} strokeWidth={1.5} aria-hidden="true" />
              </a>
            </div>

            <p className="ventureDetailBody">{venture.summary}</p>

            <ul className="cleanBulletList">
              {venture.highlights.map((item) => (
                <li key={item} className="cleanBulletRow">
                  <span className="bulletDot" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            {venture.modules && venture.modules.length > 0 && (
              <div className="ventureModulesBox">
                <span className="smallMutedLabel">Related open-source code &amp; demos</span>
                <div className="ventureModulesGrid">
                  {venture.modules.map((mod) => {
                    const isExternal = mod.href.startsWith('http');
                    return (
                      <a
                        key={mod.routeKey}
                        href={mod.href}
                        {...(isExternal ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                        className="moduleRowLink"
                      >
                        <span className={`layerDot ${mod.category}`} aria-hidden="true" />
                        <span className="moduleRowName">{mod.name}</span>
                        <kbd className="routeKeycap">{mod.routeKey}</kbd>
                      </a>
                    );
                  })}
                </div>
              </div>
            )}
          </article>
        ))}
      </div>

      <section className="pageSection" aria-labelledby="credentials-heading">
        <h2 id="credentials-heading" className="sectionTitle">
          Corporate Registration &amp; Accredited Partnerships
        </h2>
        <dl className="quickFactsCard">
          {VENTURE_CREDENTIALS.map((cred) => (
            <div key={cred.label} className="factRow">
              <dt className="factTerm">{cred.label}</dt>
              <dd className="factVal">{cred.value}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="storyProse" aria-labelledby="ventures-faq-heading">
        <h2 id="ventures-faq-heading" className="storyHeading">
          Venture Quick Answers
        </h2>
        {VENTURE_FAQS.map((item) => (
          <div key={item.q}>
            <h3>{item.q}</h3>
            <p>{item.a}</p>
          </div>
        ))}
      </section>

      <section className="calloutCard" data-slot="contact-callout">
        <div>
          <h2 className="calloutTitle">Want to work together or automate a bottleneck?</h2>
          <p className="calloutBody">
            Reach out directly if you&apos;re exploring causal market feeds with Dubstrata or want
            custom AI workflows built through TechFusion Alchemy.
          </p>
        </div>
        <div className="heroActions">
          <Link href="/advisory" className="secondaryActionBtn">
            <span>Fractional AI Advisory</span>
            <ArrowUpRight size={15} strokeWidth={1.5} aria-hidden="true" />
          </Link>
          <a href={`mailto:${profileInfo.email}`} className="primaryActionBtn">
            <Mail size={16} strokeWidth={1.5} aria-hidden="true" />
            <span>Send me an email</span>
          </a>
        </div>
      </section>
    </div>
  );
}
