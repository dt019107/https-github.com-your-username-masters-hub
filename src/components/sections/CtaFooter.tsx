"use client";

import React, { useState } from "react";
import { PrimaryButton } from "@/components/ui/Button";

const QUICK_LINKS = ["Pricing", "Jobs", "Employeer", "Careers", "Contact Us"];
const OTHER_LINKS = ["How it works", "Terms and condition", "Privacy Policy", "About Us"];
const ABOUT_LINKS = ["Company milestone", "Web mail", "Board of Directors", "Senior Management"];

const SOCIAL_ICONS = [
  { src: "./assets/29f08.svg", label: "Facebook" },
  { src: "./assets/1b40d.svg", label: "Twitter" },
  { src: "./assets/a6a01.svg", label: "LinkedIn" },
  { src: "./assets/134a8.svg", label: "Instagram" },
];

export function CtaFooter() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<string | null>(null);

  const handleJoin = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !email.includes("@")) {
      setStatus("Please enter a valid email address.");
      return;
    }
    setStatus("Thanks for joining! Check your inbox for next steps.");
    setEmail("");
  };

  return (
    <div id="cta" className="bg-white pt-8">
      {/* Miro Dark CTA Banner */}
      <div className="mx-auto max-w-[1280px] px-6 md:px-8 pb-16">
        <div className="rounded-[32px] bg-[#1c1c1e] px-6 py-14 text-white sm:px-12 md:py-20">
          <div className="mx-auto flex max-w-[680px] flex-col items-center gap-8 text-center">
            <div className="flex flex-col items-center gap-4">
              <h2 className="font-display text-[clamp(2rem,3.6vw,3rem)] font-medium leading-[1.12] tracking-[-0.02em] text-white">
                Join ambitious professionals and unlock your dream career today
              </h2>
              <p className="max-w-[561px] text-base sm:text-lg font-normal leading-[1.5] text-[#a5a8b5]">
                Unlock your true potential and discover a world of opportunities that align with
                your skills, interests, and aspirations
              </p>
            </div>

            <form
              onSubmit={handleJoin}
              className="flex w-full max-w-[520px] flex-col gap-3 sm:flex-row sm:items-center sm:gap-2.5"
            >
              <div className="flex flex-1 items-center gap-2 rounded-[8px] border border-[#c7cad5] bg-white px-4 py-2.5 focus-within:border-2 focus-within:border-[#4262ff]">
                <img src="./assets/68502.svg" alt="" className="size-5 shrink-0 opacity-70" />
                <label htmlFor="cta-email-input" className="sr-only">
                  Your email address
                </label>
                <input
                  id="cta-email-input"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Your mail address"
                  className="w-full bg-transparent text-base font-normal text-[#1c1c1e] placeholder:text-[#8e91a0] focus:outline-none"
                />
              </div>

              <PrimaryButton type="submit" variant="on-dark" className="h-[46px] shrink-0 px-7">
                Join Us
              </PrimaryButton>
            </form>

            {status && (
              <p role="status" aria-live="polite" className="text-sm font-medium text-[#ffd02f]">
                {status}
              </p>
            )}
          </div>
        </div>
      </div>

      {/* Miro Dark Footer Region */}
      <footer className="bg-[#1c1c1e] py-16 text-white">
        <div className="mx-auto flex max-w-[1280px] flex-col gap-14 px-6 md:px-8">
          <div className="grid grid-cols-2 gap-8 sm:gap-10 lg:grid-cols-12">
            {/* Brand + Office */}
            <div className="col-span-2 lg:col-span-5 flex flex-col gap-5">
              <a
                href="#"
                className="inline-flex items-center gap-2 text-[22px] font-semibold tracking-tight text-white"
              >
                <span className="inline-flex items-center justify-center rounded-[6px] bg-[#ffd02f] px-2 py-0.5 text-base font-semibold text-[#1c1c1e]">
                  MH.
                </span>
                <span className="font-display font-medium">Masters Hub</span>
              </a>

              <div className="text-sm leading-6 text-[#a5a8b5]">
                <p>
                  <strong className="font-semibold text-white">Corporate Head Office:</strong> 3787
                  Jerry Dove Drive, Florence, South Carolina, 29501, United States.
                </p>
                <p className="mt-4">
                  <strong className="font-semibold text-white">Phone:</strong> 843-496-7759
                </p>
                <p>
                  <strong className="font-semibold text-white">Fax:</strong> 02-222264303
                </p>
                <p>
                  <strong className="font-semibold text-white">Email:</strong>{" "}
                  <a href="mailto:info@mastershub.com" className="hover:text-[#ffd02f]">
                    info@mastershub.com
                  </a>
                </p>
              </div>
            </div>

            {/* Links Columns */}
            <nav aria-label="Quick Links" className="col-span-1 lg:col-span-2 flex flex-col gap-3">
              <h3 className="text-base font-medium text-white">Quick Links</h3>
              <ul className="flex flex-col gap-2 text-sm text-[#a5a8b5]">
                {QUICK_LINKS.map((link) => (
                  <li key={link}>
                    <a href="#" className="hover:text-white transition-colors">
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>

            <nav aria-label="Others" className="col-span-1 lg:col-span-3 flex flex-col gap-3">
              <h3 className="text-base font-medium text-white">Others</h3>
              <ul className="flex flex-col gap-2 text-sm text-[#a5a8b5]">
                {OTHER_LINKS.map((link) => (
                  <li key={link}>
                    <a href="#" className="hover:text-white transition-colors">
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>

            <nav aria-label="About us" className="col-span-2 sm:col-span-1 lg:col-span-2 flex flex-col gap-3">
              <h3 className="text-base font-medium text-white">About us</h3>
              <ul className="flex flex-col gap-2 text-sm text-[#a5a8b5]">
                {ABOUT_LINKS.map((link) => (
                  <li key={link}>
                    <a href="#" className="hover:text-white transition-colors">
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          <div className="flex flex-col items-center justify-between gap-4 border-t border-[#2c2c34] pt-8 sm:flex-row">
            <p className="text-xs font-medium text-[#a5a8b5]">©2024 All rights reserved</p>

            <div className="flex items-center gap-4">
              {SOCIAL_ICONS.map((icon) => (
                <a
                  key={icon.label}
                  href="#"
                  aria-label={icon.label}
                  className="flex size-9 items-center justify-center rounded-full border border-[#2c2c34] bg-[#2c2c34] transition-colors hover:border-[#ffd02f]"
                >
                  <img src={icon.src} alt="" className="size-4 brightness-0 invert" />
                </a>
              ))}
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
