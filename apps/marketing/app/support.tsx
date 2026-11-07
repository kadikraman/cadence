import type { GenerateMetadataFunction } from 'expo-router/server';
import { FaqItem } from '../components/FaqItem';
import { Footer } from '../components/Footer';
import { Glyph, Tile } from '../components/Glyph';
import { AppIcon } from '../components/Mark';
import { Nav } from '../components/Nav';
import { PLAY_STORE_URL } from '../components/StoreBadges';

export const generateMetadata: GenerateMetadataFunction = () => ({
  title: 'Support · Cadence',
  description: 'Help, FAQ, and contact for Cadence, the quiet reminder app.',
});

export default function Support() {
  return (
    <div className="site">
      <Nav current="support" />

      <section id="top" className="page-hero">
        <div className="card intro">
          <span className="eyebrow">Support</span>
          <h1>We read everything.</h1>
          <p className="lede">
            Cadence is a small app, made by a small team. The fastest way to
            reach us is through the app itself.
          </p>
        </div>
        <div className="card hero-aside">
          <h2 className="aside-title">Send feedback from the app</h2>
          <ol className="steps">
            <li>
              <AppIcon size={40} />
              <span className="step-text">
                Open <strong>Cadence</strong>
              </span>
              <span className="step-num">1</span>
            </li>
            <li>
              <Tile glyph="settings" tint="gray" size={40} />
              <span className="step-text">
                Go to <strong>Settings</strong>
              </span>
              <span className="step-num">2</span>
            </li>
            <li>
              <Tile glyph="forum" tint="blue" size={40} />
              <span className="step-text">
                Tap <strong>Feedback &amp; feature requests</strong>
              </span>
              <span className="step-num">3</span>
            </li>
          </ol>
          <p className="aside-note">Bugs, questions, ideas, all welcome.</p>
        </div>
      </section>

      <section className="narrow faq-section">
        <h2 className="section-title">Frequently asked</h2>
        <div className="card faq">
          <FaqItem
            question="How do I add the widget to my Home Screen?"
            glyph="widgets"
            tint="blue"
          >
            <p>
              <strong>iOS:</strong> Press and hold the <strong>Cadence</strong>{' '}
              app icon, then pick the widget size you want: small, medium, or
              large.
            </p>
            <p>
              <strong>Android:</strong> Long-press an empty area of your Home
              Screen, tap <strong>Widgets</strong>, find{' '}
              <strong>Cadence</strong> in the list, then long-press the size you
              want (small, medium, or large) and drag it onto the Home Screen.
            </p>
            <p>
              The widget updates automatically as you complete tasks on either
              platform.
            </p>
          </FaqItem>

          <FaqItem
            question="Why don't I get notifications?"
            glyph="notifications_off"
            tint="lilac"
          >
            That&apos;s by design. Cadence is meant to be glanceable, not pushy.
            The widget lives on your Home Screen so you see what&apos;s due
            whenever you unlock your phone. If you really want a notification, a
            reminders or calendar app will serve you better.
          </FaqItem>

          <FaqItem
            question="Can I sync across devices?"
            glyph="sync"
            tint="sky"
            open
          >
            Yes, if you turn it on. Go to{' '}
            <strong>Settings → Sync with iCloud</strong> on iPhone, or{' '}
            <strong>Settings → Sync with Google Drive</strong> on Android. Your
            tasks sync through your own account, never a Cadence server. iCloud
            and Google Drive don&apos;t sync with each other, so to move between
            iPhone and Android, use an export.
          </FaqItem>

          <FaqItem
            question="Can I back up or move my data?"
            glyph="backup"
            tint="teal"
          >
            Yes. Go to <strong>Settings → Export all tasks</strong> to save a
            JSON file of your tasks and history. To load it, use{' '}
            <strong>Settings → Import from file</strong> on the same device or a
            new one, and choose whether to replace or merge your tasks.
          </FaqItem>

          <FaqItem
            question="Does it work on iPad?"
            glyph="tablet_mac"
            tint="gray"
          >
            There&apos;s no native iPad version yet. Cadence runs on iPad in
            iPhone compatibility mode, but we haven&apos;t built a proper iPad
            layout. If there&apos;s a lot of demand for it, we&apos;ll build
            one.
          </FaqItem>

          <FaqItem
            question="How do I get Cadence on Android?"
            glyph="phone_android"
            tint="green"
          >
            Cadence is free on{' '}
            <a href={PLAY_STORE_URL} target="_blank" rel="noreferrer">
              Google Play
            </a>
            .
          </FaqItem>

          <FaqItem question="How much does it cost?" glyph="sell" tint="yellow">
            Cadence is free to download and use. There&apos;s no subscription,
            no paywall, no ads. If we ever add a premium feature, it would be
            optional and one-time.
          </FaqItem>

          <FaqItem
            question="I found a bug. What do I send you?"
            glyph="bug_report"
            tint="orange"
          >
            Submit feedback from inside the app:{' '}
            <strong>Settings → Feedback &amp; feature requests</strong>. Tell us
            what you were doing when it happened, and leave your email if
            you&apos;d like a reply. Even a rough description helps. We&apos;d
            rather hear &ldquo;something weird happened&rdquo; than hear
            nothing.
          </FaqItem>

          <FaqItem
            question="How do I delete my data?"
            glyph="delete"
            tint="pink"
          >
            Delete the app. Since we don&apos;t store your tasks on a server,
            removing Cadence removes your data from the device. If you turned on
            sync, a copy stays in your iCloud or Google Drive until you delete
            Cadence&apos;s data in that account&apos;s storage settings. Crash
            reports and performance metrics are anonymous, so we don&apos;t hold
            any records that identify you.
          </FaqItem>
        </div>
      </section>

      <section className="narrow stuck-section">
        <div className="callout">
          <span className="callout-icon">
            <Glyph name="chat_bubble" />
          </span>
          <div className="callout-text">
            <h2>Still stuck?</h2>
            <p>
              Open Cadence, tap{' '}
              <strong>Settings → Feedback &amp; feature requests</strong>, and
              tell us what&apos;s going on. Real person, no ticket number. Leave
              your email and we&apos;ll reply within a few days.
            </p>
          </div>
        </div>
      </section>

      <Footer current="support" />
    </div>
  );
}
