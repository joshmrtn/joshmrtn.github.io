/** The longest values form-relay accepts. */
export const LIMITS = { name: 100, email: 254, message: 5000 } as const;

export type Field = keyof typeof LIMITS;
export type FieldErrors = Partial<Record<Field, string>>;

/** `error` is form-relay's code, or `unknown` if there was no usable answer. */
export type SendResult =
  | { kind: 'sent' }
  | { kind: 'invalid'; errors: FieldErrors }
  | { kind: 'failed'; error: string };

const TIMEOUT_MS = 30_000;

export async function sendContact(
  endpoint: string,
  form: FormData
): Promise<SendResult> {
  try {
    // Any other header, including Content-Type, would trigger a CORS preflight
    // request, which form-relay doesn't support.
    const res = await fetch(endpoint, {
      method: 'POST',
      headers: { Accept: 'application/json' },
      body: form,
      signal: AbortSignal.timeout(TIMEOUT_MS),
    });
    const body = await res.json();

    if (body.ok === true) return { kind: 'sent' };
    if (body.errors) return { kind: 'invalid', errors: body.errors };
    return { kind: 'failed', error: body.error ?? 'unknown' };
  } catch {
    return { kind: 'failed', error: 'unknown' };
  }
}
