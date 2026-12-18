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
  "mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-slate-900 outline-none transition focus:border-emerald-700 focus:ring-2 focus:ring-emerald-100";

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
    <section className="mt-8 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7">
      <h2 className="text-xl font-bold text-slate-950">Send us a message</h2>
      <p className="mt-1 text-sm leading-6 text-slate-600">Fields marked required must be completed.</p>

      {error && <p role="alert" className="mt-5 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800">{error}</p>}
      {success && <p role="status" className="mt-5 rounded-lg border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-900">{success}</p>}

      <form onSubmit={handleSubmit} className="mt-5 space-y-4">
        <div className="grid gap-4 sm:grid-cols-2">
          <label className="block text-sm font-medium text-slate-700">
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
          <label className="block text-sm font-medium text-slate-700">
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
          <label className="block text-sm font-medium text-slate-700">
            Subject <span className="font-normal text-slate-500">(optional)</span>
            <input
              maxLength={160}
              name="subject"
              value={form.subject}
              onChange={updateField}
              className={fieldClass}
            />
          </label>
          <label className="block text-sm font-medium text-slate-700">
            Phone <span className="font-normal text-slate-500">(optional)</span>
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
        <label className="block text-sm font-medium text-slate-700">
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
          className="rounded-lg bg-emerald-800 px-5 py-3 font-semibold text-white transition hover:bg-emerald-900 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {loading ? "Sending…" : "Send message"}
        </button>
      </form>
    </section>
  );
}
