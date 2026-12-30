"use client";

import { useEffect, useState } from "react";

const URL = "https://buymeacoffee.com/ykapf";
const KEY = "support-toast-until";
const DAY = 24 * 60 * 60 * 1000;
/** How long someone is on the page before the note slides in. */
const DELAY_MS = 20_000;

/** Storage can be blocked (private mode), in which case the note just shows once per page load. */
function snoozed() {
  try {
    return Date.now() < Number(localStorage.getItem(KEY) ?? 0);
  } catch {
    return false;
  }
}
function snooze(days: number) {
  try {
    localStorage.setItem(KEY, String(Date.now() + days * DAY));
  } catch {}
}

function Cup({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M4 10h13v5a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5z" />
      <path d="M17 11.5h1.25a2.75 2.75 0 0 1 0 5.5H16.6" />
      <path d="M8 3.5v3M12.5 3.5v3" />
    </svg>
  );
}

/** Small corner note asking for support. Closing it keeps it away for a month. */
export default function SupportToast() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (snoozed()) return;
    const timer = window.setTimeout(() => {
      snooze(1);
      setOpen(true);
    }, DELAY_MS);
    return () => window.clearTimeout(timer);
  }, []);

  const close = (days: number) => {
    snooze(days);
    setOpen(false);
  };

  return (
    <aside
      aria-label="Support"
      className={`fixed inset-x-4 bottom-4 z-50 md:inset-x-auto md:bottom-6 md:right-6 md:w-[21rem] flex items-start gap-4 border border-cream/40 bg-black p-4 pr-10 text-cream transition-all duration-500 ease-out motion-reduce:transition-none ${
        open ? "visible translate-y-0 opacity-100" : "invisible translate-y-4 opacity-0"
      }`}
    >
      <Cup className="mt-0.5 h-7 w-7 shrink-0" />
      <div>
        <p className="text-sm uppercase tracking-[0.15em]">Support GTA Radio</p>
        <p className="mt-1.5 text-sm font-light leading-snug text-cream/70">Help keep it free and still growing.</p>
        <a
          href={URL}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => close(180)}
          className="mt-3 inline-block border border-cream px-3 py-2 text-xs uppercase tracking-[0.15em] transition-colors duration-200 hover:bg-cream hover:text-black focus-visible:bg-cream focus-visible:text-black focus-visible:outline-none"
        >
          Buy me a coffee ↗
        </a>
      </div>
      <button
        type="button"
        aria-label="Close"
        onClick={() => close(30)}
        className="absolute right-0 top-0 p-3 text-cream/50 transition-colors duration-150 hover:text-cream focus-visible:text-cream focus-visible:outline-none"
      >
        <svg viewBox="0 0 16 16" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" aria-hidden="true">
          <path d="M3 3l10 10M13 3L3 13" />
        </svg>
      </button>
    </aside>
  );
}
