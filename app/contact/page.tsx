import type { Metadata } from 'next';
import ContactForm from '@/app/contact/contact-form';
import { CONTACT_EMAIL } from '@/lib/links';

export const metadata: Metadata = {
  title: 'Contact',
};

export default function Page() {
  return (
    <main className="m-2 grow">
      <h1 className="mb-4 text-xl">Contact Me</h1>
      <div className="flex flex-col gap-1">
        <p>Drop me a line and get in touch!</p>
        <noscript>
          {/* The spam check can't run, so don't let people write a message.
              The message below gives the email address instead. */}
          <style>{'#contact-form, #email-option { display: none; }'}</style>
          <p>
            The contact form needs JavaScript. You can reach me at{' '}
            <a href={`mailto:${CONTACT_EMAIL}`} className="underline">
              {CONTACT_EMAIL}
            </a>
            .
          </p>
        </noscript>
        <ContactForm />
      </div>
    </main>
  );
}
