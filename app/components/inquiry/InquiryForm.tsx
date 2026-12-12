import {
  useEffect,
  useRef,
  useState,
  type ChangeEvent,
  type FocusEvent,
  type FormEvent,
} from "react";
import {
  SOCIAL_DISCORD_URL,
  SOCIAL_TELEGRAM_URL,
} from "@/config/exchange/urls";
import {
  INQUIRY_AFFILIATE_VOLUME_MIN,
  INQUIRY_AUDIENCE_INVALID,
  INQUIRY_CONTACT_INVALID,
  INQUIRY_WALLET_HINT,
  INQUIRY_WALLET_INVALID,
  INQUIRY_WALLET_PLACEHOLDER,
  INQUIRY_WHALE_VOLUME_MIN,
  isValidInquiryAudienceUrl,
  isValidInquiryContact,
  isValidInquiryVolume,
  isValidInquiryWallet,
} from "@/utils/inquiryWallet";
import { getRuntimeConfig } from "@/utils/runtime-config";
import "@/styles/dex-marketing-pages.css";

export type InquiryType = "whale" | "affiliate";

type InquiryField = {
  name: string;
  label: string;
  placeholder: string;
  hint?: string;
  maxLength: number;
  required: boolean;
  inputMode?: "text" | "numeric" | "email" | "url";
};

type TurnstileApi = {
  render: (
    container: HTMLElement,
    options: {
      sitekey: string;
      callback: (token: string) => void;
      "expired-callback"?: () => void;
      "error-callback"?: () => void;
    },
  ) => string;
  reset: (widgetId?: string) => void;
};

const TURNSTILE_SRC =
  "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";

function getTurnstile(): TurnstileApi | undefined {
  return (window as unknown as { turnstile?: TurnstileApi }).turnstile;
}

const REQUIRED_EMPTY = "This field is required.";

const WALLET_FIELD: InquiryField = {
  name: "wallet",
  label: "Public wallet address",
  placeholder: INQUIRY_WALLET_PLACEHOLDER,
  hint: INQUIRY_WALLET_HINT,
  maxLength: 90,
  required: true,
};

const CONTACT_FIELD: InquiryField = {
  name: "contact",
  label: "Email",
  placeholder: "you@example.com",
  hint: "We only follow up by email — never by Telegram or Discord DM.",
  maxLength: 200,
  required: true,
  inputMode: "email",
};

const FIELDS: Record<InquiryType, InquiryField[]> = {
  whale: [
    WALLET_FIELD,
    {
      name: "monthlyVolume",
      label: "Expected monthly volume (USD)",
      placeholder: "5000000",
      hint: "Numbers only. Minimum $5,000,000.",
      maxLength: 16,
      required: true,
      inputMode: "numeric",
    },
    CONTACT_FIELD,
  ],
  affiliate: [
    CONTACT_FIELD,
    WALLET_FIELD,
    {
      name: "audience",
      label: "Most active social link",
      placeholder: "https://x.com/… or https://t.me/…",
      hint: "Full URL only (https://…).",
      maxLength: 300,
      required: true,
      inputMode: "url",
    },
    {
      name: "referredVolume",
      label: "Expected monthly referred volume (USD)",
      placeholder: "1000000",
      hint: "Numbers only. Minimum $1,000,000.",
      maxLength: 16,
      required: true,
      inputMode: "numeric",
    },
  ],
};

const DEFAULT_ERROR =
  "We could not send your request. Please try again, or reach us on Telegram (@IDX_Official) or Discord.";
const UNAVAILABLE =
  "Requests are paused right now. Reach us on Telegram (@IDX_Official) or Discord instead.";
const SUCCESS =
  "Thanks, your request was received. We’ll follow up by email only.";

let turnstileLoading: Promise<TurnstileApi> | null = null;

function loadTurnstile(): Promise<TurnstileApi> {
  const ready = getTurnstile();
  if (ready) return Promise.resolve(ready);
  if (!turnstileLoading) {
    turnstileLoading = new Promise<TurnstileApi>((resolve, reject) => {
      const script = document.createElement("script");
      script.src = TURNSTILE_SRC;
      script.async = true;
      script.onload = () => {
        const loaded = getTurnstile();
        if (loaded) resolve(loaded);
        else reject(new Error("Turnstile unavailable"));
      };
      script.onerror = () => {
        turnstileLoading = null;
        reject(new Error("Turnstile failed to load"));
      };
      document.head.appendChild(script);
    });
  }
  return turnstileLoading;
}

function fieldErrorMessage(name: string, raw: string): string {
  const value = raw.trim();
  if (!value) return REQUIRED_EMPTY;

  if (name === "wallet") {
    return isValidInquiryWallet(value) ? "" : INQUIRY_WALLET_INVALID;
  }
  if (name === "contact") {
    return isValidInquiryContact(value) ? "" : INQUIRY_CONTACT_INVALID;
  }
  if (name === "audience") {
    return isValidInquiryAudienceUrl(value) ? "" : INQUIRY_AUDIENCE_INVALID;
  }
  if (name === "monthlyVolume") {
    const volume = isValidInquiryVolume(value, INQUIRY_WHALE_VOLUME_MIN);
    return volume.ok ? "" : volume.message;
  }
  if (name === "referredVolume") {
    const volume = isValidInquiryVolume(value, INQUIRY_AFFILIATE_VOLUME_MIN);
    return volume.ok ? "" : volume.message;
  }
  return "";
}

type Props = {
  type: InquiryType;
  title: string;
  description: string;
  submitLabel: string;
  id?: string;
};

type Status = { tone: "idle" | "error" | "success"; text: string };

export function InquiryForm({
  type,
  title,
  description,
  submitLabel,
  id,
}: Props) {
  const apiBase = (getRuntimeConfig("VITE_DEX_INQUIRY_API_URL") || "").replace(
    /\/+$/,
    "",
  );
  const siteKey = getRuntimeConfig("VITE_TURNSTILE_SITE_KEY") || "";
  const fields = FIELDS[type];
  const formRef = useRef<HTMLFormElement>(null);
  const widgetRef = useRef<HTMLDivElement>(null);
  const widgetIdRef = useRef<string | null>(null);
  const tokenRef = useRef("");
  const [submitting, setSubmitting] = useState(false);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<Status>({ tone: "idle", text: "" });

  useEffect(() => {
    if (!siteKey) return;
    let cancelled = false;
    loadTurnstile()
      .then((api) => {
        if (cancelled || !widgetRef.current || widgetIdRef.current) return;
        widgetIdRef.current = api.render(widgetRef.current, {
          sitekey: siteKey,
          callback: (token) => {
            tokenRef.current = token;
          },
          "expired-callback": () => {
            tokenRef.current = "";
          },
          "error-callback": () => {
            tokenRef.current = "";
          },
        });
      })
      .catch(() => {
        if (cancelled) return;
        setStatus({
          tone: "error",
          text: "The security check could not load. Refresh the page, or reach us on Telegram (@IDX_Official) or Discord.",
        });
      });
    return () => {
      cancelled = true;
    };
  }, [siteKey]);

  function resetWidget() {
    tokenRef.current = "";
    const api = getTurnstile();
    if (widgetIdRef.current && api) {
      api.reset(widgetIdRef.current);
    }
  }

  function setFieldError(name: string, message: string) {
    setFieldErrors((prev) => {
      if (!message) {
        if (!(name in prev)) return prev;
        const next = { ...prev };
        delete next[name];
        return next;
      }
      if (prev[name] === message) return prev;
      return { ...prev, [name]: message };
    });
  }

  function validateField(name: string, value: string) {
    const message = fieldErrorMessage(name, value);
    setFieldError(name, message);
    return message;
  }

  function handleBlur(event: FocusEvent<HTMLInputElement>) {
    validateField(event.currentTarget.name, event.currentTarget.value);
  }

  function handleChange(event: ChangeEvent<HTMLInputElement>) {
    const { name, value } = event.currentTarget;
    if (!(name in fieldErrors)) return;
    const message = fieldErrorMessage(name, value);
    setFieldError(name, message);
  }

  function validateAllFields(payload: Record<string, string>) {
    const next: Record<string, string> = {};
    let firstInvalid: string | null = null;
    for (const field of fields) {
      const message = fieldErrorMessage(field.name, payload[field.name] ?? "");
      if (message) {
        next[field.name] = message;
        if (!firstInvalid) firstInvalid = field.name;
      }
    }
    setFieldErrors(next);
    return firstInvalid;
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!apiBase) {
      setStatus({ tone: "error", text: UNAVAILABLE });
      return;
    }

    const form = formRef.current;
    if (!form) return;
    const data = new FormData(form);
    const payload: Record<string, string> = {
      type,
      website: String(data.get("website") ?? ""),
      turnstileToken: tokenRef.current,
    };
    for (const field of fields) {
      payload[field.name] = String(data.get(field.name) ?? "").trim();
    }

    const firstInvalid = validateAllFields(payload);
    if (firstInvalid) {
      setStatus({ tone: "idle", text: "" });
      const input = form.elements.namedItem(firstInvalid);
      if (input instanceof HTMLElement) input.focus();
      return;
    }

    if (siteKey && !tokenRef.current) {
      setStatus({
        tone: "error",
        text: "Please complete the security check, then submit again.",
      });
      return;
    }

    setSubmitting(true);
    setStatus({ tone: "idle", text: "" });

    let next: Status = { tone: "error", text: DEFAULT_ERROR };
    try {
      const response = await fetch(`${apiBase}/api/dex/inquiry`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const body = (await response.json().catch(() => ({}))) as {
        message?: string;
      };
      if (response.ok) {
        form.reset();
        setFieldErrors({});
        next = { tone: "success", text: SUCCESS };
      } else if (body.message) {
        next = { tone: "error", text: body.message };
      }
    } catch {
      next = { tone: "error", text: DEFAULT_ERROR };
    } finally {
      resetWidget();
      setStatus(next);
      setSubmitting(false);
    }
  }

  return (
    <div id={id}>
      <h2 className="dx-h2">{title}</h2>
      <p className="dx-lede">{description}</p>
      <form
        ref={formRef}
        className="dx-form"
        onSubmit={handleSubmit}
        noValidate
        autoComplete="off"
      >
        {fields.map((field) => {
          const inputId = `${type}-${field.name}`;
          const errorId = `${inputId}-error`;
          const error = fieldErrors[field.name] ?? "";
          return (
            <div className="dx-field" key={field.name}>
              <label htmlFor={inputId}>{field.label}</label>
              <input
                id={inputId}
                name={field.name}
                type="text"
                inputMode={field.inputMode}
                placeholder={field.placeholder}
                maxLength={field.maxLength}
                required={field.required}
                autoComplete="off"
                spellCheck={false}
                aria-invalid={error ? true : undefined}
                aria-describedby={error ? errorId : undefined}
                onBlur={handleBlur}
                onChange={handleChange}
              />
              {error ? (
                <p className="dx-field-error" id={errorId} role="alert">
                  {error}
                </p>
              ) : field.hint ? (
                <p className="dx-field-hint">{field.hint}</p>
              ) : null}
            </div>
          );
        })}

        <div className="dx-form-hp" aria-hidden="true">
          <label htmlFor={`${type}-website`}>Website</label>
          <input
            id={`${type}-website`}
            name="website"
            type="text"
            tabIndex={-1}
            autoComplete="off"
          />
        </div>

        {siteKey ? <div ref={widgetRef} className="dx-turnstile" /> : null}

        <button
          type="submit"
          className="ex-btn ex-btn-primary dx-form-submit"
          disabled={submitting}
        >
          {submitting ? "Sending..." : submitLabel}
        </button>

        {status.text ? (
          <p className="dx-form-status" data-tone={status.tone} role="status">
            {status.text.includes("Telegram") || status.text.includes("Discord")
              ? status.text
                  .split(/(Telegram \(@IDX_Official\)|Telegram|Discord)/g)
                  .map((part, index) => {
                    if (
                      part === "Telegram" ||
                      part === "Telegram (@IDX_Official)"
                    ) {
                      return (
                        <a
                          key={index}
                          href={SOCIAL_TELEGRAM_URL}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          {part}
                        </a>
                      );
                    }
                    if (part === "Discord") {
                      return (
                        <a
                          key={index}
                          href={SOCIAL_DISCORD_URL}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          Discord
                        </a>
                      );
                    }
                    return <span key={index}>{part}</span>;
                  })
              : status.text}
          </p>
        ) : null}

        <p className="dx-field-hint">
          We follow up by email only. Official channels are listed in the site
          footer — we never ask for seed phrases or private keys in DMs.
        </p>
      </form>
    </div>
  );
}
