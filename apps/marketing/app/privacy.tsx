import type { GenerateMetadataFunction } from 'expo-router/server';
import { Footer } from '../components/Footer';
import { Glyph, Tile } from '../components/Glyph';
import { Nav } from '../components/Nav';
import {
  Inset,
  InsetItem,
  PolicySection,
  type Section,
} from '../components/PolicySection';

const DEVICE: Section = {
  id: 'device',
  label: 'What stays on your device',
  glyph: 'phone_iphone',
  tint: 'gray',
};
const SYNC: Section = {
  id: 'sync',
  label: 'Optional sync',
  glyph: 'cloud',
  tint: 'sky',
};
const COLLECT: Section = {
  id: 'collect',
  label: 'What we do collect',
  glyph: 'monitoring',
  tint: 'orange',
};
const DONT_COLLECT: Section = {
  id: 'dont-collect',
  label: "What we don't collect",
  glyph: 'block',
  tint: 'pink',
};
const THIRD_PARTIES: Section = {
  id: 'third-parties',
  label: 'Third parties',
  glyph: 'handshake',
  tint: 'lilac',
};
const RIGHTS: Section = {
  id: 'rights',
  label: 'Your rights',
  glyph: 'verified_user',
  tint: 'green',
};
const KIDS: Section = {
  id: 'kids',
  label: 'Kids',
  glyph: 'child_care',
  tint: 'yellow',
};
const CHANGES: Section = {
  id: 'changes',
  label: 'Changes to this policy',
  glyph: 'update',
  tint: 'blue',
};
const CONTACT: Section = {
  id: 'contact',
  label: 'Contact',
  glyph: 'chat_bubble',
  tint: 'teal',
};

const SECTIONS = [
  DEVICE,
  SYNC,
  COLLECT,
  DONT_COLLECT,
  THIRD_PARTIES,
  RIGHTS,
  KIDS,
  CHANGES,
  CONTACT,
];

const NOT_COLLECTED = [
  'The names, contents, or schedules of your tasks.',
  'Your location. Cadence never asks for it.',
  'Your contacts, photos, calendar, or any other system data.',
  'Your name, email, or phone number. There is no account to create.',
  "Advertising identifiers. We don't show ads and don't sell data to anyone who does.",
];

const IN_SHORT = ['No account', 'No ads', 'No tracking'];

const APPLE_PRIVACY_URL = 'https://www.apple.com/legal/privacy/';

export const generateMetadata: GenerateMetadataFunction = () => ({
  title: 'Privacy · Cadence',
  description:
    "Cadence privacy policy. What we collect, what we don't, and where your data lives.",
});

export default function Privacy() {
  return (
    <div className="site">
      <Nav />

      <section id="top" className="page-hero">
        <div className="card intro">
          <span className="eyebrow">Privacy policy</span>
          <h1>The short version.</h1>
          <p className="lede">
            Cadence stores your tasks on your device, and, only if you turn on
            sync, in your own iCloud or Google Drive. We collect anonymous crash
            and performance data so the app keeps working. Nothing that
            identifies you.
          </p>
        </div>
        <div className="card hero-aside tldr">
          <div className="tldr-head">
            <Tile glyph="lock" tint="blue" size={40} />
            <h2 className="aside-title">TL;DR</h2>
          </div>
          <p className="tldr-body">
            Your tasks never reach us. They stay on your phone, or in your own
            iCloud or Google Drive if you turn on sync. We see anonymous crash
            reports and performance metrics. No account, no ads, no tracking.
          </p>
          <ul className="tldr-chips" aria-label="In short">
            {IN_SHORT.map(item => (
              <li key={item}>
                <Glyph name="check_circle" />
                {item}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <div className="policy-layout">
        <nav className="card toc hide-sm" aria-label="On this page">
          <span className="card-label">On this page</span>
          <ol>
            {SECTIONS.map(section => (
              <li key={section.id}>
                <a href={`#${section.id}`}>
                  <Tile glyph={section.glyph} tint={section.tint} size={28} />
                  {section.label}
                </a>
              </li>
            ))}
          </ol>
        </nav>

        <main className="policy-main">
          <PolicySection section={DEVICE}>
            <p>
              Everything you create in Cadence, your tasks, their schedules, the
              history of when you ticked them off, your streaks, your settings,
              lives in local storage on your phone. We don&apos;t have a server
              that holds a copy. If you delete the app and sync is off,
              it&apos;s gone.
            </p>
          </PolicySection>

          <PolicySection section={SYNC}>
            <p>
              Sync is off unless you turn it on, during setup or in{' '}
              <strong>Settings</strong>. When it is on, Cadence keeps a copy of
              your tasks, their schedules and completion history, and your
              to-dos in your own cloud storage, so your other devices stay up to
              date:
            </p>
            <Inset>
              <InsetItem glyph="phone_iphone" tint="gray">
                <strong>iPhone:</strong> in Cadence&apos;s private folder in
                your iCloud account, under{' '}
                <a
                  href={APPLE_PRIVACY_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Apple&apos;s privacy policy
                </a>
                .
              </InsetItem>
              <InsetItem glyph="phone_android" tint="green">
                <strong>Android:</strong> in a hidden app folder in your Google
                Drive, after you sign in with Google. Cadence asks only for
                access to that folder, not to your other files. Google&apos;s{' '}
                <a
                  href="https://policies.google.com/privacy"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  privacy policy
                </a>{' '}
                applies.
              </InsetItem>
            </Inset>
            <p>
              The copy goes straight from your phone to your account. It never
              passes through a Cadence server, and we can&apos;t read it. Your
              settings are not synced. Turning sync off stops it and signs
              Cadence out of Google on Android. To remove the copy, delete
              Cadence&apos;s data in your iCloud or Google Drive storage
              settings.
            </p>
          </PolicySection>

          <PolicySection section={COLLECT}>
            <p>
              Cadence sends us two kinds of anonymous data so we can keep the
              app stable and improve it:
            </p>
            <Inset>
              <InsetItem glyph="bug_report" tint="orange">
                <strong>Crash reports.</strong> If the app crashes, we get a
                stack trace showing what went wrong and the device model &amp;
                OS version. Nothing about <em>what</em> you were doing, just{' '}
                <em>where</em> the code broke.
              </InsetItem>
              <InsetItem glyph="speed" tint="blue">
                <strong>Performance metrics.</strong> Aggregate numbers like app
                launch time and session length. These tell us if a recent update
                made the app slower.
              </InsetItem>
            </Inset>
            <p>
              Both streams are anonymized before they leave your phone. We
              cannot tie a crash report back to an individual user, a specific
              task, or an email address. There is no user ID.
            </p>
          </PolicySection>

          <PolicySection section={DONT_COLLECT}>
            <ul className="not-collected">
              {NOT_COLLECTED.map(item => (
                <li key={item}>
                  <Glyph name="cancel" />
                  {item}
                </li>
              ))}
            </ul>
          </PolicySection>

          <PolicySection section={THIRD_PARTIES}>
            <p>
              The anonymous crash and performance data is processed by our
              analytics provider. We&apos;ve picked one that doesn&apos;t build
              ad profiles and doesn&apos;t correlate across apps. We don&apos;t
              share data with anyone else.
            </p>
            <p>
              When you download Cadence from the App Store, Apple collects their
              own metrics (downloads, crash rollups, etc.) under{' '}
              <a
                href={APPLE_PRIVACY_URL}
                target="_blank"
                rel="noopener noreferrer"
              >
                Apple&apos;s privacy policy
              </a>
              . That&apos;s outside our control.
            </p>
          </PolicySection>

          <PolicySection section={RIGHTS}>
            <p>
              Because we don&apos;t store any personally identifiable
              information, there&apos;s nothing to hand over, correct, or delete
              on our side. Deleting the app deletes your tasks on that device. A
              synced copy stays in your iCloud or Google Drive until you delete
              it there.
            </p>
          </PolicySection>

          <PolicySection section={KIDS}>
            <p>
              Cadence is a general-audience productivity app. We don&apos;t
              knowingly collect information from anyone, including kids under
              13.
            </p>
          </PolicySection>

          <PolicySection section={CHANGES}>
            <p>
              If we ever change what Cadence collects, we&apos;ll update this
              page and call it out in the app&apos;s release notes before it
              ships. The optional sync described above is the latest change. We
              won&apos;t change the defaults on you silently.
            </p>
          </PolicySection>

          <PolicySection section={CONTACT} contact>
            <p>
              Questions or concerns about this policy? Open Cadence, go to{' '}
              <strong>Settings</strong>, and tap{' '}
              <strong>Feedback &amp; feature requests</strong>.
            </p>
          </PolicySection>

          <p className="updated">Last updated: October 2026.</p>
        </main>
      </div>

      <Footer current="privacy" />
    </div>
  );
}
