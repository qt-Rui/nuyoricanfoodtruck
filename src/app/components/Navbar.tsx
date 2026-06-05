"use client";

import { useEffect, useState } from "react";
import Image from "next/image";

const NAV_LINKS = [
  { label: "Menu", href: "#menu" },
  { label: "Catering", href: "#catering" },
  { label: "Find Us", href: "#find-us" },
];

export default function Navbar({
  doorDashUrl,
  instagramUrl,
}: {
  doorDashUrl: string;
  instagramUrl?: string;
}) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Lock body scroll while the mobile menu is open
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const solid = scrolled || open;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        solid
          ? "border-b border-slate-200 bg-white/95 shadow-sm backdrop-blur"
          : "border-b border-transparent bg-transparent"
      }`}
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-3 sm:px-6">
        <a
          href="#top"
          className="flex items-center gap-3"
          onClick={() => setOpen(false)}
        >
          <span
            className={`flex h-11 w-11 items-center justify-center overflow-hidden rounded-xl ring-1 transition ${
              solid ? "bg-brand-navy ring-slate-200" : "bg-white/10 ring-white/25"
            }`}
          >
            <Image
              src="/NuyoRican Food Truck Icon.png"
              alt="NuyoRican Food Truck logo"
              width={44}
              height={44}
              className="h-9 w-9 object-contain"
              priority
            />
          </span>
          <span className="leading-none">
            <span
              className={`block font-display text-lg tracking-wide ${
                solid ? "text-brand-navy" : "text-white"
              }`}
            >
              NUYORICAN
            </span>
            <span
              className={`block text-[10px] font-semibold uppercase tracking-[0.28em] ${
                solid ? "text-brand-red" : "text-red-300"
              }`}
            >
              Food Truck
            </span>
          </span>
        </a>

        {/* Desktop links */}
        <div className="hidden items-center gap-8 md:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={`text-sm font-semibold transition hover:opacity-70 ${
                solid ? "text-slate-700" : "text-white/90"
              }`}
            >
              {link.label}
            </a>
          ))}
        </div>

        <div className="hidden items-center gap-3 md:flex">
          {instagramUrl ? (
            <a
              href={instagramUrl}
              target="_blank"
              rel="noreferrer"
              aria-label="Instagram"
              className={`grid h-10 w-10 place-items-center rounded-full border transition ${
                solid
                  ? "border-slate-200 text-slate-600 hover:bg-slate-50"
                  : "border-white/30 text-white hover:bg-white/10"
              }`}
            >
              <InstagramIcon />
            </a>
          ) : null}
          <a
            href={doorDashUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center justify-center rounded-full bg-brand-red px-5 py-2.5 text-sm font-bold text-white shadow-md shadow-red-600/20 transition hover:bg-red-700"
          >
            Order Now
          </a>
        </div>

        {/* Mobile toggle */}
        <button
          type="button"
          aria-label="Toggle menu"
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
          className={`grid h-11 w-11 place-items-center rounded-xl border transition md:hidden ${
            solid
              ? "border-slate-200 text-slate-800"
              : "border-white/25 text-white"
          }`}
        >
          {open ? <CloseIcon /> : <MenuIcon />}
        </button>
      </nav>

      {/* Mobile dropdown */}
      {open && (
        <div className="md:hidden">
          <div className="mx-4 mb-4 rounded-2xl border border-slate-200 bg-white p-4 shadow-xl">
            <div className="flex flex-col">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="rounded-xl px-3 py-3 text-base font-semibold text-slate-800 transition hover:bg-slate-50"
                >
                  {link.label}
                </a>
              ))}
            </div>
            <div className="mt-3 grid grid-cols-1 gap-2">
              <a
                href={doorDashUrl}
                target="_blank"
                rel="noreferrer"
                onClick={() => setOpen(false)}
                className="inline-flex items-center justify-center rounded-xl bg-brand-red px-5 py-3 font-bold text-white shadow-md transition hover:bg-red-700"
              >
                Order on DoorDash
              </a>
              {instagramUrl ? (
                <a
                  href={instagramUrl}
                  target="_blank"
                  rel="noreferrer"
                  onClick={() => setOpen(false)}
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 px-5 py-3 font-semibold text-slate-800 transition hover:bg-slate-50"
                >
                  <InstagramIcon /> Instagram
                </a>
              ) : null}
            </div>
          </div>
        </div>
      )}
      <div className="flag-stripe h-0.5 w-full opacity-90" />
    </header>
  );
}

function MenuIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M4 7h16M4 12h16M4 17h16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

function CloseIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

function InstagramIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <rect x="3" y="3" width="18" height="18" rx="5" stroke="currentColor" strokeWidth="1.8" />
      <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="1.8" />
      <circle cx="17.5" cy="6.5" r="1.2" fill="currentColor" />
    </svg>
  );
}
