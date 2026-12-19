"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import type { AwardEntry } from "@/data/site";
import { EDITORIAL_EASE } from "@/components/MotionPrimitives";

const FILTERS = [
  "All",
  "International",
  "National & State",
  "Academic & Community",
] as const;

export function RecognitionLedger({ awards }: { awards: AwardEntry[] }) {
  const [filter, setFilter] = useState<(typeof FILTERS)[number]>("All");

  const visible =
    filter === "All" ? awards : awards.filter((a) => a.category === filter);

  return (
    <div>
      {/* Minimal Filter Tabs — horizontal swipe strip on mobile */}
      <div
        role="tablist"
        aria-label="Filter awards by category"
        className="flex flex-nowrap sm:flex-wrap items-center gap-x-6 sm:gap-x-8 gap-y-3 overflow-x-auto no-scrollbar -mx-5 px-5 sm:mx-0 sm:px-0 pb-3.5 sm:pb-5 mb-2 border-b border-[#171412]/16"
      >
        {FILTERS.map((cat) => {
          const active = filter === cat;
          const count =
            cat === "All"
              ? awards.length
              : awards.filter((a) => a.category === cat).length;

          return (
            <button
              key={cat}
              role="tab"
              aria-selected={active}
              type="button"
              onClick={() => setFilter(cat)}
              className={`relative shrink-0 whitespace-nowrap min-h-[40px] pb-2 font-mono text-[10.5px] sm:text-[11px] uppercase tracking-[0.16em] sm:tracking-[0.18em] transition-colors cursor-pointer ${
                active ? "text-[#5E1924]" : "text-[#655A51] hover:text-[#171412]"
              }`}
            >
              {cat}{" "}
              <span className="text-[10px] opacity-70">({count})</span>
              {active ? (
                <motion.span
                  layoutId="awards-tab-underline"
                  transition={{ duration: 0.3, ease: EDITORIAL_EASE }}
                  className="absolute left-0 right-0 -bottom-px h-[1.5px] bg-[#9E7B3B]"
                />
              ) : null}
            </button>
          );
        })}
      </div>

      {/* Archival Ledger Rows */}
      <div className="divide-y divide-[#171412]/14 border-b border-[#171412]/14">
        <AnimatePresence mode="popLayout">
          {visible.map((award) => (
            <motion.article
              key={award.id}
              layout
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.32, ease: EDITORIAL_EASE }}
              className="grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 py-8 sm:py-10 items-baseline"
            >
              <div className="md:col-span-2 flex md:flex-col items-baseline gap-3 md:gap-1.5">
                <span className="font-serif text-[2rem] leading-none text-[#5E1924]">
                  {award.year}
                </span>
                <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#7A5C24]">
                  {award.category}
                </span>
              </div>

              <div className="md:col-span-5">
                <h3 className="font-serif text-[1.6rem] sm:text-[1.8rem] leading-[1.16] text-[#171412]">
                  {award.title}
                </h3>
                <p className="mt-2 font-mono text-[11px] uppercase tracking-[0.14em] text-[#655A51]">
                  {award.organisation}
                  {award.location ? ` · ${award.location}` : ""}
                </p>
              </div>

              <div className="md:col-span-5 flex flex-col gap-3">
                <p className="text-[15px] leading-[1.68] text-[#3A332E]">
                  {award.summary}
                </p>
                {award.sourceUrl ? (
                  <a
                    href={award.sourceUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="self-start inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.16em] text-[#5E1924] hover:underline underline-offset-4"
                  >
                    {award.sourceLabel ?? "Source"}
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                ) : null}
              </div>
            </motion.article>
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
}
