import Turnstile from '@/app/ui/turnstile';
import { contactForm, contactFormEnabled } from '@/lib/contact-form';
import { LINKEDIN_URL } from '@/lib/links';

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
          </div>
        )}
        {/* form-relay redirects failed plain form posts to #form-error. */}
        <div
          id="form-error"
          tabIndex={-1}
          className="hidden rounded border border-red-400 bg-red-100 px-4 py-3
            text-red-700 target:block"
        >
          <strong className="font-bold">Your message wasn't sent.</strong>
          <p>
            Something went wrong. Please try again, or{' '}
            <a href={LINKEDIN_URL} className="underline">
              message me on LinkedIn
            </a>
            .
          </p>
        </div>
        <noscript>
          <p>
            The contact form needs JavaScript. Without it, you can{' '}
            <a href={LINKEDIN_URL} className="underline">
              message me on LinkedIn
            </a>
            .
          </p>
        </noscript>
        <form
          method="post"
          action={contactFormEnabled ? contactForm.endpoint : undefined}
          className="flex flex-col gap-3 rounded border border-gray-400 px-1
            py-3 shadow-md inset-shadow-sm shadow-gray-500
            inset-shadow-indigo-500"
        >
          <h2>Lets get in touch</h2>
          {/* Disabled until the form has somewhere to send to. */}
          <fieldset
            disabled={!contactFormEnabled}
            className="flex flex-col gap-3"
          >
            <div className="flex flex-col gap-1">
              <label htmlFor="name">Name</label>
              <input
                type="text"
                name="name"
                id="name"
                autoComplete="name"
                required
                maxLength={100}
                placeholder="e.g., Josh Martin"
                className="border shadow"
              />
            </div>
            <div className="flex flex-col gap-1">
              <label htmlFor="email">Email</label>
              <input
                type="email"
                name="email"
                id="email"
                autoComplete="email"
                required
                maxLength={254}
                placeholder="e.g., coolemail@example.com"
                className="border border-gray-500"
              />
            </div>
            <div className="flex flex-col gap-1">
              <label htmlFor="message">Message</label>
              <textarea
                name="message"
                id="message"
                required
                maxLength={5000}
                className="border border-gray-500"
              ></textarea>
            </div>
            {/* Only bots fill this in. form-relay drops the message if they do. */}
            <div aria-hidden="true" className="absolute -left-[9999px]">
              <label htmlFor="website">Leave this empty</label>
              <input
                type="text"
                name="website"
                id="website"
                tabIndex={-1}
                autoComplete="off"
              />
            </div>
            {contactFormEnabled && (
              <Turnstile siteKey={contactForm.turnstileSiteKey} />
            )}
            <button
              type="submit"
              className="rounded bg-blue-500 px-4 py-2 font-bold text-white
                hover:bg-blue-700 disabled:cursor-not-allowed
                disabled:opacity-50"
            >
              Send Message
            </button>
          </fieldset>
        </form>
      </div>
    </main>
  );
}
