import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowUpRight, Mail } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Terms of Service | Muzi Khuzwayo',
  description:
    'Terms of Service governing Muzi Khuzwayo Studio, website content, interactive engineering showcases, and YouTube publishing workflows.',
};

export default function TermsOfServicePage() {
  return (
    <div className="pageStack">
      <div className="aboutLayout" data-slot="legal-layout">
        <aside className="aboutPhotoCol" aria-label="Document summary">
          <dl className="quickFactsCard">
            <div className="factRow">
              <dt className="factTerm">Document</dt>
              <dd className="factVal">Terms of Service</dd>
            </div>
            <div className="factRow">
              <dt className="factTerm">Effective</dt>
              <dd className="factVal tabularNum">2026-11-26</dd>
            </div>
            <div className="factRow">
              <dt className="factTerm">Operator</dt>
              <dd className="factVal">Muzikayise Khuzwayo</dd>
            </div>
            <div className="factRow">
              <dt className="factTerm">Governing law</dt>
              <dd className="factVal">South Africa</dd>
            </div>
            <div className="factRow">
              <dt className="factTerm">App name</dt>
              <dd className="factVal">Muzi Khuzwayo Studio</dd>
            </div>
          </dl>

          <div className="beliefCard">
            <h2 className="beliefTitle">Plain-English summary</h2>
            <p className="beliefBody">
              Research notes, market tools, and interactive showcases on this site are educational
              and informational — never financial or legal advice.
            </p>
          </div>
        </aside>

        <article className="aboutStoryCol">
          <header className="aboutHeader">
            <h1 className="pageTitle">Terms of Service</h1>
            <p className="pageLead">
              Terms governing your use of this website, its interactive showcases, and Muzi Khuzwayo
              Studio publishing tools.
            </p>
          </header>

          <div className="storyProse">
            <h2 className="storyHeading">1. Acceptance of terms</h2>
            <p>
              By accessing this website, running any hosted project showcase, or authorizing{' '}
              <strong>Muzi Khuzwayo Studio</strong> via Google OAuth, you agree to these Terms of
              Service and our{' '}
              <Link href="/privacy" className="legalInlineLink">
                Privacy Policy
              </Link>
              . If you do not agree, please discontinue use of the site and revoke any connected
              permissions.
            </p>

            <h2 className="storyHeading">2. YouTube API Services notice</h2>
            <p>
              Muzi Khuzwayo Studio uses YouTube API Services to publish and schedule creator-owned
              videos and Shorts. By using features powered by YouTube API Services, you also agree
              to be bound by the{' '}
              <a
                href="https://www.youtube.com/t/terms"
                target="_blank"
                rel="noopener noreferrer"
                className="legalInlineLink"
              >
                YouTube Terms of Service
              </a>
              .
            </p>

            <h2 className="storyHeading">3. Informational nature — not financial advice</h2>
            <p>
              Quantitative research, causal market analyses, prediction-market harnesses, and daily
              briefings shared across this website and linked YouTube channels are provided strictly
              for software engineering and educational purposes. Nothing on this site constitutes
              investment, trading, legal, or tax advice, nor an offer to buy or sell any financial
              instrument.
            </p>

            <h2 className="storyHeading">4. Intellectual property and open-source code</h2>
            <p>
              Original essays, videos, branding, and site design belong to Muzikayise Khuzwayo
              unless stated otherwise. Open-source repositories linked from the{' '}
              <Link href="/projects" className="legalInlineLink">
                Projects
              </Link>{' '}
              page are licensed under the specific license file included in each GitHub repository.
            </p>

            <h2 className="storyHeading">5. Acceptable use</h2>
            <p>You agree not to:</p>
            <ul className="cleanBulletList">
              <li className="cleanBulletRow">
                <span className="bulletDot" aria-hidden="true" />
                <span>
                  Probe, overload, scrape at abusive rates, or attempt to bypass security controls
                  on this website or its backend services.
                </span>
              </li>
              <li className="cleanBulletRow">
                <span className="bulletDot" aria-hidden="true" />
                <span>
                  Use Muzi Khuzwayo Studio tools to upload content that infringes third-party rights
                  or violates YouTube Community Guidelines.
                </span>
              </li>
              <li className="cleanBulletRow">
                <span className="bulletDot" aria-hidden="true" />
                <span>
                  Misrepresent your identity or affiliation when interacting with contact endpoints
                  or OAuth consent flows.
                </span>
              </li>
            </ul>

            <h2 className="storyHeading">6. Disclaimer of warranties and limitation of liability</h2>
            <p>
              This website, its interactive showcases, and Muzi Khuzwayo Studio software are
              provided on an &ldquo;as is&rdquo; and &ldquo;as available&rdquo; basis without
              warranties of any kind, express or implied. To the maximum extent permitted under
              South African law, Muzikayise Khuzwayo shall not be liable for any indirect,
              incidental, consequential, or trading losses arising from your use of this site or
              linked software.
            </p>

            <h2 className="storyHeading">7. Governing law and contact</h2>
            <p>
              These Terms are governed by the laws of the Republic of South Africa. Questions about
              these Terms can be sent to{' '}
              <a href="mailto:khuzwayomuzikayise@gmail.com" className="legalInlineLink">
                khuzwayomuzikayise@gmail.com
              </a>
              .
            </p>
          </div>

          <div className="aboutFooterActions">
            <a href="mailto:khuzwayomuzikayise@gmail.com" className="primaryActionBtn">
              <Mail size={16} strokeWidth={1.5} aria-hidden="true" />
              <span>Email legal &amp; support</span>
            </a>
            <Link href="/privacy" className="secondaryActionBtn">
              <span>Read Privacy Policy</span>
              <ArrowUpRight size={15} strokeWidth={1.5} aria-hidden="true" />
            </Link>
          </div>
        </article>
      </div>
    </div>
  );
}
