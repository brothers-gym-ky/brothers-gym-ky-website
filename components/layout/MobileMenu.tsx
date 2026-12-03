"use client";

import { useCallback, useEffect, useId, useRef, useState } from "react";
import type { Link } from "@/content/types";
import { Button } from "@/components/ui/Button";
import { NewTabNote, newTabProps } from "@/components/ui/newTab";

type MobileMenuProps = {
  nav: Link[];
  cta: { label: string; href: string };
  login: Link;
};

/**
 * Disclosure menu for screens below lg.
 * - Button exposes aria-expanded / aria-controls.
 * - Opening moves focus to the first link.
 * - Escape closes and returns focus to the button.
 * - Tabbing out, clicking outside, picking a link, or widening to desktop closes it.
 */
export function MobileMenu({ nav, cta, login }: MobileMenuProps) {
  const [open, setOpen] = useState(false);
  const panelId = useId();
  const wrapperRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const firstLinkRef = useRef<HTMLAnchorElement>(null);

  const close = useCallback((returnFocus: boolean) => {
    setOpen(false);
    if (returnFocus) buttonRef.current?.focus();
  }, []);

  useEffect(() => {
    if (!open) return;
    firstLinkRef.current?.focus();

    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") {
        e.preventDefault();
        close(true);
      }
    }
    function onPointerDown(e: PointerEvent) {
      if (!wrapperRef.current?.contains(e.target as Node)) close(false);
    }
    const desktop = window.matchMedia("(min-width: 64rem)");
    function onDesktop(e: MediaQueryListEvent) {
      if (e.matches) close(false);
    }

    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("pointerdown", onPointerDown);
    desktop.addEventListener("change", onDesktop);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("pointerdown", onPointerDown);
      desktop.removeEventListener("change", onDesktop);
    };
  }, [open, close]);

  function onBlur(e: React.FocusEvent<HTMLDivElement>) {
    const next = e.relatedTarget as Node | null;
    if (open && next && !wrapperRef.current?.contains(next)) close(false);
  }

  return (
    <div ref={wrapperRef} onBlur={onBlur}>
      <button
        ref={buttonRef}
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen((o) => !o)}
        className="type-button inline-flex min-h-13 min-w-13 items-center justify-center gap-2 rounded-full border-2 border-nickel px-3 text-lg text-ivory"
      >
        <MenuIcon open={open} />
        <span className="sr-only sm:not-sr-only">Menu</span>
      </button>

      <div
        id={panelId}
        hidden={!open}
        className="absolute inset-x-0 top-full z-50 border-y border-line bg-black"
      >
        <nav aria-label="Main" className="mx-auto max-w-page px-6 pt-2 pb-6">
          <ul className="type-button text-[1.75rem]">
            {nav.map((item, i) => (
              <li key={item.label} className="border-b border-line">
                <a
                  ref={i === 0 ? firstLinkRef : undefined}
                  href={item.href}
                  onClick={() => close(false)}
                  className="flex min-h-14 items-center no-underline hover:text-nickel"
                >
                  {item.label}
                </a>
              </li>
            ))}
            <li className="border-b border-line">
              <a
                href={login.href}
                {...newTabProps(login.href)}
                onClick={() => close(false)}
                className="type-label flex min-h-14 items-center text-nickel no-underline hover:text-ivory"
              >
                {login.label}
                <NewTabNote href={login.href} />
              </a>
            </li>
          </ul>
          <Button
            href={cta.href}
            size="lg"
            block
            className="mt-6"
            onClick={() => close(false)}
          >
            {cta.label}
          </Button>
        </nav>
      </div>
    </div>
  );
}

function MenuIcon({ open }: { open: boolean }) {
  return (
    <svg
      aria-hidden="true"
      width="22"
      height="22"
      viewBox="0 0 22 22"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="square"
    >
      {open ? (
        <path d="M4 4l14 14M18 4L4 18" />
      ) : (
        <path d="M2 5h18M2 11h18M2 17h18" />
      )}
    </svg>
  );
}
