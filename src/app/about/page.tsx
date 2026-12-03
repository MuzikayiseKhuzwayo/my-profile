import type { Metadata } from 'next';
import Image from 'next/image';
import { ArrowUpRight, Mail } from 'lucide-react';
import { profileInfo } from '@/data/profileData';

export const metadata: Metadata = {
  title: 'About | Muzi Khuzwayo',
  description:
    'My story from Soweto to Cape Town, learning ML and AI from the ground up, and building Dubstrata, Techfusion Automata, and Quantix.',
};

const ABOUT_FAQS = [
  {
    q: 'Who is Muzi Khuzwayo?',
    a: 'Muzikayise Wiston Khuzwayo (Muzi Khuzwayo, @3mk4y_) is a Cape Town-based South African AI systems engineer, quantitative builder, and Founder & CEO of Techfusion Automata (Pty) Ltd (CIPC 2026/399837/07), alongside Dubstrata, TechFusion Alchemy, and Quantix.',
  },
  {
    q: 'Is Muzi Khuzwayo the same person as Muzi Kuzwayo?',
    a: 'No. Muzikayise Wiston Khuzwayo (Muzi Khuzwayo) is an AI systems architect and software founder in Cape Town — a distinct individual from South African advertising executive and author Muzi Kuzwayo.',
  },
  {
    q: 'What companies and products has Muzi Khuzwayo built?',
    a: 'He leads Techfusion Automata (Pty) Ltd (techfusion-ventures.xyz), including its custom AI automation division TechFusion Alchemy (techfusion-alchemy.xyz), alongside Dubstrata (dubstrata.com and paper.dubstrata.com) for causal market intelligence and Quantix (quantix-ai.app) for plain-English portfolio and market tracking.',
  },
  {
    q: 'Where can developers try Muzi Khuzwayo’s open-source projects?',
    a: 'All 11 indexed open-source builds — including Simulacra UAT, 5-Minute BTC Harness, Strata, Agentic OS (AOS), Meta-Marker, Aura Partner Research, Media Magic, ProposalFlow, and Alchemy CRM — are catalogued at muzikhuzwayo.xyz/projects with 9 interactive browser showcases and source links on github.com/MuzikayiseKhuzwayo.',
  },
  {
    q: 'What is Muzi Khuzwayo Studio in the Privacy Policy?',
    a: 'Muzi Khuzwayo Studio is the personal Google OAuth 2.0 and YouTube Data API v3 publishing application operated by Muzikayise Khuzwayo for owner-approved video uploads and scheduling, adhering to the Google API Services User Data Policy Limited Use requirements documented at muzikhuzwayo.xyz/privacy.',
  },
  {
    q: 'How can businesses or collaborators work with Muzi Khuzwayo?',
    a: 'For custom AI automation, enterprise data mandates, or Dubstrata causal market feeds, email muzikhuzwayo@techfusion-ventures.xyz, call +27 81 813 1933, or explore active ventures at muzikhuzwayo.xyz/ventures.',
  },
];

const aboutJsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'ProfilePage',
      '@id': 'https://muzikhuzwayo.xyz/about#profilepage',
      url: 'https://muzikhuzwayo.xyz/about',
      name: 'About Muzikayise Wiston Khuzwayo (Muzi Khuzwayo)',
      mainEntity: { '@id': 'https://muzikhuzwayo.xyz/#person' },
    },
    {
      '@type': 'FAQPage',
      '@id': 'https://muzikhuzwayo.xyz/about#faq',
      mainEntity: ABOUT_FAQS.map((item) => ({
        '@type': 'Question',
        name: item.q,
        acceptedAnswer: {
          '@type': 'Answer',
          text: item.a,
        },
      })),
    },
  ],
};

export default function AboutPage() {
  return (
    <div className="pageStack">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(aboutJsonLd) }}
      />
      <div className="aboutLayout" data-slot="about-layout">
        <div className="aboutPhotoCol">
          <div className="portraitCard">
            <Image
              src="/ceo_profile_2.jpg"
              alt="Muzikayise Khuzwayo"
              fill
              sizes="(max-width: 900px) 100vw, 340px"
              className="portraitImg"
              priority
            />
          </div>

          <dl className="quickFactsCard">
            <div className="factRow">
              <dt className="factTerm">Based in</dt>
              <dd className="factVal">Cape Town, South Africa</dd>
            </div>
            <div className="factRow">
              <dt className="factTerm">Grew up in</dt>
              <dd className="factVal">Soweto, South Africa</dd>
            </div>
            <div className="factRow">
              <dt className="factTerm">Building</dt>
              <dd className="factVal">Dubstrata · TechFusion · Quantix</dd>
            </div>
            <div className="factRow">
              <dt className="factTerm">Writing</dt>
              <dd className="factVal">Hyper-Intentionalism</dd>
            </div>
          </dl>
        </div>

        <div className="aboutStoryCol">
          <header className="aboutHeader">
            <h1 className="pageTitle">{profileInfo.fullName}</h1>
            <p className="pageLead">
              How I went from starting over after university to building AI automation systems and
              causal market tools in Cape Town
            </p>
          </header>

          <div className="storyProse">
            <h2 className="storyHeading">My story</h2>
            <p>
              I grew up in Soweto, South Africa. Born after apartheid, I was lucky enough to have a
              real shot at changing my trajectory if I worked for it. In school I pushed hard enough
              to earn a scholarship to a private school my family could never have afforded on our
              own, and eventually made it into Electrical and Computer Engineering at the University
              of Cape Town — only to lose momentum, drop out, and start over from zero back at home.
            </p>
            <p>
              Sitting at home forced an honest realization: nobody was coming to save me, which also
              meant I still had the power to change everything myself. I took every shot I could
              find — online software engineering courses, paid writing gigs — and poured whatever I
              earned straight into learning AI and workflow automation.
            </p>
            <p>
              Before long I was freelancing as an AI automation builder, helping businesses strip
              out repetitive manual work and grow faster. Along the way, though, I noticed how
              fragile black-box AI setups could be when you didn&apos;t understand the math underneath.
              So I went deeper into data science and machine learning with one goal: demystify how
              models actually work from the ground up.
            </p>
            <p>
              That path led directly to <strong>Dubstrata</strong> — an alt-data layer built for
              traders, researchers, and AI agents that need financially causal data rather than noisy
              headlines — alongside <strong>TechFusion Alchemy</strong> and <strong>Quantix</strong>.
            </p>
            <p>
              Long term, I want to take what I&apos;m building and invest back into places like the one I
              grew up in. Having to leave home just to find technical opportunity shouldn&apos;t be the
              default. Digital leverage can change that, and I intend to help make it happen.
            </p>
          </div>

          <div className="beliefCard">
            <h2 className="beliefTitle">Why I care about automation</h2>
            <p className="beliefBody">
              The real point of AI and automation isn&apos;t replacing people — it&apos;s freeing human time.
              When software handles repetitive survival-mode busywork, people finally get the
              headspace to think clearly, create, and reach their actual potential.
            </p>
          </div>

          <section className="storyProse" aria-labelledby="about-faq-heading">
            <h2 id="about-faq-heading" className="storyHeading">
              Quick answers
            </h2>
            {ABOUT_FAQS.map((item) => (
              <div key={item.q}>
                <h3>{item.q}</h3>
                <p>{item.a}</p>
              </div>
            ))}
          </section>

          <div className="aboutFooterActions">
            <a href={`mailto:${profileInfo.email}`} className="primaryActionBtn">
              <Mail size={16} strokeWidth={1.5} aria-hidden="true" />
              <span>Email me</span>
            </a>
            <a
              href={profileInfo.newsletter.url}
              target="_blank"
              rel="noopener noreferrer"
              className="secondaryActionBtn"
            >
              <span>Read Hyper-Intentionalism</span>
              <ArrowUpRight size={15} strokeWidth={1.5} aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
