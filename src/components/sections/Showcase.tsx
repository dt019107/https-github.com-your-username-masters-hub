"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { SHOWCASE_ITEMS } from "@/data/landingData";
import { Reveal } from "@/components/ui/MotionPrimitives";

export function Showcase() {
  const [activeIndex, setActiveIndex] = useState(1);

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + SHOWCASE_ITEMS.length) % SHOWCASE_ITEMS.length);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % SHOWCASE_ITEMS.length);
  };

  return (
    <section className="bg-white py-16 md:py-24">
      <div className="mx-auto flex max-w-[1280px] flex-col gap-10 px-6 md:px-8">
        <Reveal className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <h2 className="font-display text-[clamp(2.25rem,4vw,3.25rem)] font-medium leading-[1.12] tracking-[-0.02em] text-[#1c1c1e]">
            Top Talent portfolio Showcase
          </h2>

          <div className="flex items-center gap-3">
            <motion.button
              type="button"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={handlePrev}
              aria-label="Previous talent"
              className="flex size-11 items-center justify-center rounded-full border border-[#e0e2e8] bg-white transition-colors hover:bg-[#f7f8fa] cursor-pointer"
            >
              <img src="./assets/1054c.svg" alt="" className="size-4" />
            </motion.button>
            <motion.button
              type="button"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleNext}
              aria-label="Next talent"
              className="flex size-11 items-center justify-center rounded-full bg-[#1c1c1e] transition-colors hover:bg-[#2c2c34] cursor-pointer"
            >
              <img src="./assets/1824c.svg" alt="" className="size-4" />
            </motion.button>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {SHOWCASE_ITEMS.map((item, idx) => {
            const isHighlighted = idx === activeIndex;
            return (
              <motion.article
                key={item.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.18 }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                whileHover={{ y: -6 }}
                className={`group relative h-[380px] sm:h-[440px] lg:h-[540px] overflow-hidden rounded-[28px] border transition-shadow duration-300 ${
                  isHighlighted
                    ? "border-[#4262ff] ring-2 ring-[#4262ff] shadow-[0_12px_32px_-4px_rgba(5,0,56,0.12)]"
                    : "border-[#eef0f3]"
                }`}
              >
                <img
                  src={item.image}
                  alt={`${item.name} — ${item.role}`}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black/85"
                />

                <div className="absolute inset-x-7 bottom-7 flex items-end justify-between gap-4">
                  <div className="flex flex-col gap-1">
                    <h3 className="font-display text-2xl font-medium leading-[1.2] text-white">
                      {item.name}
                    </h3>
                    <p className="text-sm font-medium leading-5 text-[#eef0f3]">
                      {item.role}
                    </p>
                  </div>

                  <motion.button
                    type="button"
                    whileHover={{ scale: 1.08 }}
                    whileTap={{ scale: 0.92 }}
                    onClick={() => setActiveIndex(idx)}
                    aria-label={`Play ${item.name} portfolio`}
                    className={`flex size-12 shrink-0 items-center justify-center rounded-full transition-colors duration-200 cursor-pointer ${
                      isHighlighted ? "bg-[#ffd02f]" : "bg-white"
                    }`}
                  >
                    <img
                      src={isHighlighted ? "./assets/432e5.svg" : "./assets/432e5.svg"}
                      alt=""
                      className="size-4"
                    />
                  </motion.button>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
