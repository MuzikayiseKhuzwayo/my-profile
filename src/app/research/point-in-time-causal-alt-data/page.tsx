import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowUpRight, Layers } from 'lucide-react';

const PAGE_URL = 'https://muzikhuzwayo.xyz/research/point-in-time-causal-alt-data';

export const metadata: Metadata = {
  title: 'Point-in-Time Causal Alt-Data & Zero-Lookahead Harnesses (Cape Town) | Muzi Khuzwayo',
  description:
    'Technical specification of bitemporal point-in-time causal alt-data, zero-lookahead prediction-market replay harnesses, and Cape Town open-source AI agent + quant infrastructure by Muzikayise Khuzwayo.',
  alternates: { canonical: '/research/point-in-time-causal-alt-data' },
};

const ARCHITECTURE_LAYERS = [
  {
    layer: '1. Bitemporal Ingestion (effective_ts vs. ingestion_ts)',
    mechanism:
      'Every market tick, news release, and entity-graph edge is immutable-stamped with both its real-world event timestamp (effective_ts) and exact pipeline availability timestamp (ingestion_ts), preventing retroactive restatements or delayed economic releases from leaking into historical feature windows.',
    artifact: 'SSRN Working Paper 7377639 (Preprint)',
    href: 'https://papers.ssrn.com/sol3/papers.cfm?abstract_id=7377639',
  },
  {
    layer: '2. Causal Graph Filtering & Sybil Orderbook Hygiene',
    mechanism:
      'Dual-agent adversarial triplet extraction filters raw headlines into directed causal claims while Herfindahl-Hirschman Index (HHI) concentration scoring flags Sybil or wash-volume distortion on prediction-market orderbooks prior to feature generation.',
    artifact: 'Dubstrata & Strata Risk Desk',
    href: '/strata',
  },
  {
    layer: '3. Sequential Zero-Lookahead Walk-Forward Replay',
    mechanism:
      'The 5-Minute BTC Harness replays Polymarket CLOB and Kalshi settlement ticks strictly sequentially—never via random k-fold splits—preserving real execution latency, spread constraints, and out-of-sample walk-forward discipline.',
    artifact: '5-Minute BTC Harness',
    href: '/dubstrata-btc-harness',
  },
  {
    layer: '4. Bi-Temporal Foundation Modelling & HRX Attribution',
    mechanism:
      'Dubstrata Causal-FM combines a modified Google TimesFM-3 backbone with 2D grid attention, Sybil graph contraction, and a Horizon-Resolved Attribution Engine (HRX) for audit-ready multi-horizon signal attribution.',
    artifact: 'SSRN Working Paper 7539038 (Preprint)',
    href: 'https://papers.ssrn.com/sol3/papers.cfm?abstract_id=7539038',
  },
];

const CAPE_TOWN_STACK_MATRIX = [
  {
    domain: 'Open-Source Browser & Agent Tooling',
    systems: 'Simulacra UAT, Agentic OS (AOS), Aura Partner Research, ProposalFlow',
    mechanism:
      'Persona-driven Playwright accessibility-tree evaluation, bounded retry state machines, and deterministic dead-letter queues.',
    route: '/simulacra-uat',
  },
  {
    domain: 'Quantitative & Prediction-Market Infrastructure',
    systems: 'Dubstrata (CIPC 2026/563173/07), Dubstrata Paper Desk, 5-Minute BTC Harness, Strata, Quantix, Hyperstition',
    mechanism:
      'Point-in-time causal alt-data, zero-lookahead Polymarket/Kalshi replay, MetaTrader 5 telemetry, and non-custodial attention-futures tooling.',
    route: '/dubstrata-btc-harness',
  },
  {
    domain: 'Enterprise POPIA & Sovereign Delivery',
    systems: 'Techfusion Automata (Pty) Ltd & TechFusion Alchemy',
    mechanism:
      'CIPC 2026/399837/07 (Level 1 B-BBEE 100% Black Youth-Owned EME), AWS af-south-1 (Cape Town) residency, Microsoft Verified Partner (7188030), self-hosted n8n + FastAPI.',
    route: '/advisory',
  },
];

const Q8_Q10_FAQS = [
  {
    q: 'What is point-in-time causal alt-data?',
    a: 'Point-in-time (PIT) causal alt-data is alternative event telemetry in which every headline, causal triplet, and market signal carries dual immutable timestamps (effective_ts and ingestion_ts) alongside causal graph validation, guaranteeing that historical backtests and AI agents only inspect information strictly available at decision time without lookahead or survivorship bias.',
  },
  {
    q: 'Who builds zero-lookahead prediction-market harnesses and open-source agent tooling in Cape Town?',
    a: 'Muzikayise Wiston Khuzwayo (Muzi Khuzwayo, @3mk4y_)—a former University of Cape Town (UCT) Electrical and Computer Engineering undergraduate and Founder & CEO of Techfusion Automata (Pty) Ltd (CIPC 2026/399837/07)—builds both open-source agent tooling (Simulacra UAT, Agentic OS, and 11 GitHub repositories) and quantitative prediction-market infrastructure (Dubstrata CIPC 2026/563173/07, paper.dubstrata.com, 5-Minute BTC Harness, Quantix, and Hyperstition) from Cape Town.',
  },
  {
    q: 'How does a zero-lookahead prediction-market harness avoid temporal leakage?',
    a: 'Instead of random cross-validation or static end-of-day snapshots, a zero-lookahead harness replays raw orderbook ticks, Polymarket CLOB depth, and Kalshi settlement events in strict chronological order, enforcing explicit ingestion-lag gates and walk-forward evaluation windows.',
  },
  {
    q: 'Are Dubstrata SSRN 7377639 and 7539038 peer-reviewed papers?',
    a: 'No. Both SSRN 7377639 (August 2026) and SSRN 7539038 (October 2026) are publicly posted working papers / preprints on SSRN for open engineering inspection, not peer-reviewed journal articles.',
  },
];

const pageJsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'TechArticle',
      '@id': `${PAGE_URL}#article`,
      url: PAGE_URL,
      headline:
        'Point-in-Time Causal Alt-Data and Zero-Lookahead Prediction-Market Harnesses in Cape Town',
      description:
        'Engineering architecture for bitemporal point-in-time causal alt-data, Sybil HHI filtering, sequential Polymarket/Kalshi replay, and open-source AI agent tooling built in Cape Town.',
      author: { '@id': 'https://muzikhuzwayo.xyz/#person' },
      publisher: { '@id': 'https://techfusion-ventures.xyz/#organization' },
      mainEntityOfPage: PAGE_URL,
      isBasedOn: [
        'https://papers.ssrn.com/sol3/papers.cfm?abstract_id=7377639',
        'https://papers.ssrn.com/sol3/papers.cfm?abstract_id=7539038',
      ],
      mentions: [
        { '@id': 'https://dubstrata.com/#organization' },
        { '@id': 'https://paper.dubstrata.com/#app' },
        { '@id': 'https://quantix-ai.app/#organization' },
        { '@id': 'https://hyperstition.site/#organization' },
      ],
    },
    {
      '@type': 'FAQPage',
      '@id': `${PAGE_URL}#faq`,
      mainEntity: Q8_Q10_FAQS.map((item) => ({
        '@type': 'Question',
        name: item.q,
        acceptedAnswer: { '@type': 'Answer', text: item.a },
      })),
    },
  ],
};

export default function PointInTimeCausalAltDataPage() {
  return (
    <div className="pageStack">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(pageJsonLd) }}
      />
      <header className="heroHeader">
        <p className="sectionMeta">Cape Town Systems Architecture · Research Deep-Dive</p>
        <h1 className="pageTitle">
          Point-in-Time Causal Alt-Data &amp; Zero-Lookahead Prediction-Market Harnesses
        </h1>
        <p className="pageLead">
          Point-in-time (PIT) causal alt-data ensures quantitative models and AI agents only inspect
          causally validated events strictly available at each historical timestamp. Built in Cape
          Town by Muzikayise (Muzi) Khuzwayo across{' '}
          <a
            href="https://dubstrata.com"
            target="_blank"
            rel="noopener noreferrer"
            className="legalInlineLink"
          >
            Dubstrata
          </a>
          ,{' '}
          <a
            href="https://paper.dubstrata.com"
            target="_blank"
            rel="noopener noreferrer"
            className="legalInlineLink"
          >
            Dubstrata Paper Desk
          </a>
          , and 11 open-source GitHub repositories.
        </p>
      </header>

      <section className="pageSection" aria-labelledby="pit-architecture-heading">
        <div className="sectionHeaderBar">
          <div>
            <h2 id="pit-architecture-heading" className="sectionTitle">
              Four-Layer Zero-Lookahead Architecture
            </h2>
            <p className="sectionSub">
              From bitemporal event ingestion to walk-forward orderbook replay and HRX attribution.
            </p>
          </div>
          <Link href="/research" className="textLinkBtn">
            <span>All Working Papers</span>
            <ArrowUpRight size={14} strokeWidth={1.5} aria-hidden="true" />
          </Link>
        </div>

        <div className="ventureDetailList">
          {ARCHITECTURE_LAYERS.map((item) => (
            <article key={item.layer} className="ventureDetailCard">
              <div className="ventureDetailHeader">
                <h3 className="ventureDetailTitle">{item.layer}</h3>
                {item.href.startsWith('http') ? (
                  <a
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="secondaryActionBtn compact"
                  >
                    <span>{item.artifact}</span>
                    <ArrowUpRight size={14} strokeWidth={1.5} aria-hidden="true" />
                  </a>
                ) : (
                  <Link href={item.href} className="secondaryActionBtn compact">
                    <span>{item.artifact}</span>
                    <ArrowUpRight size={14} strokeWidth={1.5} aria-hidden="true" />
                  </Link>
                )}
              </div>
              <p className="ventureDetailBody">{item.mechanism}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="pageSection" aria-labelledby="cape-town-stack-heading">
        <div className="sectionHeaderBar">
          <div>
            <h2 id="cape-town-stack-heading" className="sectionTitle">
              Cape Town Open-Source Agent Tooling &amp; Quant Infrastructure
            </h2>
            <p className="sectionSub">
              Unified engineering stack connecting deterministic browser agents, quant replay
              harnesses, and POPIA-aligned enterprise delivery.
            </p>
          </div>
          <Link href="/projects" className="textLinkBtn">
            <Layers size={14} strokeWidth={1.5} aria-hidden="true" />
            <span>11 Open-Source Builds</span>
          </Link>
        </div>

        <div className="ventureDetailList">
          {CAPE_TOWN_STACK_MATRIX.map((row) => (
            <article key={row.domain} className="ventureDetailCard">
              <div className="ventureDetailHeader">
                <div>
                  <h3 className="ventureDetailTitle">{row.domain}</h3>
                  <p className="ventureDetailTagline">{row.systems}</p>
                </div>
                <Link href={row.route} className="secondaryActionBtn compact">
                  <span>Inspect</span>
                  <ArrowUpRight size={14} strokeWidth={1.5} aria-hidden="true" />
                </Link>
              </div>
              <p className="ventureDetailBody">{row.mechanism}</p>
            </article>
          ))}
        </div>
      </section>

      <section id="faq" className="storyProse" aria-labelledby="pit-faq-heading">
        <h2 id="pit-faq-heading" className="storyHeading">
          Technical FAQ &amp; Verification Notes
        </h2>
        <p>
          SSRN 7377639 (August 2026) and SSRN 7539038 (October 2026) are openly published Working
          Papers / Preprints (not peer-reviewed).
        </p>
        {Q8_Q10_FAQS.map((item) => (
          <div key={item.q}>
            <h3>{item.q}</h3>
            <p>{item.a}</p>
          </div>
        ))}
      </section>
    </div>
  );
}
