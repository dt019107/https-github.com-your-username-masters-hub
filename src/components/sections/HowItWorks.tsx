"use client";

import React from "react";
import { motion } from "framer-motion";
import { CountUp, Reveal } from "@/components/ui/MotionPrimitives";

const STEPS = [
  {
    number: "01",
    title: "Sign Up and create Account",
    description: "Fill out your details and showcase your skills.",
    icon: "./assets/a1961.svg",
    iconBg: "bg-[#fff4c4]",
    numberRight: false,
  },
  {
    number: "02",
    title: "Upload Your Portfolio",
    description: "Add your resume, videos, and more.",
    icon: "./assets/b2172.svg",
    iconBg: "bg-[#c3faf5]",
    numberRight: true,
  },
  {
    number: "03",
    title: "Get Discovered",
    description: "Let employers find and contact you.",
    icon: "./assets/6b936.svg",
    iconBg: "bg-[#fde0f0]",
    numberRight: false,
  },
];

export function HowItWorks() {
  return (
    <section className="bg-white py-16 md:py-24">
      <div className="mx-auto grid max-w-[1280px] grid-cols-1 items-center gap-12 px-6 md:px-8 lg:grid-cols-2 lg:gap-16">
        {/* Left Steps */}
        <div className="flex flex-col gap-10">
          <Reveal>
            <h2 className="font-display text-[clamp(2.25rem,4vw,3.25rem)] font-medium leading-[1.12] tracking-[-0.02em] text-[#1c1c1e]">
              From Profile to Hire in Three Steps
            </h2>
          </Reveal>

          <div className="flex flex-col gap-5">
            {STEPS.map((step, idx) => (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, x: step.numberRight ? 24 : -24 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className={`flex items-center gap-4 sm:gap-6 ${
                  step.numberRight ? "flex-row-reverse" : "flex-row"
                }`}
              >
                <span
                  aria-hidden="true"
                  className="font-display hidden sm:block text-[72px] lg:text-[96px] font-medium leading-none tracking-[-0.03em] text-[#1c1c1e] opacity-10 select-none"
                >
                  {step.number}
                </span>

                <motion.div
                  whileHover={{ y: -4 }}
                  className="flex flex-1 items-center gap-4 rounded-[16px] border border-[#eef0f3] bg-white p-6 shadow-[0_4px_12px_rgba(5,0,56,0.06)]"
                >
                  <div
                    className={`flex size-14 shrink-0 items-center justify-center rounded-[12px] ${step.iconBg}`}
                  >
                    <img src={step.icon} alt="" className="size-6" />
                  </div>
                  <div className="flex flex-col gap-1">
                    <h3 className="font-display text-[22px] font-medium leading-[1.25] text-[#1c1c1e]">
                      {step.title}
                    </h3>
                    <p className="text-sm sm:text-base font-normal leading-[1.5] text-[#555a6a]">
                      {step.description}
                    </p>
                  </div>
                </motion.div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Right Collage */}
        <div className="relative mx-auto grid w-full max-w-[579px] grid-cols-12 gap-4 sm:gap-5">
          <div className="col-span-12 sm:col-span-5 flex flex-col gap-4 sm:gap-5">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6 }}
              className="h-[240px] sm:h-[339px] overflow-hidden rounded-[16px] border border-[#eef0f3] shadow-[0_12px_32px_-4px_rgba(5,0,56,0.08)]"
            >
              <img
                src="./assets/3375c.png"
                alt="Professional collaborating"
                className="h-full w-full object-cover"
              />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.94 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55, delay: 0.15 }}
              whileHover={{ y: -4 }}
              className="flex items-center gap-4 rounded-[16px] border border-[#eef0f3] bg-white p-4 shadow-[0_4px_12px_rgba(5,0,56,0.06)]"
            >
              <div className="flex -space-x-2">
                <img
                  src="./assets/be2b8.png"
                  alt=""
                  className="size-10 sm:size-12 rounded-full border-2 border-white object-cover"
                />
                <img
                  src="./assets/81705.png"
                  alt=""
                  className="size-10 sm:size-12 rounded-full border-2 border-white object-cover"
                />
                <img
                  src="./assets/d7925.png"
                  alt=""
                  className="size-10 sm:size-12 rounded-full border-2 border-white object-cover"
                />
              </div>
              <div className="flex flex-col">
                <span className="text-lg sm:text-xl font-semibold leading-tight text-[#4262ff]">
                  <CountUp to={10} suffix="K +" />
                </span>
                <span className="text-xs sm:text-sm font-medium text-[#555a6a]">
                  Job Seekers
                </span>
              </div>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, delay: 0.1 }}
            className="col-span-12 sm:col-span-7 h-[320px] sm:h-[493px] overflow-hidden rounded-[16px] border border-[#eef0f3] shadow-[0_12px_32px_-4px_rgba(5,0,56,0.08)]"
          >
            <img
              src="./assets/2cce8.png"
              alt="Master presenting portfolio"
              className="h-full w-full object-cover"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
