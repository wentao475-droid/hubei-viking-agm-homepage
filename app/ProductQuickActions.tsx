"use client";

import { useState } from "react";

type IconProps = { size?: number; className?: string };

export function ProductQuickActions({ ui, contactInfo }: {
  ui: { openWechat: string; copied: string; copyPhone: string; copyEmail: string; backToTop: string };
  contactInfo: { phone: string; email: string };
}) {
  const [copied, setCopied] = useState<"phone" | "email" | null>(null);

  async function copyValue(type: "phone" | "email", value: string) {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(type);
      window.setTimeout(() => setCopied(null), 1800);
    } catch {
      window.prompt(ui.copied, value);
    }
  }

  function scrollToWechat() {
    document.getElementById("wechat-qr")?.scrollIntoView({
      behavior: "smooth",
      block: "center"
    });
  }

  return (
    <div className="fixed bottom-5 right-4 z-40 hidden flex-col gap-2 sm:bottom-8 sm:right-6 sm:flex">
      <button
        type="button"
        aria-label={ui.openWechat}
        onClick={scrollToWechat}
        className="group relative flex h-12 w-12 items-center justify-center rounded-md bg-signal text-white shadow-industrial transition hover:bg-ink"
      >
        <span className="text-xs font-black">微</span>
        <span className="pointer-events-none absolute right-14 top-1/2 hidden -translate-y-1/2 whitespace-nowrap rounded-md bg-ink px-3 py-2 text-xs font-bold text-white shadow-sm group-hover:block group-focus:block">
          {ui.openWechat}
        </span>
      </button>
      <button
        type="button"
        aria-label={`${ui.copyPhone}: ${contactInfo.phone}`}
        onClick={() => copyValue("phone", contactInfo.phone)}
        className="group relative flex h-12 w-12 items-center justify-center rounded-md bg-signal text-white shadow-industrial transition hover:bg-ink"
      >
        <PhoneIcon />
        <span
          className={`pointer-events-none absolute right-14 top-1/2 -translate-y-1/2 whitespace-nowrap rounded-md bg-ink px-3 py-2 text-xs font-bold text-white shadow-sm ${
            copied === "phone" ? "block" : "hidden group-hover:block group-focus:block"
          }`}
        >
          {copied === "phone" ? ui.copied : contactInfo.phone}
        </span>
      </button>
      <button
        type="button"
        aria-label={`${ui.copyEmail}: ${contactInfo.email}`}
        onClick={() => copyValue("email", contactInfo.email)}
        className="group relative flex h-12 w-12 items-center justify-center rounded-md bg-signal text-white shadow-industrial transition hover:bg-ink"
      >
        <MailIcon />
        <span
          className={`pointer-events-none absolute right-14 top-1/2 -translate-y-1/2 whitespace-nowrap rounded-md bg-ink px-3 py-2 text-xs font-bold text-white shadow-sm ${
            copied === "email" ? "block" : "hidden group-hover:block group-focus:block"
          }`}
        >
          {copied === "email" ? ui.copied : contactInfo.email}
        </span>
      </button>
      <button
        type="button"
        aria-label={ui.backToTop}
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        className="flex h-12 w-12 items-center justify-center rounded-md bg-ink text-white shadow-industrial transition hover:bg-signal"
      >
        <ArrowUp />
      </button>
    </div>
  );
}

function PhoneIcon({ size = 20, className = "" }: IconProps) {
  return (
    <svg
      aria-hidden="true"
      className={className}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.8 19.8 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.12 4.2 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.35 1.9.66 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.31 1.85.53 2.81.66A2 2 0 0 1 22 16.92Z" />
    </svg>
  );
}

function MailIcon({ size = 20, className = "" }: IconProps) {
  return (
    <svg
      aria-hidden="true"
      className={className}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <rect width="20" height="16" x="2" y="4" rx="2" />
      <path d="m22 7-10 6L2 7" />
    </svg>
  );
}

function ArrowUp({ size = 20, className = "" }: IconProps) {
  return (
    <svg
      aria-hidden="true"
      className={className}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="m18 15-6-6-6 6" />
    </svg>
  );
}
