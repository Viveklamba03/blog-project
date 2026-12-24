"use client";

import { useState } from "react";
import { ShareIcon } from "@/Components/Icons";

export default function ShareButton({ title, url }) {
  const [copied, setCopied] = useState(false);

  async function handleShare() {
    if (navigator.share) {
      try {
        await navigator.share({ title, url });
        return;
      } catch (error) {
        if (error?.name === "AbortError") return;
      }
    }

    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.prompt("Copy this link", url);
    }
  }

  return (
    <button
      type="button"
      onClick={handleShare}
      className="inline-flex items-center justify-center gap-gutter-xs rounded-full border border-outline-variant bg-surface-container-lowest px-gutter-md py-gutter-sm text-label-md text-on-surface transition-colors duration-150 ease-state-change hover:bg-surface-container-low"
    >
      <ShareIcon className="text-title-md" />
      <span aria-live="polite">{copied ? "Link copied" : "Share"}</span>
    </button>
  );
}
