"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";

export const EDITORIAL_EASE = [0.22, 1, 0.36, 1] as const;

export function Reveal({
  children,
  className = "",
  delay = 0,
  y = 18,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  y?: number;
}) {
  const reduced = useReducedMotion();

  if (reduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: "some" }}
      transition={{ duration: 0.72, delay, ease: EDITORIAL_EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function DrawRule({
  className = "",
  delay = 0,
  tone = "hairline",
}: {
  className?: string;
  delay?: number;
  tone?: "hairline" | "gold" | "burgundy" | "light";
}) {
  const reduced = useReducedMotion();
  const bg =
    tone === "gold"
      ? "bg-[#9E7B3B]/60"
      : tone === "burgundy"
        ? "bg-[#5E1924]/70"
        : tone === "light"
          ? "bg-[#FAF7F1]/25"
          : "bg-[#171412]/15";

  if (reduced) {
    return <div className={`h-px w-full ${bg} ${className}`} aria-hidden="true" />;
  }

  return (
    <motion.div
      initial={{ scaleX: 0 }}
      whileInView={{ scaleX: 1 }}
      viewport={{ once: true, amount: "some" }}
      transition={{ duration: 0.9, delay, ease: EDITORIAL_EASE }}
      style={{ transformOrigin: "left center" }}
      className={`h-px w-full ${bg} ${className}`}
      aria-hidden="true"
    />
  );
}

export function PageHero({
  eyebrow,
  title,
  italicWord,
  lead,
  meta,
}: {
  eyebrow: string;
  title: string;
  italicWord?: string;
  lead: string;
  meta?: string;
}) {
  return (
    <section className="relative pt-10 pb-10 sm:pt-14 sm:pb-14 md:pt-24 md:pb-20 rule-b">
      <div className="mx-auto max-w-[1380px] px-5 sm:px-10 lg:px-14">
        <Reveal y={10}>
          <div className="flex flex-wrap items-center justify-between gap-3 mb-6 sm:mb-8">
            <span className="font-mono text-[10.5px] sm:text-[11px] uppercase tracking-[0.18em] sm:tracking-[0.22em] text-[#7A5C24] flex items-center gap-2.5 sm:gap-3">
              <span className="inline-block w-6 sm:w-8 h-px bg-[#9E7B3B]" aria-hidden="true" />
              {eyebrow}
            </span>
            {meta ? (
              <span className="font-mono text-[10.5px] sm:text-[11px] uppercase tracking-[0.14em] sm:tracking-[0.16em] text-[#655A51]">
                {meta}
              </span>
            ) : null}
          </div>
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-8 lg:gap-12 items-end">
          <Reveal delay={0.06} className="lg:col-span-8">
            <h1 className="font-serif font-normal text-[#171412] text-[clamp(2.45rem,6vw,5.4rem)] leading-[1] sm:leading-[0.98] tracking-[-0.02em]">
              {title}
              {italicWord ? (
                <>
                  {" "}
                  <em className="italic text-[#5E1924] font-normal">{italicWord}</em>
                </>
              ) : null}
            </h1>
          </Reveal>

          <Reveal delay={0.14} className="lg:col-span-4 lg:pb-2">
            <p className="text-[1rem] sm:text-[1.0625rem] md:text-[1.125rem] leading-[1.66] text-[#3A332E] max-w-[44ch]">
              {lead}
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
