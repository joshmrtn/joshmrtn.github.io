import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Thank you',
  robots: { index: false },
};

/** Where form-relay sends visitors after a plain (no fetch) form post. */
export default function Page() {
  return (
    <main className="m-2 grow">
      <h1 className="mb-4 text-xl">Thank you!</h1>
      <p>Your message was sent. I'll get back to you as soon as I can.</p>
      <Link href="/" className="mt-4 inline-block underline">
        Back to the home page
      </Link>
    </main>
  );
}
