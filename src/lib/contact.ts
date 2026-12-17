/**
 * Contact form: validation and submission.
 *
 * The site is a static export, so there is no server route. Submissions go to
 * the endpoint in NEXT_PUBLIC_CONTACT_ENDPOINT (the existing Google Apps Script
 * web app). Unlike the previous site, the request is NOT sent with
 * `mode: "no-cors"`: we read the response so a failed send shows an error
 * instead of a false success. Without an endpoint, we fall back to mailto.
 */

export interface ContactInput {
  readonly name: string;
  readonly email: string;
  readonly organisation: string;
  readonly subject: string;
  readonly message: string;
  readonly consent: boolean;
  /** Honeypot: humans never see or fill it. */
  readonly website: string;
}

export type ContactField = "name" | "email" | "message" | "consent";

export type ValidationResult =
  | { readonly ok: true; readonly value: ContactInput }
  | { readonly ok: false; readonly errors: Readonly<Partial<Record<ContactField, string>>> };

export const CONTACT_LIMITS = {
  nameMax: 120,
  emailMax: 254,
  organisationMax: 160,
  messageMin: 10,
  messageMax: 4000,
} as const;

export const VALIDATION_MESSAGES = {
  name: "Merci d’indiquer votre nom.",
  email: "Merci d’indiquer une adresse e-mail valide.",
  message: `Merci de décrire votre besoin (au moins ${CONTACT_LIMITS.messageMin} caractères).`,
  consent: "Merci d’accepter l’utilisation de vos informations pour traiter votre demande.",
} as const;

// Pragmatic check: one @, no spaces, a dot in the domain. The server validates again.
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/** Trims every text field and validates the payload. Pure: no I/O. */
export function validateContact(raw: ContactInput): ValidationResult {
  const value: ContactInput = {
    name: raw.name.trim().slice(0, CONTACT_LIMITS.nameMax),
    email: raw.email.trim().slice(0, CONTACT_LIMITS.emailMax),
    organisation: raw.organisation.trim().slice(0, CONTACT_LIMITS.organisationMax),
    subject: raw.subject.trim(),
    message: raw.message.trim().slice(0, CONTACT_LIMITS.messageMax),
    consent: raw.consent,
    website: raw.website.trim(),
  };

  const errors: Partial<Record<ContactField, string>> = {};
  if (value.name.length === 0) errors.name = VALIDATION_MESSAGES.name;
  if (!EMAIL_PATTERN.test(value.email)) errors.email = VALIDATION_MESSAGES.email;
  if (value.message.length < CONTACT_LIMITS.messageMin) errors.message = VALIDATION_MESSAGES.message;
  if (!value.consent) errors.consent = VALIDATION_MESSAGES.consent;

  return Object.keys(errors).length === 0 ? { ok: true, value } : { ok: false, errors };
}

/** True when the hidden honeypot was filled: treat as a bot and send nothing. */
export function isLikelyBot(input: ContactInput): boolean {
  return input.website.length > 0;
}

/**
 * URL-encoded body with the exact field names the previous site's form sent
 * (nom, email, organisation, sujet, message, consentement), so the existing
 * Apps Script keeps working unchanged. "on" is the browser default for a
 * checked checkbox without a value attribute.
 */
export function toFormBody(input: ContactInput): URLSearchParams {
  return new URLSearchParams({
    nom: input.name,
    email: input.email,
    organisation: input.organisation,
    sujet: input.subject,
    message: input.message,
    consentement: "on",
  });
}

/** Builds a mailto: link carrying the request, used when no endpoint is configured. */
export function toMailto(input: ContactInput, to: string): string {
  const lines = [
    `Nom : ${input.name}`,
    `E-mail : ${input.email}`,
    input.organisation ? `Organisation : ${input.organisation}` : "",
    input.subject ? `Sujet : ${input.subject}` : "",
    "",
    input.message,
  ].filter((line, index) => line !== "" || index === 4);
  const params = new URLSearchParams({ subject: "Demande depuis le site", body: lines.join("\n") });
  // URLSearchParams encodes spaces as "+", which mail clients show literally.
  return `mailto:${to}?${params.toString().replace(/\+/g, "%20")}`;
}

export type SubmitOutcome = "sent" | "mailto" | "failed";

export interface SubmitDeps {
  readonly endpoint: string | undefined;
  readonly fetchFn: typeof fetch;
  readonly openMailto: (href: string) => void;
  readonly to: string;
  readonly timeoutMs?: number;
}

/**
 * Sends a validated request. Never throws: network errors, timeouts and
 * non-2xx responses all resolve to "failed" so the UI can show the fallback.
 */
export async function submitContact(input: ContactInput, deps: SubmitDeps): Promise<SubmitOutcome> {
  if (isLikelyBot(input)) return "sent";

  if (!deps.endpoint) {
    deps.openMailto(toMailto(input, deps.to));
    return "mailto";
  }

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), deps.timeoutMs ?? 15000);
  try {
    const response = await deps.fetchFn(deps.endpoint, {
      method: "POST",
      body: toFormBody(input),
      signal: controller.signal,
    });
    return response.ok ? "sent" : "failed";
  } catch (error: unknown) {
    console.error("Contact form submission failed", error);
    return "failed";
  } finally {
    clearTimeout(timer);
  }
}
