import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import {
  CONTACT_LIMITS,
  isLikelyBot,
  submitContact,
  toFormBody,
  toMailto,
  validateContact,
  type ContactInput,
  type SubmitDeps,
} from "@/lib/contact";

const validInput: ContactInput = {
  name: "Jane Doe",
  email: "jane@example.com",
  organisation: "Acme",
  subject: "Devis",
  message: "Bonjour, je souhaite un devis.",
  consent: true,
  website: "",
};

const withInput = (overrides: Partial<ContactInput>): ContactInput => ({ ...validInput, ...overrides });

describe("validateContact", () => {
  it("accepts a valid payload and trims every text field", () => {
    const result = validateContact(
      withInput({ name: "  Jane  ", email: " jane@example.com ", organisation: " Acme ", subject: " Hi ", message: "  0123456789  " }),
    );
    expect(result).toEqual({
      ok: true,
      value: { ...validInput, name: "Jane", organisation: "Acme", subject: "Hi", message: "0123456789" },
    });
  });

  it("rejects an empty or whitespace-only name", () => {
    for (const name of ["", "   "]) {
      const result = validateContact(withInput({ name }));
      expect(result.ok).toBe(false);
      if (!result.ok) expect(Object.keys(result.errors)).toEqual(["name"]);
    }
  });

  it.each(["a@b", "a b@c.de", "abc.de", "", "a@@b.de", "a@b.c"])("rejects invalid email %j", (email) => {
    const result = validateContact(withInput({ email }));
    expect(result.ok).toBe(false);
    if (!result.ok) expect(result.errors.email).toBeDefined();
  });

  it("rejects a message shorter than the minimum after trimming", () => {
    const result = validateContact(withInput({ message: `   ${"x".repeat(CONTACT_LIMITS.messageMin - 1)}   ` }));
    expect(result.ok).toBe(false);
    if (!result.ok) expect(Object.keys(result.errors)).toEqual(["message"]);
  });

  it("accepts a message of exactly the minimum length", () => {
    expect(validateContact(withInput({ message: "x".repeat(CONTACT_LIMITS.messageMin) })).ok).toBe(true);
  });

  it("rejects missing consent", () => {
    const result = validateContact(withInput({ consent: false }));
    expect(result.ok).toBe(false);
    if (!result.ok) expect(Object.keys(result.errors)).toEqual(["consent"]);
  });

  it("reports multiple errors at once", () => {
    const result = validateContact(withInput({ name: "", email: "nope", message: "short", consent: false }));
    expect(result.ok).toBe(false);
    if (!result.ok) expect(Object.keys(result.errors).sort()).toEqual(["consent", "email", "message", "name"]);
  });

  it("truncates values to CONTACT_LIMITS", () => {
    const result = validateContact(
      withInput({
        name: "n".repeat(CONTACT_LIMITS.nameMax + 50),
        organisation: "o".repeat(CONTACT_LIMITS.organisationMax + 50),
        message: "m".repeat(CONTACT_LIMITS.messageMax + 50),
      }),
    );
    expect(result.ok).toBe(true);
    if (result.ok) {
      expect(result.value.name).toHaveLength(CONTACT_LIMITS.nameMax);
      expect(result.value.organisation).toHaveLength(CONTACT_LIMITS.organisationMax);
      expect(result.value.message).toHaveLength(CONTACT_LIMITS.messageMax);
    }
  });

  it("truncates an over-long email so it then fails validation", () => {
    const result = validateContact(withInput({ email: `${"a".repeat(CONTACT_LIMITS.emailMax)}@example.com` }));
    expect(result.ok).toBe(false);
  });
});

describe("isLikelyBot", () => {
  it("is true when the honeypot is filled", () => {
    expect(isLikelyBot(withInput({ website: "http://spam.example" }))).toBe(true);
  });
  it("is false when the honeypot is empty", () => {
    expect(isLikelyBot(validInput)).toBe(false);
  });
});

describe("toFormBody", () => {
  it("uses the exact legacy field names and consentement=on", () => {
    const body = toFormBody(validInput);
    expect(Object.fromEntries(body)).toEqual({
      nom: "Jane Doe",
      email: "jane@example.com",
      organisation: "Acme",
      sujet: "Devis",
      message: "Bonjour, je souhaite un devis.",
      consentement: "on",
    });
    expect([...body.keys()]).toEqual(["nom", "email", "organisation", "sujet", "message", "consentement"]);
  });
});

describe("toMailto", () => {
  const decode = (href: string): { to: string; params: URLSearchParams } => {
    const [head, query] = href.split("?");
    return { to: head, params: new URLSearchParams(query) };
  };

  it("encodes spaces as %20 and never as +", () => {
    const href = toMailto(validInput, "contact@example.com");
    expect(href.startsWith("mailto:contact@example.com?")).toBe(true);
    expect(href).not.toContain("+");
    expect(href).toContain("%20");
  });

  it("includes the message and all provided lines", () => {
    const { params } = decode(toMailto(validInput, "contact@example.com"));
    const body = params.get("body") ?? "";
    expect(body).toContain("Nom : Jane Doe");
    expect(body).toContain("E-mail : jane@example.com");
    expect(body).toContain("Organisation : Acme");
    expect(body).toContain("Sujet : Devis");
    expect(body).toContain("Bonjour, je souhaite un devis.");
  });

  it("omits empty organisation and subject lines", () => {
    const { params } = decode(toMailto(withInput({ organisation: "", subject: "" }), "contact@example.com"));
    const body = params.get("body") ?? "";
    expect(body).not.toContain("Organisation");
    expect(body).not.toContain("Sujet");
    expect(body).toContain("Bonjour, je souhaite un devis.");
  });
});

describe("submitContact", () => {
  const buildDeps = (overrides: Partial<SubmitDeps> = {}): { deps: SubmitDeps; fetchFn: ReturnType<typeof vi.fn>; openMailto: ReturnType<typeof vi.fn> } => {
    const fetchFn = vi.fn();
    const openMailto = vi.fn();
    const deps: SubmitDeps = {
      endpoint: "https://example.test/submit",
      fetchFn: fetchFn as unknown as typeof fetch,
      openMailto,
      to: "contact@example.com",
      ...overrides,
    };
    return { deps, fetchFn, openMailto };
  };

  let errorSpy: ReturnType<typeof vi.spyOn>;
  beforeEach(() => {
    errorSpy = vi.spyOn(console, "error").mockImplementation(() => undefined);
  });
  afterEach(() => {
    errorSpy.mockRestore();
    vi.useRealTimers();
  });

  it("returns sent for a bot without calling fetch or mailto", async () => {
    const { deps, fetchFn, openMailto } = buildDeps();
    await expect(submitContact(withInput({ website: "x" }), deps)).resolves.toBe("sent");
    expect(fetchFn).not.toHaveBeenCalled();
    expect(openMailto).not.toHaveBeenCalled();
  });

  it("falls back to mailto when no endpoint is configured", async () => {
    const { deps, fetchFn, openMailto } = buildDeps({ endpoint: undefined });
    await expect(submitContact(validInput, deps)).resolves.toBe("mailto");
    expect(fetchFn).not.toHaveBeenCalled();
    expect(openMailto).toHaveBeenCalledTimes(1);
    expect(openMailto.mock.calls[0][0]).toBe(toMailto(validInput, "contact@example.com"));
  });

  it("treats an empty-string endpoint as unconfigured", async () => {
    const { deps, openMailto } = buildDeps({ endpoint: "" });
    await expect(submitContact(validInput, deps)).resolves.toBe("mailto");
    expect(openMailto).toHaveBeenCalledTimes(1);
  });

  it("returns sent on a 2xx response and posts the form body", async () => {
    const { deps, fetchFn } = buildDeps();
    fetchFn.mockResolvedValue({ ok: true } as Response);
    await expect(submitContact(validInput, deps)).resolves.toBe("sent");
    const [url, init] = fetchFn.mock.calls[0] as [string, RequestInit];
    expect(url).toBe("https://example.test/submit");
    expect(init.method).toBe("POST");
    expect(init.body?.toString()).toBe(toFormBody(validInput).toString());
  });

  it("returns failed on a non-2xx response", async () => {
    const { deps, fetchFn } = buildDeps();
    fetchFn.mockResolvedValue({ ok: false, status: 500 } as Response);
    await expect(submitContact(validInput, deps)).resolves.toBe("failed");
  });

  it("returns failed and logs when fetch rejects", async () => {
    const { deps, fetchFn } = buildDeps();
    fetchFn.mockRejectedValue(new TypeError("network down"));
    await expect(submitContact(validInput, deps)).resolves.toBe("failed");
    expect(errorSpy).toHaveBeenCalledTimes(1);
  });

  it("aborts and returns failed when the timeout elapses", async () => {
    vi.useFakeTimers();
    const { deps, fetchFn } = buildDeps({ timeoutMs: 5000 });
    fetchFn.mockImplementation(
      (_url: string, init: RequestInit) =>
        new Promise<Response>((_resolve, reject) => {
          init.signal?.addEventListener("abort", () => reject(new DOMException("Aborted", "AbortError")));
        }),
    );
    const pending = submitContact(validInput, deps);
    await vi.advanceTimersByTimeAsync(5000);
    await expect(pending).resolves.toBe("failed");
    expect(errorSpy).toHaveBeenCalledTimes(1);
  });

  it("does not abort before the timeout elapses", async () => {
    vi.useFakeTimers();
    const { deps, fetchFn } = buildDeps({ timeoutMs: 5000 });
    let signal: AbortSignal | undefined;
    fetchFn.mockImplementation((_url: string, init: RequestInit) => {
      signal = init.signal ?? undefined;
      return new Promise<Response>(() => undefined);
    });
    void submitContact(validInput, deps);
    await vi.advanceTimersByTimeAsync(4999);
    expect(signal?.aborted).toBe(false);
  });
});
