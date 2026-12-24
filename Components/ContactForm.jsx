"use client";

import { useState } from "react";
import { submitContact } from "@/lib/api";

const initialForm = {
  name: "",
  email: "",
  subject: "",
  phone: "",
  message: "",
};

const fieldClass =
  "mt-1.5 w-full rounded-lg border border-outline-variant bg-surface-container-lowest px-gutter-md py-gutter-sm text-body-md text-on-surface outline-none transition-colors duration-150 focus:border-primary";

export default function ContactForm() {
  const [form, setForm] = useState(initialForm);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  function updateField(event) {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
    setError("");
    setSuccess("");
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setLoading(true);
    setError("");
    setSuccess("");

    const contact = {
      name: form.name.trim(),
      email: form.email.trim(),
      message: form.message.trim(),
      subject: form.subject.trim(),
      phone: form.phone.trim(),
    };
    if (!contact.name || !contact.email || !contact.message) {
      setError("Please enter your name, a valid email address, and a message.");
      setLoading(false);
      return;
    }

    try {
      await submitContact(contact);
      setForm(initialForm);
      setSuccess("Thanks for contacting SportsJira. Your message has been submitted.");
    } catch (submitError) {
      setError(
        submitError instanceof TypeError
          ? "We couldn't connect to the contact service. Check your connection and try again."
          : submitError.message || "We couldn't send your message. Please try again."
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <section className="mt-gutter-xl rounded-xl border border-outline-variant bg-surface-container-lowest p-gutter-lg sm:p-gutter-xl">
      <h2 className="font-headline text-headline-sm text-on-surface">Send us a message</h2>
      <p className="mt-gutter-xs text-body-sm text-on-surface-variant">Fields marked required must be completed.</p>

      {error && <p role="alert" className="mt-gutter-md rounded-lg bg-error-container px-gutter-md py-gutter-sm text-body-sm text-on-error-container">{error}</p>}
      {success && <p role="status" className="mt-gutter-md rounded-lg bg-secondary-container px-gutter-md py-gutter-sm text-body-sm text-on-secondary-container">{success}</p>}

      <form onSubmit={handleSubmit} className="mt-5 space-y-4">
        <div className="grid gap-4 sm:grid-cols-2">
          <label className="block text-label-lg text-on-surface">
            Name <span aria-hidden="true">*</span>
            <input
              autoComplete="name"
              maxLength={120}
              name="name"
              required
              value={form.name}
              onChange={updateField}
              className={fieldClass}
            />
          </label>
          <label className="block text-label-lg text-on-surface">
            Email <span aria-hidden="true">*</span>
            <input
              autoComplete="email"
              maxLength={254}
              name="email"
              required
              type="email"
              value={form.email}
              onChange={updateField}
              className={fieldClass}
            />
          </label>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <label className="block text-label-lg text-on-surface">
            Subject <span className="font-normal text-on-surface-variant">(optional)</span>
            <input
              maxLength={160}
              name="subject"
              value={form.subject}
              onChange={updateField}
              className={fieldClass}
            />
          </label>
          <label className="block text-label-lg text-on-surface">
            Phone <span className="font-normal text-on-surface-variant">(optional)</span>
            <input
              autoComplete="tel"
              maxLength={40}
              name="phone"
              type="tel"
              value={form.phone}
              onChange={updateField}
              className={fieldClass}
            />
          </label>
        </div>
        <label className="block text-label-lg text-on-surface">
          Message <span aria-hidden="true">*</span>
          <textarea
            maxLength={5000}
            name="message"
            required
            rows={6}
            value={form.message}
            onChange={updateField}
            className={fieldClass}
          />
        </label>
        <button
          type="submit"
          disabled={loading}
          className="rounded-lg bg-primary px-gutter-lg py-gutter-sm text-label-lg text-on-primary transition-colors duration-150 hover:bg-primary-container disabled:cursor-not-allowed disabled:opacity-60"
        >
          {loading ? "Sending…" : "Send message"}
        </button>
      </form>
    </section>
  );
}
