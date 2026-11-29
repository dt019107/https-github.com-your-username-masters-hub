"use client";

import React, { useRef, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Navbar } from "@/components/sections/Navbar";
import { PrimaryButton } from "@/components/ui/Button";
import { MagneticWrap } from "@/components/ui/MotionPrimitives";

const HERO_PHOTOS = [
  { src: "./assets/25326.png", bg: "bg-[#ffe6cd]", alt: "Creative professional smiling", hideOnMobile: true },
  { src: "./assets/9e8f8.png", bg: "bg-[#fff4c4]", alt: "Designer working on laptop", hideOnMobile: false },
  { src: "./assets/9e16a.png", bg: "bg-[#f5f3ff]", alt: "Software developer portrait", hideOnMobile: false },
  { src: "./assets/1f9fe.png", bg: "bg-[#c3faf5]", alt: "Product strategist portrait", hideOnMobile: false },
  { src: "./assets/25326.png", bg: "bg-[#fde0f0]", alt: "Marketing specialist portrait", hideOnMobile: false },
  { src: "./assets/1f9fe.png", bg: "bg-[#ffc6c6]", alt: "UI designer portrait", hideOnMobile: true },
];

const HEADLINE_WORDS = ["Showcase", "Your", "Mastery.", "Get", "Connected"];
const EASE_OUT: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const [skillQuery, setSkillQuery] = useState("");
  const [locationQuery, setLocationQuery] = useState("");
  const [searchMessage, setSearchMessage] = useState<string | null>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });
  const yEven = useTransform(scrollYProgress, [0, 1], [0, -28]);
  const yOdd = useTransform(scrollYProgress, [0, 1], [0, 22]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const skill = skillQuery.trim() || "UX Designer";
    const loc = locationQuery.trim() || "Liverpool, USA";
    setSearchMessage(`Showing top masters for “${skill}” in ${loc}`);
    document.getElementById("masters")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section ref={sectionRef} className="relative overflow-hidden bg-white">
      <Navbar />

      <div className="relative z-10 mx-auto max-w-[1280px] px-4 sm:px-6 pt-10 pb-12 md:px-8 lg:pt-20 lg:pb-24">
        {/* Hero Copy with Masked Word Reveal */}
        <div className="mx-auto flex max-w-[920px] flex-col items-center gap-6 text-center">
          <h1 className="font-display flex flex-wrap items-center justify-center gap-x-[0.25em] gap-y-1 text-[clamp(2.25rem,5.5vw,5rem)] font-medium leading-[1.05] tracking-[-0.025em] text-[#1c1c1e]">
            {HEADLINE_WORDS.map((word, idx) => (
              <span key={word} className="inline-block overflow-hidden pb-1">
                <motion.span
                  initial={{ y: "105%", opacity: 0 }}
                  animate={{ y: "0%", opacity: 1 }}
                  transition={{
                    duration: 0.65,
                    delay: idx * 0.06,
                    ease: EASE_OUT,
                  }}
                  className="inline-block"
                >
                  {word}
                </motion.span>
              </span>
            ))}
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.34, ease: EASE_OUT }}
            className="max-w-[520px] text-lg font-normal leading-[1.5] text-[#555a6a]"
          >
            Create your profile, showcase your skills, and let employers find you.
          </motion.p>
        </div>

        {/* Search Bar */}
        <motion.form
          onSubmit={handleSearch}
          aria-label="Search masters by skill and location"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.42, ease: EASE_OUT }}
          className="mx-auto mt-10 flex max-w-[680px] flex-col gap-3 sm:flex-row sm:items-center"
        >
          <div className="flex flex-1 flex-col gap-3 rounded-[8px] border border-[#c7cad5] bg-white px-4 py-2.5 sm:flex-row sm:items-center sm:gap-4 transition-colors duration-150 focus-within:border-2 focus-within:border-[#4262ff]">
            <div className="flex flex-1 items-center gap-2">
              <img src="./assets/e8de4.svg" alt="" className="size-5 shrink-0 opacity-70" />
              <label htmlFor="hero-skill-input" className="sr-only">
                Skill or job title
              </label>
              <input
                id="hero-skill-input"
                type="text"
                value={skillQuery}
                onChange={(e) => setSkillQuery(e.target.value)}
                placeholder="e.g. UX Designer"
                className="w-full bg-transparent text-base font-normal text-[#1c1c1e] placeholder:text-[#8e91a0] focus:outline-none"
              />
            </div>

            <div aria-hidden="true" className="hidden h-6 w-px bg-[#e0e2e8] sm:block" />

            <div className="flex flex-1 items-center gap-2">
              <img src="./assets/03d32.svg" alt="" className="size-5 shrink-0 opacity-70" />
              <label htmlFor="hero-location-input" className="sr-only">
                Location
              </label>
              <input
                id="hero-location-input"
                type="text"
                value={locationQuery}
                onChange={(e) => setLocationQuery(e.target.value)}
                placeholder="e.g. Liverpool, USA"
                className="w-full bg-transparent text-base font-normal text-[#1c1c1e] placeholder:text-[#8e91a0] focus:outline-none"
              />
            </div>
          </div>

          <MagneticWrap className="w-full sm:w-auto">
            <PrimaryButton type="submit" className="h-[46px] w-full sm:w-auto shrink-0 px-7">
              Search
            </PrimaryButton>
          </MagneticWrap>
        </motion.form>

        {searchMessage && (
          <motion.p
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            role="status"
            aria-live="polite"
            className="mt-3 text-center text-sm font-medium text-[#4262ff]"
          >
            {searchMessage}
          </motion.p>
        )}

        {/* Bottom 6-photo strip with scroll-linked opposing parallax */}
        <div className="mt-12 sm:mt-16 grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-6 lg:gap-5">
          {HERO_PHOTOS.map((photo, idx) => (
            <motion.div
              key={idx}
              style={{ y: idx % 2 === 0 ? yEven : yOdd }}
              initial={{ opacity: 0, y: 28 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.45 + idx * 0.05, ease: EASE_OUT }}
              whileHover={{ y: -8, scale: 1.02 }}
              className={`${photo.bg} group relative h-[200px] sm:h-[260px] lg:h-[310px] overflow-hidden rounded-[16px] border border-[#eef0f3] shadow-[0_12px_32px_-4px_rgba(5,0,56,0.08)] ${
                photo.hideOnMobile ? "hidden sm:block" : ""
              }`}
            >
              <img
                src={photo.src}
                alt={photo.alt}
                className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
