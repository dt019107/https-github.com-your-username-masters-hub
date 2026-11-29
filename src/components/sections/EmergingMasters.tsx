"use client";

import React, { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { MASTER_CATEGORIES, MASTERS_DATA } from "@/data/landingData";
import { PillArrowButton } from "@/components/ui/Button";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { MagneticWrap, Reveal, TiltCard } from "@/components/ui/MotionPrimitives";

export function EmergingMasters() {
  const [activeCategory, setActiveCategory] = useState<string>("UI Designer");
  const [showAll, setShowAll] = useState(false);

  const displayedMasters = useMemo(() => {
    const idx = MASTER_CATEGORIES.findIndex((c) => c.id === activeCategory);
    if (idx <= 0 || activeCategory === "UI Designer") {
      return showAll ? MASTERS_DATA : MASTERS_DATA.slice(0, 8);
    }
    const rotated = [...MASTERS_DATA.slice(idx), ...MASTERS_DATA.slice(0, idx)];
    return showAll ? rotated : rotated.slice(0, 8);
  }, [activeCategory, showAll]);

  return (
    <section id="masters" className="bg-[#f7f8fa] py-16 md:py-24">
      <div className="mx-auto flex max-w-[1280px] flex-col items-center gap-10 px-6 md:px-8">
        <Reveal>
          <SectionHeader
            title={
              <>
                Discover the
                <br />
                Emerging Masters
              </>
            }
            subtitle="Browse vetted specialists by discipline, verified ratings, and toolset."
          />
        </Reveal>

        {/* Miro Pill Tabs with Shared layoutId Slide */}
        <div
          role="tablist"
          aria-label="Master categories"
          className="flex w-full flex-nowrap items-center justify-start overflow-x-auto pb-1 sm:flex-wrap sm:justify-center sm:overflow-visible gap-2.5"
        >
          {MASTER_CATEGORIES.map((cat) => {
            const isActive = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                role="tab"
                type="button"
                aria-selected={isActive}
                onClick={() => setActiveCategory(cat.id)}
                className={`relative inline-flex shrink-0 items-center gap-2 rounded-full border px-4 py-2.5 text-sm font-medium whitespace-nowrap transition-colors cursor-pointer ${
                  isActive
                    ? "border-transparent text-white"
                    : "border-[#e0e2e8] bg-white text-[#6b6f7e] hover:border-[#c7cad5] hover:text-[#1c1c1e]"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="miro-active-pill"
                    transition={{ type: "spring", stiffness: 400, damping: 30 }}
                    className="absolute inset-0 rounded-full bg-[#1c1c1e]"
                    aria-hidden="true"
                  />
                )}
                <img
                  src={cat.icon}
                  alt=""
                  className={`relative z-10 size-4 shrink-0 ${isActive ? "brightness-0 invert" : ""}`}
                />
                <span className="relative z-10">{cat.label}</span>
              </button>
            );
          })}
        </div>

        {/* Masters Grid with 3D Tilt Cards */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory}
            role="tabpanel"
            aria-label={`${activeCategory} masters`}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.22 }}
            className="grid w-full grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4"
          >
            {displayedMasters.map((master, i) => {
              const isFeatured = Boolean(master.featured);
              return (
                <motion.div
                  key={master.id}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: i * 0.035 }}
                >
                  <TiltCard>
                    <article
                      className={`relative flex h-full flex-col items-center justify-center gap-5 rounded-[16px] p-6 transition-shadow duration-200 ${
                        isFeatured
                          ? "border-2 border-[#4262ff] bg-[#f5f3ff] shadow-[0_12px_32px_-4px_rgba(5,0,56,0.08)]"
                          : "border border-[#eef0f3] bg-white hover:shadow-[0_12px_28px_-4px_rgba(5,0,56,0.08)]"
                      }`}
                    >
                      {isFeatured && (
                        <span className="absolute top-3 right-3 rounded-full bg-[#ffd02f] px-2.5 py-0.5 text-[12px] font-semibold text-[#1c1c1e]">
                          Top Rated
                        </span>
                      )}

                      <div className="relative flex w-full max-w-[185px] flex-col items-center gap-2">
                        <div className="relative size-16">
                          <img
                            src={master.avatar}
                            alt={master.name}
                            width={64}
                            height={64}
                            className="size-16 rounded-full object-cover"
                          />
                          {master.verified && (
                            <img
                              src="./assets/3c9e3.svg"
                              alt="Verified master"
                              className="absolute right-0 bottom-0 size-3.5"
                            />
                          )}
                        </div>

                        <div className="flex items-center justify-center gap-1.5 px-2">
                          <img src="./assets/97465.svg" alt="" className="size-[15px]" />
                          <p className="text-sm text-[#2c2c34]">
                            <span className="font-semibold">{master.rating}</span>{" "}
                            <span className="text-xs text-[#6b6f7e]">({master.reviews})</span>
                          </p>
                        </div>

                        <div className="text-center">
                          <h3 className="truncate text-[20px] font-medium leading-[1.3] text-[#1c1c1e]">
                            {master.name}
                          </h3>
                          <p className="text-[13px] font-normal leading-[1.4] text-[#6b6f7e]">
                            {master.role}
                          </p>
                        </div>
                      </div>

                      <div className="flex flex-wrap items-center justify-center gap-1.5">
                        {master.skills.map((skill) => (
                          <span
                            key={skill}
                            className={`rounded-full px-3 py-1 text-xs font-medium leading-[1.4] ${
                              isFeatured
                                ? "bg-white text-[#4262ff] border border-[#e0e2e8]"
                                : "bg-[#f7f8fa] text-[#555a6a] border border-[#eef0f3]"
                            }`}
                          >
                            {skill}
                          </span>
                        ))}
                      </div>
                    </article>
                  </TiltCard>
                </motion.div>
              );
            })}
          </motion.div>
        </AnimatePresence>

        <MagneticWrap>
          <PillArrowButton
            label={showAll ? "Show Less" : "View All"}
            variant="outline"
            onClick={() => setShowAll((prev) => !prev)}
          />
        </MagneticWrap>
      </div>
    </section>
  );
}
