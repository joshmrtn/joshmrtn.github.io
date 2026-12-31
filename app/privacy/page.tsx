import type { Metadata } from 'next';
import { CONTACT_EMAIL } from '@/lib/links';

export const metadata: Metadata = {
  title: 'Privacy policy',
  description: 'What this site collects, why, and how long it is kept.',
};

export default function Page() {
  return (
    <main className="mx-auto my-2 w-full max-w-6xl grow">
      <div
        className="surface bg-background px-4 py-8 text-foreground shadow-md
          inset-shadow-sm shadow-shadow inset-shadow-highlight sm:rounded
          sm:px-8 sm:py-10"
      >
        <div className="mx-auto flex max-w-prose flex-col gap-8 text-base/8">
          <header className="flex flex-col gap-4">
            <h1 className="text-4xl tracking-tight">Privacy policy</h1>
            <p>
              Last updated: <time dateTime="2026-12-30">December 30, 2026</time>
            </p>
            <p>
              I collect as little as I can. This site doesn't currently use ads
              or analytics, and I don't sell your information.
            </p>
          </header>

          <Section title="When you send me a message">
            <p>
              The contact form asks for your name, email address and message. I
              use them to read your message and reply. The form goes through a
              small service I run on Cloudflare, which passes your message to my
              email inbox at Gmail. The service doesn't keep a copy.
            </p>
            <p>
              If you email me directly, Cloudflare forwards your message to the
              same inbox.
            </p>
          </Section>

          <Section title="How long I keep messages">
            <p>
              I keep messages for about 12 months after we last talk, then
              delete them. If we end up working together, I keep our emails for
              as long as I need them for tax and legal records.
            </p>
          </Section>

          <Section title="Spam protection">
            <p>
              The contact form uses Cloudflare Turnstile to tell people from
              bots. It collects technical details such as your IP address and
              browser type. Cloudflare explains this in its{' '}
              <ExternalLink href="https://www.cloudflare.com/turnstile-privacy-policy/">
                Turnstile privacy addendum
              </ExternalLink>
              .
            </p>
            <p>
              When you send the form, my service also uses your IP address to
              limit how many messages can be sent in a short time. Your IP
              address isn't included in the message I receive.
            </p>
          </Section>

          <Section title="Visiting this site">
            <p>
              GitHub Pages hosts this site, and GitHub logs visitors' IP
              addresses for security. See{' '}
              <ExternalLink href="https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement">
                GitHub's privacy statement
              </ExternalLink>
              .
            </p>
            <p>
              If you pick a light or dark theme, your browser remembers it. That
              setting isn't sent to me.
            </p>
          </Section>

          <Section title="Your choices">
            <p>
              You can ask what I have about you, or ask me to correct or delete
              it. I'll do that unless I'm required to keep it. The best way to
              reach me is{' '}
              <ExternalLink href={`mailto:${CONTACT_EMAIL}`}>
                {CONTACT_EMAIL}
              </ExternalLink>
              .
            </p>
          </Section>

          <Section title="Changes">
            <p>
              If this policy changes, I'll update this page and the date at the
              top.
            </p>
          </Section>
        </div>
      </div>
    </main>
  );
}

function Section({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className="flex flex-col gap-4">
      <h2 className="text-2xl">{title}</h2>
      {children}
    </section>
  );
}

function ExternalLink({
  href,
  children,
}: {
  href: string;
  children: React.ReactNode;
}) {
  return (
    <a href={href} className="underline">
      {children}
    </a>
  );
}
