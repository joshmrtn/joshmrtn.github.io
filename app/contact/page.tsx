import type { Metadata } from 'next';
import ContactForm from '@/app/contact/contact-form';
import { contactFormEnabled } from '@/lib/contact-form';
import { LINKEDIN_URL } from '@/lib/links';

export const metadata: Metadata = {
  title: 'Contact',
};

export default function Page() {
  return (
    <main className="m-2 grow">
      <h1 className="mb-4 text-xl">Contact Me</h1>
      <div className="flex flex-col gap-1">
        <p>Drop me a line and get in touch!</p>
        {!contactFormEnabled && (
          <div
            className="relative rounded border border-red-400 bg-red-100 px-4
              py-3 text-red-700"
          >
            <strong className="font-bold">Note:</strong>
            <p className="block">
              The contact form isn't working yet, so it's turned off for now.
              This site is under construction.
            </p>
            <p>
              For now, you can{' '}
              <a href={LINKEDIN_URL} className="underline">
                contact me on LinkedIn
              </a>
              .
            </p>
          </div>
        )}
        <noscript>
          <p>
            The contact form needs JavaScript. Without it, you can{' '}
            <a href={LINKEDIN_URL} className="underline">
              message me on LinkedIn
            </a>
            .
          </p>
        </noscript>
        <ContactForm />
      </div>
    </main>
  );
}
