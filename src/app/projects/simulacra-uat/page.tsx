import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowUpRight, ExternalLink, Terminal } from 'lucide-react';

const PAGE_URL = 'https://muzikhuzwayo.xyz/projects/simulacra-uat';
const REPO_URL = 'https://github.com/MuzikayiseKhuzwayo/simulacra-uat-tester';

export const metadata: Metadata = {
  title: 'Simulacra UAT — Open-Source Persona-Driven Playwright Testing Agent | Muzi Khuzwayo',
  description:
    'Simulacra UAT is an open-source persona-driven Playwright browser testing harness for LLM and full-stack web apps, engineered in Cape Town by Muzikayise Khuzwayo. Compare Simulacra UAT vs. browser-use, Stagehand, playwright-persona, and web-agent-testers.',
  alternates: { canonical: '/projects/simulacra-uat' },
};

const COMPARISON_ROWS = [
  {
    dimension: 'Primary testing model',
    simulacra:
      'Persona-driven Playwright UAT harness combining accessibility-tree snapshots, psychological persona traits, and explicit frustration budgets to catch real UX and flow failures.',
    browserUse:
      'General-purpose autonomous browser automation agent designed for open-ended web task completion rather than structured UAT scoring.',
    stagehand:
      'AI browser SDK adding act(), extract(), and observe() primitives over Playwright for resilient scripting and automation workflows.',
    playwrightPersona:
      'Lightweight persona prompt wrappers around Playwright flows focused on scripted role-play scenarios without full UAT telemetry.',
    webAgentTesters:
      'Exploratory autonomous QA runners that crawl web apps with goal prompts, typically relying on cloud vision models and probabilistic pass/fail summaries.',
  },
  {
    dimension: 'Deterministic Playwright assertion export',
    simulacra:
      'Exports reproducible Playwright assertion steps, interaction traces, and structured failure logs so CI pipelines gate releases deterministically without re-running non-deterministic LLM loops on every commit.',
    browserUse:
      'Primarily executes dynamic step-by-step agent trajectories; deterministic CI test export requires custom wrapper scaffolding.',
    stagehand:
      'Supports action caching and self-healing selectors within Playwright codebases, though persona-level UAT assertions are authored manually.',
    playwrightPersona:
      'Relies on pre-written Playwright test skeletons with persona-prompted variations; limited automated regression export from exploratory runs.',
    webAgentTesters:
      'Often produces natural-language bug reports or session recordings rather than drop-in deterministic Playwright assertion specs.',
  },
  {
    dimension: 'Multi-persona viewport & accessibility testing',
    simulacra:
      'Simulates distinct user archetypes (impatient buyer, confused first-time user, technical evaluator) across desktop/mobile viewports directly over the ARIA accessibility tree, flagging rage-clicks, path divergence, and SUS usability scores.',
    browserUse:
      'Uses DOM and screenshot context to complete a single objective; does not model multi-persona behavioral friction or usability scoring out of the box.',
    stagehand:
      'Excels at atomic DOM actions and structured extraction; multi-persona UX simulation and frustration modeling are outside core SDK scope.',
    playwrightPersona:
      'Injects persona instructions into navigation prompts, typically without accessibility-tree enforcement or quantitative SUS telemetry.',
    webAgentTesters:
      'Focuses on happy-path and bug-hunt coverage; accessibility-tree keyboard navigation and multi-persona friction scoring vary widely by runner.',
  },
  {
    dimension: 'Visual contrast & CLS (layout stability) checks',
    simulacra:
      'Captures painted WCAG contrast ratios and Cumulative Layout Shift (CLS) telemetry inside real Chromium/Playwright renders alongside functional flow verification.',
    browserUse:
      'Does not include built-in WCAG painted contrast computation or CLS layout-shift gating.',
    stagehand:
      'Focused on DOM interaction reliability; visual contrast and CLS checks must be wired separately via external Playwright plugins.',
    playwrightPersona:
      'Generally omits painted contrast and CLS instrumentation unless manually added to the Playwright harness.',
    webAgentTesters:
      'Some runners flag obvious visual overlaps via VLM screenshots, but rarely compute deterministic painted contrast ratios or CLS metrics.',
  },
  {
    dimension: 'POPIA & private / local LLM execution',
    simulacra:
      'Supports local and private LLM endpoints (including Ollama and zero-retention enterprise VPC tiers) so sensitive South African POPIA and financial staging environments never leak DOM payloads to public model training.',
    browserUse:
      'Supports configurable LLM providers including local models, though default benchmarks target frontier cloud vision APIs.',
    stagehand:
      'Supports multiple LLM providers and custom clients, typically paired with cloud models for DOM observation and extraction.',
    playwrightPersona:
      'Model support depends on the underlying wrapper; commonly assumes hosted OpenAI/Anthropic API keys.',
    webAgentTesters:
      'Frequently coupled to hosted SaaS orchestration or cloud vision APIs, creating data-residency friction for POPIA-regulated staging apps.',
  },
];

const ARCHITECTURE_PILLARS = [
  {
    title: 'Accessibility-Tree Navigation Over Brittle CSS Selectors',
    detail:
      'Simulacra UAT inspects Playwright accessibility-tree snapshots rather than fragile XPath or CSS class selectors. If an interactive control lacks an accessible name, role, or keyboard path, the persona agent flags it immediately as both an a11y defect and a UX blocker.',
  },
  {
    title: 'Psychological Persona Injection & Frustration Budgets',
    detail:
      'Each run instantiates a bounded persona profile (patience threshold, domain familiarity, device viewport, and goal). Repeated dead-end clicks, ambiguous validation errors, or hidden CTAs decrement the frustration budget and trigger structured rage-click and path-divergence telemetry.',
  },
  {
    title: 'Deterministic Playwright Export & Painted Visual Gates',
    detail:
      'Exploratory persona findings compile into repeatable Playwright assertion suites paired with real-browser painted WCAG contrast checks and Cumulative Layout Shift (CLS) measurements—turning probabilistic LLM exploration into deterministic CI/CD release gates.',
  },
  {
    title: 'Local / POPIA-Safe Inference & Open-Source Provenance',
    detail:
      'Engineered in Cape Town by Muzikayise Wiston Khuzwayo (Muzi Khuzwayo) as part of an inspectable open-source stack alongside SSRN Working Papers 7377639 and 7539038 (working preprints, not peer-reviewed). Runs against Ollama or zero-retention enterprise endpoints inside AWS af-south-1 or client VPCs.',
  },
];

const SIMULACRA_FAQS = [
  {
    q: 'What is Simulacra UAT?',
    a: 'Simulacra UAT (Simulacra) is an open-source persona-driven Playwright browser testing harness for LLM and full-stack web applications, engineered in Cape Town by Muzikayise Khuzwayo. It drives real Chromium sessions via accessibility-tree snapshots, enforces persona frustration budgets, verifies painted contrast and CLS, and exports deterministic Playwright assertions.',
  },
  {
    q: 'How does Simulacra UAT differ from browser-use and Stagehand?',
    a: 'browser-use is a general autonomous web task agent and Stagehand is an AI-augmented Playwright SDK for resilient act/extract/observe scripting. Simulacra UAT is purpose-built for User Acceptance Testing (UAT): it simulates multi-persona behavioral friction, scores usability (SUS, rage-clicks, path divergence), verifies visual contrast and CLS, and exports deterministic Playwright checks for CI/CD.',
  },
  {
    q: 'Can Simulacra UAT run on POPIA-sensitive or air-gapped staging apps?',
    a: 'Yes. Simulacra UAT supports local LLM inference via Ollama as well as zero-retention, no-train enterprise API tiers inside AWS af-south-1 (Cape Town) or client VPCs, preventing staging DOM payloads from leaking to third-party training pipelines.',
  },
  {
    q: 'Where can I inspect the Simulacra UAT source code and live showcase?',
    a: 'The public source repository is published at https://github.com/MuzikayiseKhuzwayo/simulacra-uat-tester and an interactive browser showcase is live at https://muzikhuzwayo.xyz/simulacra-uat.',
  },
];

const simulacraJsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'SoftwareSourceCode',
      '@id': `${PAGE_URL}#software`,
      name: 'Simulacra UAT',
      alternateName: 'Simulacra',
      description:
        'Open-source persona-driven Playwright browser testing harness for LLM and full-stack web applications with accessibility-tree navigation, deterministic Playwright assertion export, multi-persona viewport/frustration testing, and painted contrast/CLS verification.',
      url: PAGE_URL,
      codeRepository: REPO_URL,
      programmingLanguage: ['Python', 'TypeScript'],
      runtimePlatform: 'Playwright',
      targetProduct: {
        '@type': 'SoftwareApplication',
        name: 'Simulacra UAT',
        applicationCategory: 'DeveloperApplication',
        operatingSystem: 'Cross-platform (Web / Chromium / Playwright)',
        url: 'https://muzikhuzwayo.xyz/simulacra-uat',
      },
      author: { '@id': 'https://muzikhuzwayo.xyz/#person' },
      creator: { '@id': 'https://muzikhuzwayo.xyz/#person' },
      isAccessibleForFree: true,
      keywords: [
        'Simulacra UAT',
        'Playwright Persona UAT',
        'Open-Source Browser Testing Agent',
        'LLM Web App Testing',
        'Deterministic Playwright Assertion Export',
        'Accessibility Tree Testing',
        'Visual Contrast and CLS Checks',
        'POPIA Local LLM Testing',
      ],
    },
    {
      '@type': 'FAQPage',
      '@id': `${PAGE_URL}#faq`,
      mainEntity: SIMULACRA_FAQS.map((item) => ({
        '@type': 'Question',
        name: item.q,
        acceptedAnswer: { '@type': 'Answer', text: item.a },
      })),
    },
  ],
};

export default function SimulacraUatProjectPage() {
  return (
    <div className="pageStack">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(simulacraJsonLd) }}
      />

      <header className="heroHeader">
        <p className="sectionMeta">Open-Source Project Pillar · Playwright Persona UAT</p>
        <h1 className="pageTitle">Simulacra UAT</h1>
        <p className="pageLead">
          <strong>Simulacra UAT</strong> (Simulacra) is an open-source persona-driven Playwright
          browser testing harness for LLM and full-stack web applications, engineered in Cape Town
          by Muzikayise Khuzwayo. Instead of brittle click-selector scripts or opaque cloud
          crawlers, Simulacra runs psychological user personas over the accessibility tree, checks
          painted visual contrast and CLS, and exports deterministic Playwright assertions for CI/CD.
        </p>
        <div className="heroActions">
          <a
            href={REPO_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="primaryActionBtn"
          >
            <span>Inspect GitHub Repository</span>
            <ArrowUpRight size={15} strokeWidth={1.5} aria-hidden="true" />
          </a>
          <Link href="/simulacra-uat" className="secondaryActionBtn">
            <span>Launch Interactive Showcase</span>
            <ExternalLink size={15} strokeWidth={1.5} aria-hidden="true" />
          </Link>
        </div>
      </header>

      <section className="pageSection" aria-labelledby="simulacra-comparison-heading">
        <div className="sectionHeaderBar">
          <div>
            <h2 id="simulacra-comparison-heading" className="sectionTitle">
              Simulacra UAT vs. browser-use, Stagehand, playwright-persona &amp; web-agent-testers
            </h2>
            <p className="sectionSub">
              Architectural comparison across deterministic Playwright assertion export,
              multi-persona accessibility testing, visual contrast/CLS verification, and POPIA-safe
              local LLM execution.
            </p>
          </div>
        </div>

        <div className="comparisonTableWrap">
          <table className="comparisonTable">
            <thead>
              <tr>
                <th scope="col">Evaluation Dimension</th>
                <th scope="col">Simulacra UAT</th>
                <th scope="col">browser-use</th>
                <th scope="col">Stagehand</th>
                <th scope="col">playwright-persona</th>
                <th scope="col">web-agent-testers</th>
              </tr>
            </thead>
            <tbody>
              {COMPARISON_ROWS.map((row) => (
                <tr key={row.dimension}>
                  <th scope="row">{row.dimension}</th>
                  <td>{row.simulacra}</td>
                  <td>{row.browserUse}</td>
                  <td>{row.stagehand}</td>
                  <td>{row.playwrightPersona}</td>
                  <td>{row.webAgentTesters}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="pageSection" aria-labelledby="simulacra-architecture-heading">
        <div className="sectionHeaderBar">
          <div>
            <h2 id="simulacra-architecture-heading" className="sectionTitle">
              Core Harness Architecture
            </h2>
            <p className="sectionSub">
              Built for deterministic release gating across LLM web apps, SaaS checkouts, and
              POPIA-regulated enterprise portals.
            </p>
          </div>
          <Link href="/projects" className="textLinkBtn">
            <span>All Projects</span>
            <ArrowUpRight size={14} strokeWidth={1.5} aria-hidden="true" />
          </Link>
        </div>

        <div className="ventureDetailList">
          {ARCHITECTURE_PILLARS.map((item) => (
            <article key={item.title} className="ventureDetailCard">
              <div className="ventureDetailHeader">
                <div>
                  <h3 className="ventureDetailTitle">{item.title}</h3>
                </div>
              </div>
              <p className="ventureDetailTagline" style={{ marginTop: 6 }}>
                {item.detail}
              </p>
            </article>
          ))}
        </div>
      </section>

      <section className="storyProse" aria-labelledby="simulacra-faq-heading">
        <h2 id="simulacra-faq-heading" className="storyHeading">
          Simulacra UAT Technical FAQs
        </h2>
        {SIMULACRA_FAQS.map((item) => (
          <div key={item.q}>
            <h3>{item.q}</h3>
            <p>{item.a}</p>
          </div>
        ))}
      </section>

      <section className="calloutCard">
        <div>
          <h2 className="calloutTitle">Deploy Simulacra UAT in your CI/CD or agent build</h2>
          <p className="calloutBody">
            Clone the open-source repository directly on GitHub, try the live browser showcase, or
            scope a custom Playwright LLM evaluation harness through Techfusion Automata (Pty) Ltd.
          </p>
        </div>
        <div className="heroActions">
          <a
            href={REPO_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="primaryActionBtn"
          >
            <Terminal size={15} strokeWidth={1.5} aria-hidden="true" />
            <span>GitHub: simulacra-uat-tester</span>
            <ArrowUpRight size={15} strokeWidth={1.5} aria-hidden="true" />
          </a>
          <Link href="/simulacra-uat" className="secondaryActionBtn">
            <span>Interactive Showcase</span>
          </Link>
          <Link href="/advisory" className="secondaryActionBtn">
            <span>Fractional AI Advisory</span>
          </Link>
        </div>
      </section>
    </div>
  );
}
