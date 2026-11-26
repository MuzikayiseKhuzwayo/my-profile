import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowUpRight, Mail } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Privacy Policy | Muzi Khuzwayo',
  description:
    'Privacy policy for Muzi Khuzwayo Studio, interactive web demos, and Google / YouTube API publishing tools.',
};

export default function PrivacyPolicyPage() {
  return (
    <div className="pageStack">
      <div className="aboutLayout" data-slot="legal-layout">
        <aside className="aboutPhotoCol" aria-label="Document summary">
          <dl className="quickFactsCard">
            <div className="factRow">
              <dt className="factTerm">Document</dt>
              <dd className="factVal">Privacy Policy</dd>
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
              <dt className="factTerm">Jurisdiction</dt>
              <dd className="factVal">Cape Town, ZA</dd>
            </div>
            <div className="factRow">
              <dt className="factTerm">App name</dt>
              <dd className="factVal">Muzi Khuzwayo Studio</dd>
            </div>
          </dl>

          <div className="beliefCard">
            <h2 className="beliefTitle">Plain-English summary</h2>
            <p className="beliefBody">
              This site does not run ad trackers or sell visitor data. OAuth credentials for Muzi
              Khuzwayo Studio are used strictly to publish owner-approved videos and community
              comments to designated YouTube channels.
            </p>
          </div>
        </aside>

        <article className="aboutStoryCol">
          <header className="aboutHeader">
            <h1 className="pageTitle">Privacy Policy</h1>
            <p className="pageLead">
              How Muzi Khuzwayo Studio and this website handle visitor information, local browser
              preferences, and Google / YouTube API authorizations.
            </p>
          </header>

          <div className="storyProse">
            <h2 className="storyHeading">1. Scope and controller</h2>
            <p>
              This Privacy Policy applies to this website, its interactive engineering showcases,
              and <strong>Muzi Khuzwayo Studio</strong> (including the Daily Mission Publisher CLI
              and related creator workflow tools) operated by Muzikayise Khuzwayo in Cape Town,
              South Africa. For privacy questions or data requests, email{' '}
              <a href="mailto:khuzwayomuzikayise@gmail.com" className="legalInlineLink">
                khuzwayomuzikayise@gmail.com
              </a>
              .
            </p>

            <h2 className="storyHeading">2. Website browsing and local storage</h2>
            <p>
              You can browse every page and project showcase on this site without creating an
              account. Your browser stores two interface preferences in{' '}
              <kbd className="routeKeycap">localStorage</kbd> — your chosen color theme and sidebar
              state — which never leave your device. Standard hosting logs (IP address, request path,
              user agent, and timestamp) are processed by Google Cloud / Firebase App Hosting solely
              for security, uptime, and abuse prevention.
            </p>

            <h2 className="storyHeading">3. Google OAuth and YouTube API Services</h2>
            <p>
              Muzi Khuzwayo Studio uses Google OAuth 2.0 and the{' '}
              <strong>YouTube Data API v3</strong> so authenticated channel owners can verify
              channel identity, upload video episodes and Shorts, schedule publication times, and
              post top-level community debate comments on their own YouTube channels.
            </p>
            <p>When you explicitly grant Google OAuth consent, the application accesses only:</p>
            <ul className="cleanBulletList">
              <li className="cleanBulletRow">
                <span className="bulletDot" aria-hidden="true" />
                <span>
                  <strong>Channel identity metadata</strong> (channel ID, title, and public
                  statistics via <kbd className="routeKeycap">youtube.readonly</kbd> /{' '}
                  <kbd className="routeKeycap">youtube</kbd>) to verify that uploads target the
                  intended channel before transferring media.
                </span>
              </li>
              <li className="cleanBulletRow">
                <span className="bulletDot" aria-hidden="true" />
                <span>
                  <strong>Video upload and scheduling permissions</strong> (
                  <kbd className="routeKeycap">youtube.upload</kbd>) to upload owner-approved video
                  files, titles, descriptions, tags, and scheduled publish timestamps.
                </span>
              </li>
              <li className="cleanBulletRow">
                <span className="bulletDot" aria-hidden="true" />
                <span>
                  <strong>Channel comment management</strong> (
                  <kbd className="routeKeycap">youtube.force-ssl</kbd>) solely to post the episode
                  owner&apos;s companion community prompt on newly uploaded videos.
                </span>
              </li>
            </ul>

            <h2 className="storyHeading">4. Google API Services Limited Use commitment</h2>
            <p>
              Muzi Khuzwayo Studio&apos;s use and transfer to any other app of information received
              from Google APIs adheres to the{' '}
              <a
                href="https://developers.google.com/terms/api-services-user-data-policy"
                target="_blank"
                rel="noopener noreferrer"
                className="legalInlineLink"
              >
                Google API Services User Data Policy
              </a>
              , including the Limited Use requirements. Specifically:
            </p>
            <ul className="cleanBulletList">
              <li className="cleanBulletRow">
                <span className="bulletDot" aria-hidden="true" />
                <span>
                  Google user data is never sold, rented, or shared with advertisers, data brokers,
                  or unrelated third parties.
                </span>
              </li>
              <li className="cleanBulletRow">
                <span className="bulletDot" aria-hidden="true" />
                <span>
                  Google user data is never used to train, fine-tune, or improve generalized
                  artificial intelligence or machine learning models.
                </span>
              </li>
              <li className="cleanBulletRow">
                <span className="bulletDot" aria-hidden="true" />
                <span>
                  OAuth refresh tokens are stored locally on the authorized operator&apos;s machine
                  with restricted user-level file permissions and transmitted only to Google&apos;s
                  official OAuth and YouTube API endpoints over TLS.
                </span>
              </li>
            </ul>

            <h2 className="storyHeading">5. Third-party policies</h2>
            <p>
              Because Muzi Khuzwayo Studio interacts with YouTube API Services and embeds or links
              to public YouTube videos, usage is also governed by the{' '}
              <a
                href="https://policies.google.com/privacy"
                target="_blank"
                rel="noopener noreferrer"
                className="legalInlineLink"
              >
                Google Privacy Policy
              </a>{' '}
              and the{' '}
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

            <h2 className="storyHeading">6. Revoking access and data deletion</h2>
            <p>
              You can revoke Muzi Khuzwayo Studio&apos;s access to your Google account at any time
              from your{' '}
              <a
                href="https://myaccount.google.com/permissions"
                target="_blank"
                rel="noopener noreferrer"
                className="legalInlineLink"
              >
                Google Account Security Permissions page
              </a>
              . You may also request immediate deletion of any stored OAuth tokens or publishing
              logs by emailing{' '}
              <a href="mailto:khuzwayomuzikayise@gmail.com" className="legalInlineLink">
                khuzwayomuzikayise@gmail.com
              </a>
              ; confirmed requests are completed within 7 days.
            </p>

            <h2 className="storyHeading">7. Updates to this policy</h2>
            <p>
              Material updates to how data or API scopes are handled will be posted on this page
              with a revised effective date in the summary panel.
            </p>
          </div>

          <div className="aboutFooterActions">
            <a href="mailto:khuzwayomuzikayise@gmail.com" className="primaryActionBtn">
              <Mail size={16} strokeWidth={1.5} aria-hidden="true" />
              <span>Contact privacy support</span>
            </a>
            <Link href="/terms" className="secondaryActionBtn">
              <span>Read Terms of Service</span>
              <ArrowUpRight size={15} strokeWidth={1.5} aria-hidden="true" />
            </Link>
          </div>
        </article>
      </div>
    </div>
  );
}
