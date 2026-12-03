import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowUpRight, FileText, Layers } from 'lucide-react';
import { getSubstackPosts } from '@/lib/feeds';
import { profileInfo } from '@/data/profileData';

export const revalidate = 900;

export const metadata: Metadata = {
  title: 'Research & Engineering Notes | Muzi Khuzwayo',
  description:
    'SSRN working papers on causal market infrastructure, named engineering methodologies, and Hyper-Intentionalism essays by Muzikayise (Muzi) Khuzwayo.',
  alternates: { canonical: '/research' },
};

const WORKING_PAPERS = [
  {
    id: 'ssrn-7377639',
    title:
      'Dubstrata: A Cryptographically Verified Causal Knowledge Graph and Decentralised Prediction Market Microstructure Architecture',
    status: 'Working Paper / Preprint (not peer-reviewed)',
    repository: 'SSRN Abstract 7377639',
    url: 'https://papers.ssrn.com/sol3/papers.cfm?abstract_id=7377639',
    summary:
      'Specifies a point-in-time causal knowledge graph architecture linking time-stamped news events to prediction-market microstructure without lookahead leakage.',
    relatedRoute: '/strata',
    relatedLabel: 'Strata Risk Desk',
  },
  {
    id: 'ssrn-7539038',
    title: 'Dubstrata Causal-FM Working Paper',
    status: 'Working Paper / Preprint (not peer-reviewed)',
    repository: 'SSRN Abstract 7539038',
    url: 'https://papers.ssrn.com/sol3/papers.cfm?abstract_id=7539038',
    summary:
      'Documents multi-horizon causal factor modelling and out-of-sample evaluation protocols for short-horizon digital asset and prediction-market feeds.',
    relatedRoute: '/dubstrata-btc-harness',
    relatedLabel: '5-Minute BTC Harness',
  },
];

const CORE_DEFINITIONS = [
  {
    term: 'Point-in-Time Causal Alt-Data',
    definition:
      'Point-in-time causal alt-data is structured event telemetry where every news item, entity link, and market signal is stamped with its exact ingestion timestamp so quantitative backtests and AI agents never leak future outcomes into historical decisions.',
    href: 'https://dubstrata.com',
    cta: 'Explore Dubstrata',
  },
  {
    term: 'Persona-Driven Browser UAT',
    definition:
      'Persona-driven browser UAT (implemented in Simulacra UAT) replaces brittle CSS-selector test scripts with autonomous Playwright agents carrying distinct user personas to uncover UX friction and broken workflows before release.',
    href: '/simulacra-uat',
    cta: 'Try Simulacra UAT',
  },
  {
    term: 'Zero-Lookahead Prediction-Market Harness',
    definition:
      'A zero-lookahead prediction-market harness (implemented in the 5-Minute BTC Harness) replays historical orderbook ticks and settlements sequentially across Polymarket CLOB and Kalshi feeds so strategy evaluations match live execution conditions.',
    href: '/dubstrata-btc-harness',
    cta: 'Open 5-Minute BTC Harness',
  },
];

const RESEARCH_FAQS = [
  {
    q: 'Are Muzi Khuzwayo’s SSRN papers peer-reviewed journal articles?',
    a: 'No. Both SSRN 7377639 and SSRN 7539038 are publicly posted working papers / preprints documenting Dubstrata’s causal knowledge graph and Causal-FM architecture for open technical review.',
  },
  {
    q: 'Where are Muzi Khuzwayo’s essays and technical walkthroughs published?',
    a: 'Essays on systems thinking and AI leverage are published in Hyper-Intentionalism on Substack (3mk4y.substack.com) and synced on-domain alongside three YouTube channels (@MuziKhuzwayoSystems, @MuziKhuzwayoBusiness, @MuziKhuzwayoUnscripted).',
  },
];

const researchJsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'CollectionPage',
      '@id': 'https://muzikhuzwayo.xyz/research#collection',
      url: 'https://muzikhuzwayo.xyz/research',
      name: 'Research & Engineering Notes | Muzikayise Wiston Khuzwayo',
      author: { '@id': 'https://muzikhuzwayo.xyz/#person' },
      hasPart: WORKING_PAPERS.map((paper) => ({
        '@type': 'ScholarlyArticle',
        name: paper.title,
        url: paper.url,
        sameAs: paper.url,
        creativeWorkStatus: 'Preprint',
        author: { '@id': 'https://muzikhuzwayo.xyz/#person' },
        isBasedOn: paper.url,
      })),
    },
    {
      '@type': 'FAQPage',
      '@id': 'https://muzikhuzwayo.xyz/research#faq',
      mainEntity: RESEARCH_FAQS.map((item) => ({
        '@type': 'Question',
        name: item.q,
        acceptedAnswer: { '@type': 'Answer', text: item.a },
      })),
    },
  ],
};

export default async function ResearchPage() {
  const substackPosts = await getSubstackPosts(6);

  return (
    <div className="pageStack">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(researchJsonLd) }}
      />
      <header className="heroHeader">
        <h1 className="pageTitle">Research &amp; Engineering Notes</h1>
        <p className="pageLead">
          Working papers on causal market infrastructure, explicit engineering definitions, and
          selected essays from Cape Town.
        </p>
      </header>

      <section className="pageSection" aria-labelledby="papers-heading">
        <div className="sectionHeaderBar">
          <div>
            <h2 id="papers-heading" className="sectionTitle">
              SSRN Working Papers (Preprints)
            </h2>
            <p className="sectionSub">
              Technical architecture preprints — openly available for inspection, not peer-reviewed.
            </p>
          </div>
        </div>
        <div className="ventureDetailList">
          {WORKING_PAPERS.map((paper) => (
            <article key={paper.id} className="ventureDetailCard">
              <div className="ventureDetailHeader">
                <div>
                  <h3 className="ventureDetailTitle">{paper.title}</h3>
                  <p className="ventureDetailTagline">
                    {paper.repository} · {paper.status}
                  </p>
                </div>
                <a
                  href={paper.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="secondaryActionBtn compact"
                >
                  <FileText size={15} strokeWidth={1.5} aria-hidden="true" />
                  <span>Read on SSRN</span>
                  <ArrowUpRight size={15} strokeWidth={1.5} aria-hidden="true" />
                </a>
              </div>
              <p className="ventureDetailBody">{paper.summary}</p>
              <Link href={paper.relatedRoute} className="textLinkBtn">
                <Layers size={15} strokeWidth={1.5} aria-hidden="true" />
                <span>Related interactive demo: {paper.relatedLabel}</span>
              </Link>
            </article>
          ))}
        </div>
      </section>

      <section className="pageSection" aria-labelledby="definitions-heading">
        <h2 id="definitions-heading" className="sectionTitle">
          Core Engineering Concepts &amp; Methodologies
        </h2>
        <div className="ventureStripGrid">
          {CORE_DEFINITIONS.map((item) => (
            <article key={item.term} className="compactVentureCard">
              <h3 className="compactVentureTitle">{item.term}</h3>
              <p className="compactVentureBody">{item.definition}</p>
              {item.href.startsWith('http') ? (
                <a
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="textLinkBtn"
                >
                  <span>{item.cta}</span>
                  <ArrowUpRight size={15} strokeWidth={1.5} aria-hidden="true" />
                </a>
              ) : (
                <Link href={item.href} className="textLinkBtn">
                  <span>{item.cta}</span>
                </Link>
              )}
            </article>
          ))}
        </div>
      </section>

      <section className="pageSection" aria-labelledby="essays-heading">
        <div className="sectionHeaderBar">
          <div>
            <h2 id="essays-heading" className="sectionTitle">
              {profileInfo.newsletter.title} Essays
            </h2>
            <p className="sectionSub">{profileInfo.newsletter.description}</p>
          </div>
          <a
            href={profileInfo.newsletter.url}
            target="_blank"
            rel="noopener noreferrer"
            className="textLinkBtn"
          >
            <span>Substack archive</span>
            <ArrowUpRight size={15} strokeWidth={1.5} aria-hidden="true" />
          </a>
        </div>
        <div className="postList">
          {substackPosts.map((post) => (
            <article key={post.id} className="postRowCard">
              <div className="postRowMain">
                <h3 className="postRowTitle">
                  <a
                    href={post.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="cardStretchLink"
                  >
                    {post.title}
                  </a>
                </h3>
                {post.subtitle && <p className="postRowSub">{post.subtitle}</p>}
              </div>
              <div className="postRowMeta">
                <span className="videoDateText tabularNum">{post.publishedLabel}</span>
                <ArrowUpRight size={15} strokeWidth={1.5} className="cardCornerIcon" aria-hidden="true" />
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="storyProse" aria-labelledby="research-faq-heading">
        <h2 id="research-faq-heading" className="storyHeading">
          Research Quick Answers
        </h2>
        {RESEARCH_FAQS.map((item) => (
          <div key={item.q}>
            <h3>{item.q}</h3>
            <p>{item.a}</p>
          </div>
        ))}
      </section>
    </div>
  );
}
