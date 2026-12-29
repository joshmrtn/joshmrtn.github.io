'use client';

import Link from 'next/link';
import { useEffect, useRef, useState, type SubmitEvent } from 'react';
import Turnstile, { resetTurnstile } from '@/app/ui/turnstile';
import { contactForm, contactFormEnabled } from '@/lib/contact-form';
import { LINKEDIN_URL } from '@/lib/links';
import {
  LIMITS,
  sendContact,
  type Field,
  type FieldErrors,
  type SendResult,
} from '@/lib/send-contact';

type Status = { kind: 'idle' } | { kind: 'sending' } | SendResult;

const FAILURE_MESSAGES: Record<string, string> = {
  turnstile_failed:
    "The spam check didn't go through. Wait for it to finish, then try again.",
  rate_limited:
    'Too many tries in a short time. Wait a minute, then try again.',
  delivery_failed: "Your message couldn't be delivered. Please try again.",
};
const UNKNOWN_FAILURE =
  'Something went wrong, so your message may not have been sent. Check your connection, then try again.';

const FIELD_MESSAGES: Record<Field, Record<string, string>> = {
  name: {
    required: 'Enter your name.',
    too_long: `Use ${LIMITS.name} characters or fewer.`,
  },
  email: {
    required: 'Enter your email address.',
    too_long: `Use ${LIMITS.email} characters or fewer.`,
    invalid: 'Enter a full email address, like name@example.com.',
  },
  message: {
    required: 'Enter a message.',
    too_long: `Use ${LIMITS.message} characters or fewer.`,
  },
};

/**
 * Sends the form with fetch and shows the result in the page. If this script
 * doesn't load, the browser posts the form itself, and form-relay redirects to
 * /contact/thanks or #form-error.
 */
export default function ContactForm() {
  const formRef = useRef<HTMLFormElement>(null);
  const [status, setStatus] = useState<Status>({ kind: 'idle' });
  const errors: FieldErrors = status.kind === 'invalid' ? status.errors : {};

  useEffect(() => {
    if (status.kind !== 'invalid') return;
    formRef.current
      ?.querySelector<HTMLElement>('[aria-invalid="true"]')
      ?.focus();
  }, [status]);

  async function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status.kind === 'sending') return;

    const form = event.currentTarget;
    setStatus({ kind: 'sending' });
    const result = await sendContact(contactForm.endpoint, new FormData(form));

    // A token works once, and a failed try may have used it up. Not when it was
    // rate limited, though: form-relay checks that before the token.
    if (result.kind === 'failed' && result.error !== 'rate_limited') {
      resetTurnstile(form);
    }
    setStatus(result);
  }

  if (status.kind === 'sent') return <SentMessage />;

  return (
    <>
      {/* form-relay redirects failed plain form posts to #form-error. It's
          removed on the first try from here, which shows its own errors. */}
      {status.kind === 'idle' && (
        <div
          id="form-error"
          tabIndex={-1}
          className="hidden rounded border border-red-400 bg-red-100 px-4 py-3
            text-red-700 target:block"
        >
          <strong className="font-bold">Your message wasn't sent.</strong>
          <p>
            Something went wrong. Please try again, or <LinkedInLink />.
          </p>
        </div>
      )}
      <form
        ref={formRef}
        method="post"
        action={contactFormEnabled ? contactForm.endpoint : undefined}
        onSubmit={handleSubmit}
        className="flex flex-col gap-3 rounded border border-gray-400 px-1 py-3
          shadow-md inset-shadow-sm shadow-gray-500 inset-shadow-indigo-500"
      >
        <h2>Let's get in touch</h2>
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
              maxLength={LIMITS.name}
              placeholder="e.g., Josh Martin"
              className="border shadow"
              {...errorProps('name', errors)}
            />
            <FieldError field="name" errors={errors} />
          </div>
          <div className="flex flex-col gap-1">
            <label htmlFor="email">Email</label>
            <input
              type="email"
              name="email"
              id="email"
              autoComplete="email"
              required
              maxLength={LIMITS.email}
              placeholder="e.g., coolemail@example.com"
              className="border border-gray-500"
              {...errorProps('email', errors)}
            />
            <FieldError field="email" errors={errors} />
          </div>
          <div className="flex flex-col gap-1">
            <label htmlFor="message">Message</label>
            <textarea
              name="message"
              id="message"
              required
              maxLength={LIMITS.message}
              className="border border-gray-500"
              {...errorProps('message', errors)}
            ></textarea>
            <FieldError field="message" errors={errors} />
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
          {/* Always in the page, so screen readers announce what's added. */}
          <div role="alert">
            {status.kind === 'failed' && (
              <p
                className="rounded border border-red-400 bg-red-100 px-4 py-3
                  text-red-700"
              >
                {FAILURE_MESSAGES[status.error] ?? UNKNOWN_FAILURE} You can also{' '}
                <LinkedInLink />.
              </p>
            )}
          </div>
          <Link href="/privacy" className="mr-auto underline">
            See how I handle your information
          </Link>
          {/* aria-disabled, because disabling the button would lose focus. */}
          <button
            type="submit"
            aria-disabled={status.kind === 'sending'}
            className="rounded bg-blue-500 px-4 py-2 font-bold text-white
              hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50
              aria-disabled:cursor-not-allowed aria-disabled:opacity-50"
          >
            {status.kind === 'sending' ? 'Sending…' : 'Send Message'}
          </button>
        </fieldset>
      </form>
    </>
  );
}

function errorProps(field: Field, errors: FieldErrors) {
  return errors[field]
    ? { 'aria-invalid': true, 'aria-describedby': `${field}-error` }
    : {};
}

function FieldError({ field, errors }: { field: Field; errors: FieldErrors }) {
  const code = errors[field];
  if (!code) return null;
  return (
    <p
      id={`${field}-error`}
      className="rounded border border-red-400 bg-red-100 px-2 py-1
        text-red-700"
    >
      {FIELD_MESSAGES[field][code] ?? 'Check this field.'}
    </p>
  );
}

function LinkedInLink() {
  return (
    <a href={LINKEDIN_URL} className="underline">
      message me on LinkedIn
    </a>
  );
}

/** Takes focus, because the button that had it is gone. */
function SentMessage() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => ref.current?.focus(), []);

  return (
    <div ref={ref} tabIndex={-1}>
      <h2 className="text-lg">Thank you!</h2>
      <p>Your message was sent. I'll get back to you as soon as I can.</p>
    </div>
  );
}
