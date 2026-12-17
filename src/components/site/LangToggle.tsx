"use client";

import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";
import { Icon } from "../Icon";
import { LOCALE_COOKIE, type Locale } from "@/lib/i18n";

/** EN ⇄ عربي switch. Remembers the choice for a year on this device. */
export function LangToggle({ locale, label, ariaLabel }: { locale: Locale; label: string; ariaLabel: string }) {
  const router = useRouter();
  const [pending, start] = useTransition();
  const next: Locale = locale === "ar" ? "en" : "ar";
  return (
    <button
      type="button"
      className="lang-toggle"
      lang={next}
      aria-label={ariaLabel}
      disabled={pending}
      onClick={() => {
        document.cookie = `${LOCALE_COOKIE}=${next}; path=/; max-age=31536000; samesite=lax`;
        start(() => router.refresh());
      }}
    >
      {label}
    </button>
  );
}


/** Compact, accessible navigation for tablet and mobile headers. */
export function MobileNav({ items, label, closeLabel }: { items: { href: string; label: string }[]; label: string; closeLabel: string }) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <button
        type="button"
        className={`mobile-nav-trigger${open ? " is-open" : ""}`}
        aria-label={open ? closeLabel : label}
        aria-expanded={open}
        aria-controls="mobile-site-nav"
        onClick={() => setOpen((value) => !value)}
      >
        <Icon name={open ? "close" : "menu"} size={21} />
      </button>
      <nav id="mobile-site-nav" className={`mobile-site-nav${open ? " is-open" : ""}`} aria-label={label} aria-hidden={!open}>
        {items.map((item) => (
          <a key={item.href} href={item.href} tabIndex={open ? 0 : -1} onClick={() => setOpen(false)}>
            {item.label}
            <Icon name="arrow" size={16} />
          </a>
        ))}
      </nav>
    </>
  );
}
