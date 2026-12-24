"use client";

import { useId, useState } from "react";
import { subscribeNewsletter } from "@/lib/api";

export default function NewsletterCard({
  eyebrow = "DAILY BRIEFING",
  eyebrowClass = "text-secondary",
  title = "Morning Match Briefing",
  description = "Get our editors' cricket analysis, IPL squad trackers, and football transfer roundups every morning.",
  source = "website",
  id,
}) {
  const inputId = useId();
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState({ state: "idle", message: "" });

  async function handleSubmit(event) {
    event.preventDefault();
    const value = email.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
      setStatus({ state: "error", message: "Enter a valid email address." });
      return;
    }

    setStatus({ state: "loading", message: "" });
    try {
      const result = await subscribeNewsletter({ email: value, source });
      setEmail("");
      setStatus({ state: "success", message: result?.message || "You're subscribed." });
    } catch (error) {
      setStatus({
        state: "error",
        message:
          error instanceof TypeError
            ? "We couldn't reach the subscription service. Try again shortly."
            : error.message || "We couldn't subscribe you. Try again shortly.",
      });
    }
  }

  return (
    <section
      id={id}
      aria-labelledby={`${inputId}-title`}
      className="flex scroll-mt-24 flex-col gap-gutter-md rounded-xl border border-outline-variant bg-surface-container-low p-gutter-lg"
    >
      <header className="flex flex-col gap-gutter-xs">
        <span className={`eyebrow uppercase ${eyebrowClass}`}>{eyebrow}</span>
        <h2 id={`${inputId}-title`} className="font-headline text-headline-sm text-on-surface">
          {title}
        </h2>
      </header>
      <p className="text-body-md text-on-surface-variant">{description}</p>
      <form className="flex flex-col gap-gutter-sm" onSubmit={handleSubmit} noValidate>
        <label htmlFor={inputId} className="sr-only">
          Email address
        </label>
        <input
          id={inputId}
          type="email"
          autoComplete="email"
          value={email}
          onChange={(event) => {
            setEmail(event.target.value);
            if (status.state !== "loading") setStatus({ state: "idle", message: "" });
          }}
          placeholder="you@domain.com"
          aria-invalid={status.state === "error" || undefined}
          className="w-full rounded-lg border border-outline-variant bg-surface-container-lowest px-gutter-md py-gutter-sm text-body-md text-on-surface outline-none transition-colors duration-150 placeholder:text-on-surface-variant focus:border-primary"
        />
        <button
          type="submit"
          disabled={status.state === "loading"}
          className="inline-flex w-full items-center justify-center rounded-lg bg-primary px-gutter-md py-gutter-sm text-label-lg text-on-primary transition-colors duration-150 ease-state-change hover:bg-primary-container disabled:opacity-60"
        >
          {status.state === "loading" ? "Subscribing…" : "Subscribe Free"}
        </button>
        <p
          role="status"
          className={`min-h-[19px] text-body-sm ${status.state === "error" ? "text-error" : "text-secondary"}`}
        >
          {status.message}
        </p>
      </form>
    </section>
  );
}
