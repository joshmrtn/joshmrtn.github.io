/** Where the contact form posts to, and the Turnstile widget that goes with it. */
interface ContactFormService {
  endpoint: string;
  turnstileSiteKey: string;
}

const live: ContactFormService = {
  endpoint: 'https://form-relay.joshmrtn.workers.dev/contact',
  turnstileSiteKey: '0x4AAAAAAHBoPyv73-016yna',
};

/** A local form-relay, with Turnstile's public test key that always passes. */
const local: ContactFormService = {
  endpoint: 'http://localhost:8787/contact',
  turnstileSiteKey: '1x00000000000000000000AA',
};

const isDev = process.env.NODE_ENV === 'development';

export const contactForm = isDev ? local : live;

/** Off on the live site until form-relay can deliver messages. */
export const contactFormEnabled = isDev;
