"use client";

import React from "react";
import { motion } from "framer-motion";
import { PrimaryButton } from "@/components/ui/Button";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { CountUp, Reveal } from "@/components/ui/MotionPrimitives";

export function Features() {
  return (
    <section id="features" className="bg-white py-16 md:py-24 overflow-hidden">
      <div className="mx-auto flex max-w-[1280px] flex-col items-center gap-14 px-6 md:px-8">
        <Reveal>
          <SectionHeader
            title="Built for Proof of Skill"
            subtitle="Unlock your true potential and discover a world of opportunities that align with your skills, interests, and aspirations"
          />
        </Reveal>

        {/* Miro Pastel Sticky-Note Feature Cards + Whiteboard Mockup */}
        <div className="relative flex w-full max-w-[1040px] flex-col items-center gap-8 lg:h-[635px] lg:justify-center">
          {/* Concentric rings */}
          <div
            aria-hidden="true"
            className="pointer-events-none hidden lg:flex items-center justify-center absolute inset-0 opacity-60"
          >
            <motion.img
              src="./assets/d9c3c.svg"
              alt=""
              animate={{ rotate: 360 }}
              transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
              className="absolute size-[636px]"
            />
            <motion.img
              src="./assets/008d6.svg"
              alt=""
              animate={{ rotate: -360 }}
              transition={{ duration: 48, repeat: Infinity, ease: "linear" }}
              className="absolute size-[532px]"
            />
            <img src="./assets/b459b.svg" alt="" className="absolute size-[408px]" />
            <img src="./assets/9d33b.svg" alt="" className="absolute size-[286px]" />
          </div>

          {/* Center Whiteboard-Framed Video Resume Mockup */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            whileHover={{ y: -6 }}
            className="relative z-10 h-[380px] w-full max-w-[349px] overflow-hidden rounded-[16px] border border-[#eef0f3] bg-[#1c1c1e] shadow-[0_12px_32px_-4px_rgba(5,0,56,0.08)] sm:h-[460px] lg:max-w-[310px] xl:max-w-[349px] lg:h-[572px]"
          >
            <img
              src="./assets/2cce8.png"
              alt="Video Resume preview"
              className="h-full w-full object-cover"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black/75"
            />
            <div className="absolute inset-x-0 bottom-7 flex flex-col items-center gap-2">
              <span className="rounded-full bg-[#ffd02f] px-3 py-0.5 text-[12px] font-semibold text-[#1c1c1e]">
                Live Profile
              </span>
              <p className="font-display text-center text-[24px] font-medium text-white">
                Video Resume
              </p>
            </div>
          </motion.div>

          {/* 4 Miro Pastel Feature Cards */}
          <div className="grid w-full grid-cols-1 gap-4 sm:grid-cols-2 lg:contents">
            {/* Top-left: Coral Light */}
            <motion.div
              initial={{ opacity: 0, x: -24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55, delay: 0.1 }}
              whileHover={{ y: -6, rotate: -1 }}
              className="lg:absolute lg:left-0 lg:top-[130px] z-20 flex flex-col items-center gap-4 rounded-[28px] bg-[#ffc6c6] p-7 text-center text-[#1c1c1e] shadow-[0_4px_12px_rgba(5,0,56,0.06)] lg:w-[240px] xl:w-[272px]"
            >
              <img src="./assets/7e4c1.svg" alt="" className="size-11" />
              <div className="flex flex-col gap-1">
                <h3 className="text-[22px] font-medium leading-[1.3] text-[#1c1c1e]">
                  Showcase Work
                </h3>
                <p className="text-sm leading-[1.5] text-[#2c2c34]">
                  Showcase your project to stand out among all
                </p>
              </div>
              <PrimaryButton size="sm">Add Work</PrimaryButton>
            </motion.div>

            {/* Bottom-left: Canary Yellow with CountUp */}
            <motion.div
              initial={{ opacity: 0, x: -24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55, delay: 0.2 }}
              whileHover={{ y: -6, rotate: 1 }}
              className="lg:absolute lg:left-0 lg:top-[410px] z-20 flex items-center gap-4 rounded-[28px] bg-[#ffd02f] p-6 text-[#1c1c1e] shadow-[0_4px_12px_rgba(5,0,56,0.06)] lg:w-[240px] xl:w-[272px]"
            >
              <img src="./assets/5920d.svg" alt="" className="size-11 shrink-0" />
              <div className="flex flex-col">
                <span className="text-[28px] font-medium leading-[1.15] tracking-[-0.5px] text-[#1c1c1e]">
                  <CountUp to={100} suffix="K +" />
                </span>
                <span className="text-[13px] font-medium leading-[1.4] text-[#2c2c34]">
                  Worldwide Active Users
                </span>
              </div>
            </motion.div>

            {/* Top-right: Teal Light */}
            <motion.div
              initial={{ opacity: 0, x: 24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55, delay: 0.15 }}
              whileHover={{ y: -6, rotate: 1 }}
              className="lg:absolute lg:right-0 lg:top-[83px] z-20 flex items-center gap-3 rounded-[28px] bg-[#c3faf5] p-6 text-[#1c1c1e] shadow-[0_4px_12px_rgba(5,0,56,0.06)] lg:w-[240px] xl:w-[272px]"
            >
              <img src="./assets/dd488.svg" alt="" className="size-11 shrink-0" />
              <h3 className="text-[20px] font-medium leading-[1.3] text-[#1c1c1e]">
                Networking Opportunities
              </h3>
            </motion.div>

            {/* Bottom-right: Rose Light */}
            <motion.div
              initial={{ opacity: 0, x: 24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55, delay: 0.25 }}
              whileHover={{ y: -6, rotate: -1 }}
              className="lg:absolute lg:right-0 lg:top-[215px] z-20 flex flex-col items-center gap-4 rounded-[28px] bg-[#fde0f0] p-7 text-center text-[#1c1c1e] shadow-[0_4px_12px_rgba(5,0,56,0.06)] lg:w-[240px] xl:w-[272px]"
            >
              <img src="./assets/5b623.svg" alt="" className="size-11" />
              <div className="flex flex-col gap-1">
                <h3 className="text-[22px] font-medium leading-[1.3] text-[#1c1c1e]">
                  Resume Builder
                </h3>
                <p className="text-sm leading-[1.5] text-[#2c2c34]">
                  Create a professional resume using our built-in resume builder.
                </p>
              </div>
              <PrimaryButton size="sm">Build Resume</PrimaryButton>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
