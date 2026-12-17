"use client";

import { ArrowUpRight, CheckCircle, WarningCircle } from "@phosphor-icons/react";
import { useState, type FormEvent } from "react";
import { CONTACT, CONTACT_EMAIL } from "@/content/site";
import {
  CONTACT_LIMITS,
  submitContact,
  validateContact,
  type ContactField,
  type ContactInput,
  type SubmitOutcome,
} from "@/lib/contact";

type FormStatus = "idle" | "sending" | SubmitOutcome;

const ENDPOINT = process.env.NEXT_PUBLIC_CONTACT_ENDPOINT;

/** Visual order of validated fields, and their form control names. */
const FIELD_ORDER: readonly ContactField[] = ["name", "email", "message", "consent"];
const FIELD_NAMES: Record<ContactField, string> = { name: "nom", email: "email", message: "message", consent: "consentement" };

const fieldClass =
  "w-full rounded-[14px] bg-white px-4 py-3 text-[15px] text-ink ring-1 ring-line-strong placeholder:text-[#6b7a88] transition-shadow focus:outline-none focus:ring-2 focus:ring-teal aria-[invalid=true]:ring-2 aria-[invalid=true]:ring-[#c2364e]";
const labelClass = "text-[14px] font-medium text-ink";
const errorClass = "text-[13px] text-[#a52a40]";

function readForm(form: HTMLFormElement): ContactInput {
  const data = new FormData(form);
  const text = (key: string): string => {
    const value = data.get(key);
    return typeof value === "string" ? value : "";
  };
  return {
    name: text("nom"),
    email: text("email"),
    organisation: text("organisation"),
    subject: text("sujet"),
    message: text("message"),
    consent: data.get("consentement") !== null,
    website: text("website"),
  };
}

/** Contact form: labels above inputs, inline errors, honest success and failure states. */
export function ContactForm() {
  const [status, setStatus] = useState<FormStatus>("idle");
  const [errors, setErrors] = useState<Partial<Record<ContactField, string>>>({});

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const result = validateContact(readForm(form));
    if (!result.ok) {
      setErrors(result.errors);
      const firstField = FIELD_ORDER.find((field) => result.errors[field]);
      if (firstField) form.querySelector<HTMLElement>(`[name='${FIELD_NAMES[firstField]}']`)?.focus();
      return;
    }
    setErrors({});
    setStatus("sending");
    const outcome = await submitContact(result.value, {
      endpoint: ENDPOINT,
      // Wrapped: calling an unbound window.fetch as deps.fetchFn() throws "Illegal invocation".
      fetchFn: (input, init) => fetch(input, init),
      openMailto: (href) => window.location.assign(href),
      to: CONTACT_EMAIL,
    });
    setStatus(outcome);
    if (outcome === "sent") form.reset();
  }

  if (status === "sent") {
    return (
      <div role="status" className="flex min-h-[420px] flex-col items-start justify-center gap-4 rounded-[24px] bg-white p-8">
        <CheckCircle size={36} weight="duotone" className="text-ok" aria-hidden="true" />
        <p className="text-[20px] font-semibold tracking-[-0.02em] text-ink">{CONTACT.success}</p>
      </div>
    );
  }

  const isSending = status === "sending";

  return (
    <form noValidate onSubmit={handleSubmit} className="grid gap-5 rounded-[24px] bg-white p-6 sm:p-8" aria-describedby="form-status">
      <div className="grid gap-5 sm:grid-cols-2">
        <div className="grid gap-2">
          <label htmlFor="nom" className={labelClass}>Nom *</label>
          <input id="nom" name="nom" autoComplete="name" required maxLength={CONTACT_LIMITS.nameMax} aria-invalid={Boolean(errors.name)} aria-describedby={errors.name ? "nom-error" : undefined} className={fieldClass} />
          {errors.name ? <p id="nom-error" className={errorClass}>{errors.name}</p> : null}
        </div>
        <div className="grid gap-2">
          <label htmlFor="email" className={labelClass}>E-mail professionnel *</label>
          <input id="email" name="email" type="email" autoComplete="email" required maxLength={CONTACT_LIMITS.emailMax} aria-invalid={Boolean(errors.email)} aria-describedby={errors.email ? "email-error" : undefined} className={fieldClass} />
          {errors.email ? <p id="email-error" className={errorClass}>{errors.email}</p> : null}
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div className="grid gap-2">
          <label htmlFor="organisation" className={labelClass}>Organisation <span className="font-normal text-muted">(facultatif)</span></label>
          <input id="organisation" name="organisation" autoComplete="organization" maxLength={CONTACT_LIMITS.organisationMax} className={fieldClass} />
        </div>
        <div className="grid gap-2">
          <label htmlFor="sujet" className={labelClass}>Sujet</label>
          <select id="sujet" name="sujet" defaultValue={CONTACT.subjects[0]} className={`${fieldClass} appearance-none bg-[url('data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 width=%2212%22 height=%2212%22 viewBox=%220 0 256 256%22><path fill=%22%23081a2b%22 d=%22M213.66 101.66l-80 80a8 8 0 0 1-11.32 0l-80-80a8 8 0 0 1 11.32-11.32L128 164.69l74.34-74.35a8 8 0 0 1 11.32 11.32Z%22/></svg>')] bg-[length:12px] bg-[right_1rem_center] bg-no-repeat pr-10`}>
            {CONTACT.subjects.map((subject) => (
              <option key={subject} value={subject}>{subject}</option>
            ))}
          </select>
        </div>
      </div>

      <div className="grid gap-2">
        <label htmlFor="message" className={labelClass}>Votre besoin *</label>
        <textarea
          id="message"
          name="message"
          rows={5}
          required
          minLength={CONTACT_LIMITS.messageMin}
          maxLength={CONTACT_LIMITS.messageMax}
          placeholder="Contexte, objectif, outils et données concernés, échéance…"
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? "message-error" : "message-help"}
          className={`${fieldClass} resize-y`}
        />
        {errors.message ? (
          <p id="message-error" className={errorClass}>{errors.message}</p>
        ) : (
          <p id="message-help" className="text-[13px] text-muted">Quelques lignes suffisent.</p>
        )}
      </div>

      {/* Honeypot: hidden from people and assistive tech, bots tend to fill it. */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label htmlFor="website">Site web</label>
        <input id="website" name="website" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="grid gap-2">
        <label className="flex items-start gap-3 text-[14px] leading-relaxed text-ink-2">
          <input
            type="checkbox"
            name="consentement"
            required
            aria-invalid={Boolean(errors.consent)}
            aria-describedby={errors.consent ? "consent-error" : undefined}
            className="mt-1 size-4 shrink-0 accent-[#0d6e7f]"
          />
          <span>{CONTACT.consent} *</span>
        </label>
        {errors.consent ? <p id="consent-error" className={errorClass}>{errors.consent}</p> : null}
      </div>

      <div className="flex flex-wrap items-center gap-4">
        <button
          type="submit"
          disabled={isSending}
          className="group inline-flex h-12 items-center gap-2 whitespace-nowrap rounded-full bg-ink px-6 text-[15px] font-medium text-white transition-[transform,background-color,opacity] hover:bg-navy-2 active:translate-y-px disabled:cursor-wait disabled:opacity-70"
        >
          {isSending ? CONTACT.sending : CONTACT.submit}
          <ArrowUpRight size={16} weight="bold" aria-hidden="true" />
        </button>
        <p id="form-status" role="status" aria-live="polite" className="text-[14px]">
          {status === "failed" ? (
            <span className="inline-flex items-start gap-2 text-[#a52a40]">
              <WarningCircle size={18} weight="bold" className="mt-0.5 shrink-0" aria-hidden="true" />
              {CONTACT.failure}
            </span>
          ) : status === "mailto" ? (
            <span className="text-ink-2">{CONTACT.mailto}</span>
          ) : null}
        </p>
      </div>
    </form>
  );
}
