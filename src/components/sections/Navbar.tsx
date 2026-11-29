"use client";

import React, { useEffect, useState } from "react";
import { PillArrowButton } from "@/components/ui/Button";
import { MagneticWrap, ScrollProgressBar } from "@/components/ui/MotionPrimitives";

const NAV_LINKS = [
  { label: "Create Resume", href: "#features" },
  { label: "Skillset", href: "#masters" },
  { label: "Partnered Job Board", href: "#clients" },
  { label: "Contact Us", href: "#cta" },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <header className="sticky top-0 z-30 w-full bg-white">
      {/* Miro-style Promo Banner */}
      <div className="bg-[#1c1c1e] px-4 py-2.5 text-center text-sm font-medium text-white">
        <div className="mx-auto flex max-w-[1280px] flex-wrap items-center justify-center gap-2.5">
          <span className="rounded-full bg-[#ffd02f] px-2.5 py-0.5 text-[13px] font-semibold text-[#1c1c1e]">
            NEW
          </span>
          <span>Showcase your mastery with verified video resumes and connect with hiring teams.</span>
          <a
            href="#masters"
            className="underline decoration-[#ffd02f] underline-offset-4 hover:text-[#ffd02f] transition-colors"
          >
            Explore masters
          </a>
        </div>
      </div>

      {/* Main White Nav */}
      <div className="border-b border-[#eef0f3] bg-white">
        <div className="mx-auto flex h-16 max-w-[1280px] items-center justify-between px-6 md:px-8">
          <a
            href="#"
            className="inline-flex items-center gap-2 text-[20px] font-semibold tracking-tight text-[#1c1c1e]"
            aria-label="MH. Masters Hub Home"
          >
            <span className="inline-flex items-center justify-center rounded-[6px] bg-[#ffd02f] px-2 py-0.5 text-base font-semibold text-[#1c1c1e]">
              MH.
            </span>
            <span className="font-display font-medium">Masters Hub</span>
          </a>

          <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-8">
            {NAV_LINKS.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="text-sm font-medium leading-6 text-[#1c1c1e] transition-colors hover:text-[#4262ff]"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="hidden lg:flex items-center gap-3">
            <MagneticWrap>
              <PillArrowButton
                label="Register Now"
                variant="dark"
                onClick={() => {
                  document.getElementById("cta")?.scrollIntoView({ behavior: "smooth" });
                }}
              />
            </MagneticWrap>
          </div>

          <button
            type="button"
            className="inline-flex lg:hidden size-11 items-center justify-center rounded-full border border-[#e0e2e8] bg-white text-[#1c1c1e]"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            onClick={() => setMobileOpen((prev) => !prev)}
          >
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            >
              {mobileOpen ? (
                <>
                  <path d="M18 6L6 18" />
                  <path d="M6 6l12 12" />
                </>
              ) : (
                <>
                  <path d="M4 7h16" />
                  <path d="M4 12h16" />
                  <path d="M4 17h16" />
                </>
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Live Scroll Progress Bar */}
      <ScrollProgressBar />

      {mobileOpen && (
        <div
          id="mobile-nav-drawer"
          className="lg:hidden border-b border-[#e0e2e8] bg-white px-6 py-5 shadow-[0_16px_48px_-8px_rgba(5,0,56,0.12)]"
        >
          <nav aria-label="Mobile navigation" className="flex flex-col gap-4">
            {NAV_LINKS.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="text-base font-medium text-[#1c1c1e] hover:text-[#4262ff]"
                onClick={() => setMobileOpen(false)}
              >
                {item.label}
              </a>
            ))}
            <div className="pt-2">
              <PillArrowButton
                label="Register Now"
                variant="dark"
                onClick={() => {
                  setMobileOpen(false);
                  document.getElementById("cta")?.scrollIntoView({ behavior: "smooth" });
                }}
              />
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
