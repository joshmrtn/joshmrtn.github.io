'use client';

import { useEffect, useRef } from 'react';
import { useTheme } from 'next-themes';

interface TurnstileApi {
  render: (
    container: HTMLElement,
    options: { sitekey: string; size: string; theme: string }
  ) => string | undefined;
  remove: (container: HTMLElement) => void;
  reset: (container: HTMLElement) => void;
}

declare global {
  interface Window {
    turnstile?: TurnstileApi;
  }
}

/** Gets a new token for the widget in this form, because each works once. */
export function resetTurnstile(form: HTMLFormElement) {
  const container = form.querySelector<HTMLElement>('.cf-turnstile');
  // Resetting throws if there's no widget, such as when Turnstile is blocked.
  if (container?.hasChildNodes()) window.turnstile?.reset(container);
}

/**
 * Cloudflare's spam check. It adds its token to the form around it.
 *
 * The script and container are in the static HTML, so Turnstile fills the
 * container by itself even if the site's own scripts don't load. It only looks
 * for containers once, so the effect renders the widget after that: when
 * someone navigates here from another page, or changes the theme.
 */
export default function Turnstile({ siteKey }: { siteKey: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const { resolvedTheme } = useTheme();

  useEffect(() => {
    const container = ref.current;
    if (!container || !resolvedTheme) return;

    // Used if Turnstile hasn't looked for containers yet.
    container.dataset.theme = resolvedTheme;

    if (window.turnstile) {
      // An existing widget may have the wrong theme, which can't be changed.
      if (container.hasChildNodes()) window.turnstile.remove(container);
      window.turnstile.render(container, {
        sitekey: siteKey,
        size: 'flexible',
        theme: resolvedTheme,
      });
    }

    return () => {
      if (container.hasChildNodes()) window.turnstile?.remove(container);
    };
  }, [siteKey, resolvedTheme]);

  return (
    <>
      <script
        async
        src="https://challenges.cloudflare.com/turnstile/v0/api.js"
      />
      {/* Turnstile may fill this before React starts, so React must not
          expect it to be empty. */}
      <div
        ref={ref}
        className="cf-turnstile"
        data-sitekey={siteKey}
        data-size="flexible"
        suppressHydrationWarning
        dangerouslySetInnerHTML={{ __html: '' }}
      />
    </>
  );
}
