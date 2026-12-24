"use client";

import { useEffect } from "react";
import { recordBlogView } from "@/lib/api";

const WINDOW_MS = 30 * 60 * 1000;

function recentlyCounted(key) {
  try {
    const last = Number(localStorage.getItem(key));
    return Number.isFinite(last) && Date.now() - last < WINDOW_MS;
  } catch {
    return false;
  }
}

function markCounted(key) {
  try {
    localStorage.setItem(key, String(Date.now()));
  } catch {
    // Private mode or blocked storage: the server-side dedupe still applies.
  }
}

/**
 * Records one article view from the reader's browser, after the page is actually
 * visible. Server renders, prefetches, crawlers and link previews never run this.
 */
export default function ViewTracker({ slug }) {
  useEffect(() => {
    if (!slug || navigator.webdriver) return undefined;
    const key = `sj:viewed:${slug}`;

    const send = () => {
      if (document.visibilityState !== "visible" || recentlyCounted(key)) return;
      markCounted(key);
      recordBlogView(slug).catch(() => {});
      document.removeEventListener("visibilitychange", send);
    };

    send();
    document.addEventListener("visibilitychange", send);
    return () => document.removeEventListener("visibilitychange", send);
  }, [slug]);

  return null;
}
