"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { getAdminContacts, getAdminSession } from "@/lib/api";

function formatSubmissionDate(value) {
  if (!value) return "—";
  const date = new Date(value);
  return Number.isNaN(date.getTime())
    ? String(value)
    : date.toLocaleString("en-IN", { dateStyle: "medium", timeStyle: "short" });
}

function submissionDate(submission) {
  return submission.submittedAt || submission.submitted_at ||
    submission.createdAt || submission.created_at || submission.date;
}

export default function AdminContactsPage() {
  const [authenticated, setAuthenticated] = useState(null);
  const [sessionError, setSessionError] = useState("");
  const [submissions, setSubmissions] = useState([]);
  const [page, setPage] = useState(1);
  const [total, setTotal] = useState(0);
  const [totalPages, setTotalPages] = useState(0);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const loadSubmissions = useCallback(async (requestedPage) => {
    setLoading(true);
    setError("");
    try {
      const result = await getAdminContacts({ page: requestedPage, limit: 20 });
      setSubmissions(Array.isArray(result.data) ? result.data : []);
      setTotal(Number(result.total) || 0);
      setTotalPages(Math.max(0, Number(result.totalPages) || 0));
      setPage(Math.max(1, Number(result.page) || requestedPage));
    } catch (loadError) {
      setError(loadError.message || "Failed to load contact submissions.");
      setSubmissions([]);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    getAdminSession()
      .then((session) => setAuthenticated(Boolean(session.authenticated)))
      .catch((error) => {
        setSessionError(error.message || "Unable to verify the admin session.");
        setAuthenticated(false);
      });
  }, []);

  useEffect(() => {
    if (authenticated) loadSubmissions(page);
  }, [authenticated, loadSubmissions, page]);

  if (authenticated === null) {
    return <div className="mx-auto max-w-lg px-6 py-24 text-center text-slate-600">Checking admin session…</div>;
  }

  if (!authenticated) {
    return (
      <section className="mx-auto max-w-lg px-5 py-20">
        <div className="rounded-2xl border border-slate-200 bg-white p-7 shadow-sm">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-emerald-800">SportsJira Studio</p>
          <h1 className="mt-3 text-3xl font-bold tracking-tight text-slate-950">Admin sign in required</h1>
          <p role={sessionError ? "alert" : undefined} className="mt-3 text-sm leading-6 text-slate-600">
            {sessionError || "Sign in to the admin dashboard to review contact submissions."}
          </p>
          <Link href="/admin" className="mt-5 inline-flex rounded-lg bg-emerald-800 px-4 py-3 font-semibold text-white hover:bg-emerald-900">
            Go to admin sign in
          </Link>
        </div>
      </section>
    );
  }

  return (
    <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:py-12">
      <header className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="mb-2 text-xs font-bold uppercase tracking-[0.2em] text-emerald-800">SportsJira Studio</p>
          <h1 className="text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">Contact submissions</h1>
          <p className="mt-2 text-slate-600">{total} {total === 1 ? "submission" : "submissions"}</p>
        </div>
        <div className="flex flex-wrap items-center gap-4">
          <Link href="/admin" className="text-sm font-semibold text-emerald-800 hover:text-emerald-950">← Dashboard</Link>
          <Link href="/" className="text-sm font-semibold text-emerald-800 hover:text-emerald-950">View website →</Link>
          <button
            type="button"
            onClick={() => loadSubmissions(page)}
            disabled={loading}
            className="rounded-lg border border-slate-300 px-3 py-2 text-sm font-semibold text-slate-700 hover:bg-white disabled:opacity-60"
          >
            {loading ? "Loading…" : "Refresh"}
          </button>
        </div>
      </header>

      {error && <p role="alert" className="mb-5 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800">{error}</p>}

      <section aria-label="Contact submissions" className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        {loading ? (
          <p role="status" className="px-6 py-12 text-center text-sm text-slate-500">Loading contact submissions…</p>
        ) : error ? (
          <p className="px-6 py-12 text-center text-sm text-slate-500">Submissions could not be loaded.</p>
        ) : submissions.length === 0 ? (
          <p className="px-6 py-12 text-center text-sm text-slate-500">No contact submissions yet.</p>
        ) : (
          <ul className="divide-y divide-slate-200">
            {submissions.map((submission, index) => (
              <li key={submission._id || submission.id || `${submission.email}-${index}`} className="p-5 sm:p-6">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="min-w-0">
                    <h2 className="break-words text-lg font-bold text-slate-950">{submission.name || "Unnamed sender"}</h2>
                    <a href={`mailto:${submission.email}`} className="break-all text-sm font-medium text-emerald-800 underline underline-offset-2">
                      {submission.email || "No email provided"}
                    </a>
                  </div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-700">{submission.status || "—"}</span>
                    <time dateTime={submissionDate(submission) || undefined} className="text-sm text-slate-500">
                      {formatSubmissionDate(submissionDate(submission))}
                    </time>
                  </div>
                </div>
                <dl className="mt-4 grid gap-3 text-sm sm:grid-cols-2">
                  <div>
                    <dt className="font-semibold text-slate-600">Phone</dt>
                    <dd className="mt-1 break-words text-slate-800">{submission.phone || "—"}</dd>
                  </div>
                  <div>
                    <dt className="font-semibold text-slate-600">Subject</dt>
                    <dd className="mt-1 break-words text-slate-800">{submission.subject || "—"}</dd>
                  </div>
                </dl>
                <div className="mt-4">
                  <h3 className="text-sm font-semibold text-slate-600">Message</h3>
                  <p className="mt-1 whitespace-pre-wrap break-words text-sm leading-6 text-slate-800">{submission.message || "—"}</p>
                </div>
              </li>
            ))}
          </ul>
        )}

        {!loading && !error && totalPages > 1 && (
          <nav aria-label="Contact submission pages" className="flex items-center justify-between border-t border-slate-200 px-5 py-4">
            <button
              type="button"
              onClick={() => setPage((current) => Math.max(1, current - 1))}
              disabled={page <= 1}
              className="rounded-lg border border-slate-300 px-3 py-2 text-sm font-semibold text-slate-700 disabled:opacity-50"
            >
              Previous
            </button>
            <span className="text-sm text-slate-600">Page {page} of {totalPages}</span>
            <button
              type="button"
              onClick={() => setPage((current) => Math.min(totalPages, current + 1))}
              disabled={page >= totalPages}
              className="rounded-lg border border-slate-300 px-3 py-2 text-sm font-semibold text-slate-700 disabled:opacity-50"
            >
              Next
            </button>
          </nav>
        )}
      </section>
    </section>
  );
}
