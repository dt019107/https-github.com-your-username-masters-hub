"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { TESTIMONIALS } from "@/data/landingData";
import { Reveal } from "@/components/ui/MotionPrimitives";

export function Testimonials() {
  const [index, setIndex] = useState(0);
  const current = TESTIMONIALS[index];

  const handlePrev = () => {
    setIndex((prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
  };

  const handleNext = () => {
    setIndex((prev) => (prev + 1) % TESTIMONIALS.length);
  };

  return (
    <section className="bg-[#f7f8fa] py-16 md:py-24">
      <div className="mx-auto flex max-w-[1280px] flex-col gap-10 px-6 md:px-8">
        <Reveal>
          <h2 className="font-display text-[clamp(2.25rem,4vw,3.25rem)] font-medium leading-[1.12] tracking-[-0.02em] text-[#1c1c1e]">
            What our clients say
          </h2>
        </Reveal>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Dark Quote Card */}
          <div className="lg:col-span-7 flex flex-col items-center justify-center gap-10 rounded-[28px] bg-[#1c1c1e] px-6 py-12 text-center sm:px-12">
            <AnimatePresence mode="wait">
              <motion.div
                key={current.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.3 }}
                className="flex flex-col items-center gap-8"
              >
                <div className="flex flex-wrap items-center justify-center gap-3">
                  <span className="rounded-full bg-[#ffd02f] px-3 py-1 text-xs font-semibold text-[#1c1c1e]">
                    {current.author}
                  </span>
                  <span className="text-base font-medium text-[#a5a8b5]">
                    {current.role}
                  </span>
                </div>

                <blockquote className="font-display max-w-[528px] text-[clamp(1.5rem,3vw,2.25rem)] font-medium leading-[1.2] tracking-[-0.015em] text-white">
                  {current.quote}
                </blockquote>
              </motion.div>
            </AnimatePresence>

            <div className="flex items-center gap-3">
              <motion.button
                type="button"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={handlePrev}
                aria-label="Previous testimonial"
                className="flex size-11 items-center justify-center rounded-full border border-[#2c2c34] bg-[#2c2c34] transition-colors hover:bg-white group cursor-pointer"
              >
                <img src="./assets/1054c.svg" alt="" className="size-4 invert group-hover:invert-0" />
              </motion.button>
              <motion.button
                type="button"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={handleNext}
                aria-label="Next testimonial"
                className="flex size-11 items-center justify-center rounded-full bg-[#4262ff] transition-colors hover:bg-[#5b76fe] cursor-pointer"
              >
                <img src="./assets/1824c.svg" alt="" className="size-4" />
              </motion.button>
            </div>
          </div>

          {/* Right Media Card */}
          <div className="lg:col-span-5 relative h-[360px] sm:h-[440px] lg:h-[500px] overflow-hidden rounded-[28px] border border-[#eef0f3] shadow-[0_12px_32px_-4px_rgba(5,0,56,0.08)]">
            <AnimatePresence mode="wait">
              <motion.img
                key={current.id}
                src={current.videoPoster}
                alt={`${current.author} video testimonial`}
                initial={{ opacity: 0, scale: 1.04 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.35 }}
                className="h-full w-full object-cover"
              />
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
