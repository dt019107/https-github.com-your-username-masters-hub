"use client";

import React from "react";
import { motion } from "framer-motion";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Reveal } from "@/components/ui/MotionPrimitives";

const TRACK_1_LOGOS = [
  { src: "./assets/df654.png", alt: "Partner brand 1", padded: true },
  { src: "./assets/80547.svg", alt: "Partner brand 2" },
  { src: "./assets/c8b38.svg", alt: "Partner brand 3" },
  { src: "./assets/0f3c2.svg", alt: "Partner brand 4" },
  { src: "./assets/f009d.png", alt: "Partner brand 5", padded: true },
  { src: "./assets/4acf0.svg", alt: "Partner brand 6" },
  { src: "./assets/98b83.png", alt: "Partner brand 7", padded: true },
  { src: "./assets/6f90a.svg", alt: "Spotify", circleBg: "bg-[#1ed760]" },
  { src: "./assets/906a5.png", alt: "Partner brand 9", padded: true },
  { src: "./assets/9aa9c.svg", alt: "Partner brand 10" },
  { src: "./assets/eb086.svg", alt: "Partner brand 11", darkBg: true },
];

const TRACK_2_LOGOS = [
  { src: "./assets/51d69.png", alt: "Partner brand 12", padded: false },
  { src: "./assets/bc347.svg", alt: "Partner brand 13" },
  { src: "./assets/dfed5.svg", alt: "Partner brand 14" },
  { src: "./assets/9c759.svg", alt: "Partner brand 16" },
  { src: "./assets/088b7.svg", alt: "Partner brand 17" },
  { src: "./assets/7e202.svg", alt: "Twitter", circleBg: "bg-[#1da1f2]" },
  { src: "./assets/8df3a.svg", alt: "Discord", circleBg: "bg-[#5865f2]" },
  { src: "./assets/4641c.png", alt: "Partner brand 20", padded: true },
  { src: "./assets/bfbba.png", alt: "Partner brand 21", padded: false },
];

function LogoCircle({
  src,
  alt,
  padded,
  darkBg,
  circleBg,
}: {
  src: string;
  alt: string;
  padded?: boolean;
  darkBg?: boolean;
  circleBg?: string;
}) {
  const bgClass = circleBg ?? (darkBg ? "bg-[#1c1c1e]" : "bg-white");
  return (
    <motion.div
      whileHover={{ scale: 1.12, y: -3 }}
      className={`flex size-[64px] shrink-0 items-center justify-center overflow-hidden rounded-full border border-[#eef0f3] shadow-[0_1px_2px_0_rgba(5,0,56,0.04)] ${bgClass}`}
    >
      <img
        src={src}
        alt={alt}
        className={padded ? "size-8 object-contain" : "size-full object-cover"}
      />
    </motion.div>
  );
}

export function Clients() {
  return (
    <section id="clients" className="relative bg-[#f7f8fa] py-16 md:py-24 overflow-hidden">
      <div className="mx-auto flex max-w-[1280px] flex-col items-center gap-12 px-6 md:px-8">
        <Reveal>
          <SectionHeader
            title="We are happy to work with incredible clients"
            subtitle="Fortune 500 companies and renowned global brands place their trust in our products, solutions, and bespoke software development services."
            maxWidthClass="max-w-[680px]"
          />
        </Reveal>

        {/* Dual-track infinite marquee with edge fade masks */}
        <div className="relative w-full overflow-hidden py-2 [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
          <div className="flex flex-col gap-6">
            <motion.div
              animate={{ x: ["0%", "-50%"] }}
              transition={{ duration: 28, repeat: Infinity, ease: "linear" }}
              className="flex w-max items-center gap-8 md:gap-12"
            >
              {[...TRACK_1_LOGOS, ...TRACK_1_LOGOS].map((logo, i) => (
                <LogoCircle key={`t1-${i}`} {...logo} />
              ))}
            </motion.div>

            <motion.div
              animate={{ x: ["-50%", "0%"] }}
              transition={{ duration: 32, repeat: Infinity, ease: "linear" }}
              className="flex w-max items-center gap-8 md:gap-12"
            >
              {[...TRACK_2_LOGOS, ...TRACK_2_LOGOS].map((logo, i) => (
                <LogoCircle key={`t2-${i}`} {...logo} />
              ))}
            </motion.div>
          </div>
        </div>
      </div>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-b from-transparent to-white"
      />
    </section>
  );
}
