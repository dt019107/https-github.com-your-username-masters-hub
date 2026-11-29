"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { FAQ_ITEMS } from "@/data/landingData";
import { Reveal } from "@/components/ui/MotionPrimitives";

export function Faq() {
  const [openId, setOpenId] = useState<string>("faq-4");

  const leftItems = FAQ_ITEMS.slice(0, 3);
  const rightItems = FAQ_ITEMS.slice(3);

  const renderCard = (item: (typeof FAQ_ITEMS)[number]) => {
    const isOpen = openId === item.id;
    const panelId = `${item.id}-panel`;
    const buttonId = `${item.id}-button`;

    return (
      <div
        key={item.id}
        className={`rounded-[16px] p-6 transition-all duration-200 ${
          isOpen
            ? "border-2 border-[#4262ff] bg-[#f5f3ff] shadow-[0_4px_12px_rgba(5,0,56,0.06)]"
            : "border border-[#e0e2e8] bg-white hover:border-[#c7cad5]"
        }`}
      >
        <button
          id={buttonId}
          type="button"
          aria-expanded={isOpen}
          aria-controls={panelId}
          onClick={() => setOpenId(isOpen ? "" : item.id)}
          className="flex w-full items-start gap-4 text-left cursor-pointer"
        >
          <span
            className={`flex size-10 shrink-0 items-center justify-center rounded-full text-sm font-semibold transition-colors ${
              isOpen
                ? "bg-[#ffd02f] text-[#1c1c1e]"
                : "bg-[#f7f8fa] text-[#555a6a] border border-[#e0e2e8]"
            }`}
          >
            {item.number}
          </span>

          <div className="flex flex-1 flex-col gap-2 pt-1">
            <span className="font-display text-[18px] sm:text-[20px] font-medium leading-[1.3] text-[#1c1c1e]">
              {item.question}
            </span>
          </div>

          <motion.img
            src={isOpen ? "./assets/577a5.svg" : "./assets/dcabf.svg"}
            alt=""
            animate={{ rotate: isOpen ? 180 : 0 }}
            transition={{ duration: 0.2 }}
            className="mt-2 size-5 shrink-0"
          />
        </button>

        <AnimatePresence initial={false}>
          {isOpen && (
            <motion.div
              id={panelId}
              role="region"
              aria-labelledby={buttonId}
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              className="overflow-hidden"
            >
              <div className="mt-3 pl-0 sm:pl-[56px] pr-0 sm:pr-6">
                <p className="text-sm sm:text-base font-normal leading-[1.5] text-[#555a6a]">
                  {item.answer}
                </p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    );
  };

  return (
    <section className="bg-white py-16 md:py-24">
      <div className="mx-auto flex max-w-[1280px] flex-col gap-12 px-6 md:px-8">
        <Reveal>
          <h2 className="font-display text-[clamp(2.25rem,4vw,3.25rem)] font-medium leading-[1.12] tracking-[-0.02em] text-[#1c1c1e]">
            Frequently asked Questions
          </h2>
        </Reveal>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2 lg:items-start">
          <div className="flex flex-col gap-5">{leftItems.map(renderCard)}</div>
          <div className="flex flex-col gap-5">{rightItems.map(renderCard)}</div>
        </div>
      </div>
    </section>
  );
}
