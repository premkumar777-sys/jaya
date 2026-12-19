"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import type { MediaItem } from "@/data/site";
import { EDITORIAL_EASE } from "@/components/MotionPrimitives";

const MEDIA_FILTERS = ["All", "Press", "Video"] as const;

export function MediaArchive({ items }: { items: MediaItem[] }) {
  const [filter, setFilter] = useState<(typeof MEDIA_FILTERS)[number]>("All");

  const visible =
    filter === "All" ? items : items.filter((item) => item.type === filter);

  return (
    <div>
      <div
        role="tablist"
        aria-label="Filter media coverage"
        className="flex flex-wrap items-center gap-x-8 gap-y-3 pb-5 mb-2 border-b border-[#171412]/16"
      >
        {MEDIA_FILTERS.map((cat) => {
          const active = filter === cat;
          const count =
            cat === "All" ? items.length : items.filter((i) => i.type === cat).length;

          return (
            <button
              key={cat}
              role="tab"
              aria-selected={active}
              type="button"
              onClick={() => setFilter(cat)}
              className={`relative pb-2 font-mono text-[11px] uppercase tracking-[0.18em] transition-colors cursor-pointer ${
                active ? "text-[#5E1924]" : "text-[#655A51] hover:text-[#171412]"
              }`}
            >
              {cat} <span className="text-[10px] opacity-70">({count})</span>
              {active ? (
                <motion.span
                  layoutId="media-tab-underline"
                  transition={{ duration: 0.3, ease: EDITORIAL_EASE }}
                  className="absolute left-0 right-0 -bottom-px h-[1.5px] bg-[#9E7B3B]"
                />
              ) : null}
            </button>
          );
        })}
      </div>

      <div className="divide-y divide-[#171412]/14 border-b border-[#171412]/14">
        <AnimatePresence mode="popLayout">
          {visible.map((item) => (
            <motion.article
              key={item.id}
              layout
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.3, ease: EDITORIAL_EASE }}
            >
              <a
                href={item.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 py-8 sm:py-10 items-baseline transition-colors hover:bg-[#EFE8DA]/55 px-2 sm:px-4 -mx-2 sm:-mx-4"
              >
                <div className="md:col-span-3 flex flex-col gap-1">
                  <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#5E1924]">
                    {item.outlet}
                  </span>
                  <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#655A51]">
                    {item.date} · {item.type}
                  </span>
                </div>

                <div className="md:col-span-8">
                  <h3 className="font-serif text-[1.55rem] sm:text-[1.85rem] leading-[1.18] text-[#171412] group-hover:text-[#5E1924] transition-colors">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-[15px] leading-[1.65] text-[#3A332E] max-w-[60ch]">
                    {item.summary}
                  </p>
                </div>

                <div className="md:col-span-1 flex md:justify-end">
                  <ArrowUpRight className="h-5 w-5 text-[#7A5C24] transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
                </div>
              </a>
            </motion.article>
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
}
