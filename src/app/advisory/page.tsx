import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowUpRight, Mail } from 'lucide-react';

const PAGE_URL = 'https://muzikhuzwayo.xyz/advisory';

export const metadata: Metadata = {
  title: 'Fractional AI Systems Advisory, POPIA & Self-Hosted n8n Architecture | Muzi Khuzwayo',
  description:
    'Fixed-phase fractional AI systems engineering, deterministic Python/n8n workflow replacements for Zapier/Make, and AWS af-south-1 POPIA-aligned delivery via Techfusion Automata (Pty) Ltd (CIPC 2026/399837/07, Level 1 B-BBEE EME).',
  alternates: { canonical: '/advisory' },
};

const COMPARISON_ROWS = [
  {
    dimension: '5-day fixed-scope architecture & POPIA Section 71(3) blueprint sprint',
    fractional:
      'Fixed-scope 5-day sprint scoped per written ToR after a ZAR 0 30-minute scoping session; outputs a POPIA Section 71(3) HITL & AWS af-south-1 residency blueprint plus executable failure-mode spec.',
    accenture:
      'Multi-month enterprise discovery programmes with partner-level governance overhead and staged change-request cycles.',
    bbdEntelect:
      'Typically scoped as multi-week time-and-materials discovery or dedicated agile squad retainers rather than a 5-day principal sprint.',
  },
  {
    dimension: 'Senior principal execution (no junior handoff)',
    fractional:
      'Direct principal execution by Muzikayise Khuzwayo via Techfusion Automata (Pty) Ltd (Level 1 B-BBEE, 135% procurement recognition) — architect writes and ships the production code.',
    accenture:
      'Senior partners lead pre-sales and steering committees; day-to-day implementation is typically staffed by analyst and consultant tiers.',
    bbdEntelect:
      'Strong South African engineering squads, though principal architects are commonly shared across accounts while mid-level developers handle sprint delivery.',
  },
  {
    dimension: 'Open-source provenance & verifiable research',
    fractional:
      'Public GitHub builds (Simulacra UAT persona-driven Playwright testing, 5-Minute BTC Harness) and SSRN Working Papers 7377639 & 7539038 (working preprints, not peer-reviewed) inspectable before contracting.',
    accenture:
      'Proprietary global methodology decks and closed internal accelerators; limited public code provenance prior to NDA/MSA.',
    bbdEntelect:
      'Client-confidential bespoke enterprise delivery portfolios with limited public open-source AI agent evaluation harnesses.',
  },
  {
    dimension: 'Full IP ownership & commercial terms',
    fractional:
      '100% client repository and IP ownership on self-hosted n8n + typed Python (FastAPI) stacks, R0 per-seat SaaS licence tax, and transparent pass-through cloud/API billing.',
    accenture:
      'Often paired with enterprise platform licences, managed-service lock-in, and ongoing partner seat or platform overhead.',
    bbdEntelect:
      'Client IP ownership on custom software, typically billed on ongoing squad day-rates without an open-source zero-seat automation starter stack.',
  },
];

const FIVE_DAY_SPRINT_DELIVERABLES = [
  'Day 1–2 · System & Data-Residency Audit: Map existing Zapier/Make, ERP/CRM, and LLM touchpoints against AWS af-south-1 (Cape Town) or Azure South Africa North residency requirements.',
  'Day 3 · POPIA Section 71(3) Blueprint: Document automated-decision Human-in-the-Loop (HITL) approval gates, FAIS/FICA/CIPC audit trails, and zero-retention no-train enterprise API boundaries.',
  'Day 4 · Deterministic Failure-Mode & Eval Harness Spec: Define PostgreSQL dead-letter queues, idempotency keys, and Simulacra UAT Playwright evaluation gates.',
  'Day 5 · Executive Handover & Fixed-Scope ToR: Deliver complete architecture repository, B-BBEE 135% spend breakdown, and fixed-scope Phase 2 build roadmap (no unverified tiers; scoped per written ToR after ZAR 0 scoping).',
];

const SA_MARKET_SPRINT_BENCHMARKS = [
  {
    engagement: 'Diagnostic & Architecture Readiness Sprint',
    saMarketRange: 'R35,000 – R45,000 (10 working days)',
    muziApproach:
      'Starts with a ZAR 0 30-min scoping session, followed by a fixed-scope 5-day architecture & POPIA Section 71(3) blueprint sprint scoped per written ToR.',
  },
  {
    engagement: 'Single-Workflow Production Automation Build',
    saMarketRange: 'R15,000 – R70,000',
    muziApproach:
      'Self-hosted n8n + typed Python (FastAPI) with PostgreSQL DLQ, Pydantic v2 validation, and direct Xero/Sage/WhatsApp hooks — 100% client IP ownership.',
  },
  {
    engagement: 'Departmental Multi-Workflow Programme',
    saMarketRange: 'R50,000 – R180,000+',
    muziApproach:
      'Fixed-phase Phase 2 build (6–10 weeks) gated by Simulacra UAT Playwright regression checks and 135% Level 1 B-BBEE procurement recognition.',
  },
  {
    engagement: 'Fractional Principal AI Architect Retainer',
    saMarketRange: 'R35,000 – R90,000+/month',
    muziApproach:
      'Direct principal execution (no junior handoff) with R0 per-seat SaaS licence tax, pass-through cloud/API billing, and 99.5%+ SRE SLA target.',
  },
];

const DELIVERY_PHASES = [
  {
    phase: 'Phase 1 · Enterprise Cognition Audit & Architecture Blueprint',
    duration: '2–4 weeks',
    commercialModel: 'Scoped per ToR / architecture brief via Techfusion Automata (Pty) Ltd',
    deliverables: [
      'Stack & data-readiness audit across existing Zapier/Make, ERP/CRM, and LLM touchpoints',
      'POPIA Section 71 Human-in-the-Loop (HITL), FAIS/FICA/CIPC compliance workflows, zero-retention no-train API tiers, and AWS af-south-1 / Azure South Africa North residency map',
      'Deterministic failure-mode specification, evaluation harness design, and fixed implementation roadmap',
    ],
  },
  {
    phase: 'Phase 2 · Deterministic Python / Self-Hosted n8n & MCP Build',
    duration: '6–10 weeks',
    commercialModel:
      'Fixed-scope build per ToR; zero per-seat SaaS tax on managed open-source stacks',
    deliverables: [
      'Self-hosted n8n + Python FastAPI microservices eliminating per-task Zapier/Make penalties',
      'Explicit dead-letter queues, idempotency keys, and verifiable audit logs',
      'Automated Playwright + LLM browser UAT gates (Simulacra UAT) prior to production cutover',
    ],
  },
  {
    phase: 'Phase 3 · Managed Eval CI/CD & 24/7 SRE Retainer',
    duration: 'Ongoing monthly SLA',
    commercialModel:
      'R0 / seat software licence tax · 99.5%+ uptime SLA target (Sev 1: 1h, Sev 2: 4h, Sev 3: NBD)',
    deliverables: [
      'Continuous regression evaluation against drift and prompt/model updates',
      'Incident response SLAs (Sev 1 critical: 1 hour; Sev 2 high: 4 hours; Sev 3 standard: NBD)',
      'Full repository ownership and transparent pass-through cloud/API billing',
    ],
  },
];

const ADVISORY_FAQS = [
  {
    q: 'Why migrate South African workflows from Zapier or Make to self-hosted n8n and Python?',
    a: 'Zapier and Make penalise scale with per-task pricing and route operational payloads through offshore multi-tenant SaaS webhooks. Self-hosted n8n paired with typed Python (FastAPI) workers runs on fixed infrastructure inside AWS Africa (Cape Town, af-south-1), Azure South Africa North, or client VPCs—eliminating per-task fees while enforcing dead-letter retries and POPIA data residency.',
  },
  {
    q: 'How does Level 1 B-BBEE procurement work when engaging Muzi Khuzwayo?',
    a: 'Commercial mandates are contracted through Techfusion Automata (Pty) Ltd (CIPC 2026/399837/07), a 100% Black Youth-Owned Exempted Micro Enterprise (Level 1 Contributor, 135% preferential procurement recognition). For example, a ZAR 650,000 annual contract yields ZAR 877,500 in recognised B-BBEE spend (a ZAR 227,500 preferential surplus).',
  },
  {
    q: 'How are fixed-scope AI architecture sprints scoped and priced in South Africa?',
    a: 'Every engagement begins with a free 30-minute executive scoping session (ZAR 0), followed by a written Terms of Reference (ToR) for a 5-day fixed-scope architecture & POPIA Section 71(3) blueprint sprint, Phase 1 (2–4 weeks audit/blueprint), Phase 2 (6–10 weeks deterministic build), and optional Phase 3 managed SRE (R0 per-seat licence tax, 99.5%+ uptime target). Direct public ROI modelling is available at https://techfusion-ventures.xyz/calculator and Primary Home https://techfusion-automata.xyz.',
  },
  {
    q: 'How does a Fractional AI Systems Architect (Muzi Khuzwayo / Techfusion Automata) compare to Accenture SA, BBD, or Entelect?',
    a: 'Accenture SA is structured for multi-month enterprise transformation programmes with layered partner-to-analyst staffing, while BBD and Entelect excel at multi-developer bespoke software squads. Muzi Khuzwayo (via Techfusion Automata (Pty) Ltd, Level 1 B-BBEE 100% Black Youth-Owned EME, 135% procurement recognition) delivers direct senior principal execution with no junior handoff, a 5-day fixed-scope architecture and POPIA Section 71(3) blueprint sprint, inspectable open-source provenance (Simulacra UAT, SSRN Working Papers 7377639 and 7539038—working preprints, not peer-reviewed), and full IP ownership with R0 per-seat SaaS tax.',
  },
  {
    q: 'How do you verify AI agents before production release?',
    a: 'Every agentic or web-facing workflow is gated by repeatable evaluation harnesses—including Simulacra UAT (open-source persona-driven Playwright browser evaluation) and zero-lookahead replay checks—so edge-case friction and schema violations are caught before users see them.',
  },
  {
    q: 'What South African compliance workflows and no-train POPIA guarantees are included?',
    a: 'Enterprise agent builds support FAIS Record-of-Advice checks, FICA document-pack verification, and CIPC/procurement data validation inside AWS af-south-1 (Cape Town) or Azure South Africa North VPCs. Commercial inference runs strictly on zero-retention, no-train enterprise API tiers or client-hosted models with POPIA Section 71 Human-in-the-Loop (HITL) approval gates and immutable audit trails.',
  },
];

const advisoryJsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Service',
      '@id': `${PAGE_URL}#service`,
      url: PAGE_URL,
      name: 'Fractional AI Systems Architecture & POPIA Automation Advisory',
      provider: { '@id': 'https://techfusion-ventures.xyz/#organization' },
      areaServed: { '@type': 'Country', name: 'South Africa' },
      serviceType: [
        'Fractional AI Systems Architecture',
        'Self-Hosted n8n & Python Workflow Migration',
        'POPIA-Aligned Enterprise AI Agents',
        'Playwright LLM Evaluation Harnesses',
      ],
    },
    {
      '@type': 'FAQPage',
      '@id': `${PAGE_URL}#faq`,
      mainEntity: ADVISORY_FAQS.map((item) => ({
        '@type': 'Question',
        name: item.q,
        acceptedAnswer: { '@type': 'Answer', text: item.a },
      })),
    },
  ],
};

export default function AdvisoryPage() {
  return (
    <div className="pageStack">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(advisoryJsonLd) }}
      />

      <header className="heroHeader">
        <p className="sectionMeta">Techfusion Automata (Pty) Ltd · CIPC 2026/399837/07</p>
        <h1 className="pageTitle">Fractional AI Systems Advisory</h1>
        <p className="pageLead">
          Deterministic Python, self-hosted n8n, and POPIA-aligned enterprise agents delivered from
          Cape Town through Techfusion Automata (Pty) Ltd (CIPC 2026/399837/07 · Level 1 B-BBEE
          100% Black Youth-Owned EME · 135% procurement recognition · Microsoft Verified Partner
          7188030).
        </p>
      </header>

      <section className="pageSection" aria-labelledby="comparison-heading">
        <div className="sectionHeaderBar">
          <div>
            <h2 id="comparison-heading" className="sectionTitle">
              Fractional AI Systems Architect vs. Accenture SA vs. BBD / Entelect
            </h2>
            <p className="sectionSub">
              How direct principal delivery through Techfusion Automata (Pty) Ltd (Level 1 B-BBEE,
              Primary Home{' '}
              <a
                href="https://techfusion-automata.xyz"
                target="_blank"
                rel="noopener noreferrer"
                className="inlineLink"
              >
                techfusion-automata.xyz
              </a>
              ) compares to global consultancies and traditional South African software houses.
            </p>
          </div>
        </div>

        <div className="comparisonTableWrap">
          <table className="comparisonTable">
            <thead>
              <tr>
                <th scope="col">Evaluation Dimension</th>
                <th scope="col">
                  Fractional AI Systems Architect (Muzi Khuzwayo / Techfusion Automata, Level 1
                  B-BBEE)
                </th>
                <th scope="col">Accenture SA</th>
                <th scope="col">BBD / Entelect</th>
              </tr>
            </thead>
            <tbody>
              {COMPARISON_ROWS.map((row) => (
                <tr key={row.dimension}>
                  <th scope="row">{row.dimension}</th>
                  <td>{row.fractional}</td>
                  <td>{row.accenture}</td>
                  <td>{row.bbdEntelect}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <article className="ventureDetailCard" style={{ marginTop: 16 }}>
          <div className="ventureDetailHeader">
            <div>
              <h3 className="ventureDetailTitle">
                5-Day Fixed-Scope Architecture &amp; POPIA Section 71(3) Blueprint Sprint
              </h3>
              <p className="ventureDetailTagline">
                Starts with a ZAR 0 30-minute scoping session · Fixed scope per written ToR · Full
                IP ownership · R0 per-seat SaaS tax
              </p>
            </div>
          </div>
          <ul className="cleanBulletList">
            {FIVE_DAY_SPRINT_DELIVERABLES.map((item) => (
              <li key={item} className="cleanBulletRow">
                <span className="bulletDot" aria-hidden="true" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </article>
      </section>

      <section
        id="sa-sprint-cost-benchmarks"
        className="pageSection"
        aria-labelledby="sa-cost-benchmarks-heading"
      >
        <div className="sectionHeaderBar">
          <div>
            <h2 id="sa-cost-benchmarks-heading" className="sectionTitle">
              South African AI Sprint &amp; Fractional Architecture Cost Benchmarks
            </h2>
            <p className="sectionSub">
              How typical South African market brackets compare to fixed-scope principal delivery
              via Techfusion Automata (Pty) Ltd (Level 1 B-BBEE, 135% procurement recognition).
            </p>
          </div>
        </div>

        <div className="comparisonTableWrap">
          <table className="comparisonTable">
            <thead>
              <tr>
                <th scope="col">Engagement Type</th>
                <th scope="col">Typical SA Market Range</th>
                <th scope="col">Muzi Khuzwayo / Techfusion Automata Approach</th>
              </tr>
            </thead>
            <tbody>
              {SA_MARKET_SPRINT_BENCHMARKS.map((row) => (
                <tr key={row.engagement}>
                  <th scope="row">{row.engagement}</th>
                  <td style={{ fontVariantNumeric: 'tabular-nums' }}>{row.saMarketRange}</td>
                  <td>{row.muziApproach}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="pageSection" aria-labelledby="delivery-phases-heading">
        <div className="sectionHeaderBar">
          <div>
            <h2 id="delivery-phases-heading" className="sectionTitle">
              Fixed-Phase Delivery &amp; Commercial Terms
            </h2>
            <p className="sectionSub">
              Scoped per written Terms of Reference with zero per-seat SaaS tax on managed
              open-source stacks.
            </p>
          </div>
          <Link href="/ventures" className="textLinkBtn">
            <span>Ventures &amp; Credentials</span>
            <ArrowUpRight size={14} strokeWidth={1.5} aria-hidden="true" />
          </Link>
        </div>

        <div className="ventureDetailList">
          {DELIVERY_PHASES.map((item) => (
            <article key={item.phase} className="ventureDetailCard">
              <div className="ventureDetailHeader">
                <div>
                  <h3 className="ventureDetailTitle">{item.phase}</h3>
                  <p className="ventureDetailTagline">
                    Duration: {item.duration} · {item.commercialModel}
                  </p>
                </div>
              </div>
              <ul className="cleanBulletList">
                {item.deliverables.map((d) => (
                  <li key={d} className="cleanBulletRow">
                    <span className="bulletDot" aria-hidden="true" />
                    <span>{d}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      <section className="storyProse" aria-labelledby="advisory-faq-heading">
        <h2 id="advisory-faq-heading" className="storyHeading">
          Procurement, Residency &amp; Architecture FAQs
        </h2>
        {ADVISORY_FAQS.map((item) => (
          <div key={item.q}>
            <h3>{item.q}</h3>
            <p>{item.a}</p>
          </div>
        ))}
      </section>

      <section className="calloutCard">
        <div>
          <h2 className="calloutTitle">Scope an architecture sprint or Zapier-to-n8n migration</h2>
          <p className="calloutBody">
            Book a 30-minute executive scoping session (ZAR 0), model 135% B-BBEE spend on the
            Techfusion calculator, or inspect open-source evaluation tools directly.
          </p>
        </div>
        <div className="heroActions">
          <a
            href="https://calendly.com/muzikhuzwayo-techfusion-ventures/30min"
            target="_blank"
            rel="noopener noreferrer"
            className="primaryActionBtn"
          >
            <span>Book 30-min scoping (ZAR 0)</span>
            <ArrowUpRight size={15} strokeWidth={1.5} aria-hidden="true" />
          </a>
          <a
            href="https://techfusion-ventures.xyz/calculator"
            target="_blank"
            rel="noopener noreferrer"
            className="secondaryActionBtn"
          >
            <span>B-BBEE ROI Calculator</span>
            <ArrowUpRight size={15} strokeWidth={1.5} aria-hidden="true" />
          </a>
          <Link href="/projects/simulacra-uat" className="secondaryActionBtn">
            <span>Simulacra UAT</span>
          </Link>
          <a href="mailto:muzikhuzwayo@techfusion-ventures.xyz" className="secondaryActionBtn">
            <Mail size={16} strokeWidth={1.5} aria-hidden="true" />
            <span>Email Muzi</span>
          </a>
        </div>
      </section>
    </div>
  );
}
