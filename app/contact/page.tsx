import type { Metadata } from 'next';
import ContactForm from '@/app/contact/contact-form';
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
        <noscript>
          {/* The spam check can't run, so don't let people write a message. */}
          <style>{'#contact-form { display: none; }'}</style>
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
