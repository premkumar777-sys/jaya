"use client";

import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import type { GalleryItem } from "@/data/site";
import { GALLERY_CATEGORIES } from "@/data/site";
import { EditorialPlate } from "@/components/EditorialPlate";
import { EDITORIAL_EASE } from "@/components/MotionPrimitives";

export function GalleryGrid({ items }: { items: GalleryItem[] }) {
  const [category, setCategory] = useState<(typeof GALLERY_CATEGORIES)[number]>("All");
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const visible =
    category === "All"
      ? items
      : items.filter((item) => item.category === category);

  const closeLightbox = useCallback(() => setActiveIndex(null), []);
  const showPrev = useCallback(
    () =>
      setActiveIndex((prev) =>
        prev === null ? null : (prev - 1 + visible.length) % visible.length
      ),
    [visible.length]
  );
  const showNext = useCallback(
    () =>
      setActiveIndex((prev) =>
        prev === null ? null : (prev + 1) % visible.length
      ),
    [visible.length]
  );

  useEffect(() => {
    if (activeIndex === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowLeft") showPrev();
      if (e.key === "ArrowRight") showNext();
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [activeIndex, closeLightbox, showPrev, showNext]);

  const activeItem = activeIndex !== null ? visible[activeIndex] : null;

  return (
    <div>
      {/* Filter Bar — horizontal swipe strip on mobile */}
      <div
        role="tablist"
        aria-label="Filter gallery photographs by category"
        className="flex flex-nowrap sm:flex-wrap items-center gap-x-6 sm:gap-x-7 gap-y-3 overflow-x-auto no-scrollbar -mx-5 px-5 sm:mx-0 sm:px-0 pb-3.5 sm:pb-5 mb-8 sm:mb-12 border-b border-[#171412]/16"
      >
        {GALLERY_CATEGORIES.map((cat) => {
          const active = category === cat;
          const count =
            cat === "All"
              ? items.length
              : items.filter((i) => i.category === cat).length;

          return (
            <button
              key={cat}
              role="tab"
              aria-selected={active}
              type="button"
              onClick={() => {
                setCategory(cat);
                setActiveIndex(null);
              }}
              className={`relative shrink-0 whitespace-nowrap min-h-[40px] pb-2 font-mono text-[10.5px] sm:text-[11px] uppercase tracking-[0.15em] sm:tracking-[0.16em] transition-colors cursor-pointer ${
                active ? "text-[#5E1924]" : "text-[#655A51] hover:text-[#171412]"
              }`}
            >
              {cat} <span className="text-[10px] opacity-70">({count})</span>
              {active ? (
                <motion.span
                  layoutId="gallery-tab-underline"
                  transition={{ duration: 0.3, ease: EDITORIAL_EASE }}
                  className="absolute left-0 right-0 -bottom-px h-[1.5px] bg-[#9E7B3B]"
                />
              ) : null}
            </button>
          );
        })}
      </div>

      {/* Editorial Contact Sheet Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12 items-start">
        <AnimatePresence mode="popLayout">
          {visible.map((item, idx) => (
            <motion.figure
              key={item.id}
              layout
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.97 }}
              transition={{ duration: 0.36, ease: EDITORIAL_EASE }}
              className="group"
            >
              <button
                type="button"
                onClick={() => setActiveIndex(idx)}
                className="block w-full text-left cursor-pointer focus-visible:outline-offset-4"
                aria-label={`Open ${item.title} in viewer`}
              >
                <div className="overflow-hidden border border-[#171412]/12 transition-transform duration-500 ease-out group-hover:-translate-y-1">
                  <EditorialPlate
                    plate={item.plate}
                    showHint={false}
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    aspectOverride={
                      item.plate.src && item.plate.aspect === "portrait"
                        ? "aspect-[4/5]"
                        : "aspect-[4/3]"
                    }
                  />
                </div>
                <figcaption className="mt-4 pt-3 border-t border-[#171412]/14">
                  <div className="flex items-center justify-between gap-2 mb-1">
                    <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#7A5C24]">
                      {item.plate.plateCode} · {item.year}
                    </span>
                    <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#655A51]">
                      {item.location}
                    </span>
                  </div>
                  <h3 className="font-serif text-[1.4rem] leading-[1.2] text-[#171412] group-hover:text-[#5E1924] transition-colors">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-[14px] leading-[1.55] text-[#584E45]">
                    {item.caption}
                  </p>
                </figcaption>
              </button>
            </motion.figure>
          ))}
        </AnimatePresence>
      </div>

      {/* Lightbox Viewer */}
      <AnimatePresence>
        {activeItem && activeIndex !== null ? (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={activeItem.title}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.24 }}
            className="fixed inset-0 z-[100] bg-[#180A0D]/95 backdrop-blur-sm flex items-center justify-center p-3 sm:p-8"
            onClick={closeLightbox}
          >
            <div
              className="relative w-full max-w-4xl max-h-[92dvh] overflow-y-auto bg-[#F6F1E7] text-[#171412] border border-[#CBB07A]/40 p-4 sm:p-8"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between gap-3 pb-3.5 mb-4 sm:pb-4 sm:mb-5 rule-b">
                <span className="font-mono text-[9.5px] sm:text-[10px] uppercase tracking-[0.16em] sm:tracking-[0.22em] text-[#7A5C24] leading-snug">
                  {activeItem.plate.plateCode} · {activeItem.category} ({activeIndex + 1}/{visible.length})
                </span>
                <button
                  type="button"
                  onClick={closeLightbox}
                  aria-label="Close photograph viewer"
                  className="inline-flex h-11 w-11 sm:h-9 sm:w-9 shrink-0 items-center justify-center border border-[#171412]/25 text-[#171412] hover:bg-[#5E1924] hover:border-[#5E1924] hover:text-[#FAF7F1] transition-colors cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <EditorialPlate
                plate={activeItem.plate}
                aspectOverride={
                  activeItem.plate.src && activeItem.plate.aspect === "portrait"
                    ? "aspect-[3/4] max-h-[62dvh] max-w-[460px] mx-auto"
                    : "aspect-[4/3] sm:aspect-[16/10]"
                }
                sizes="(max-width: 1024px) 92vw, 860px"
              />

              <div className="mt-4 sm:mt-5 flex flex-col sm:flex-row sm:items-end justify-between gap-4 sm:gap-5">
                <div>
                  <h3 className="font-serif text-[1.45rem] sm:text-[1.75rem] leading-tight text-[#171412]">
                    {activeItem.title}
                  </h3>
                  <p className="mt-1.5 text-[14px] sm:text-[15px] text-[#3A332E]">
                    {activeItem.caption} — {activeItem.location}, {activeItem.year}
                  </p>
                </div>

                {visible.length > 1 ? (
                  <div className="flex items-center gap-2.5 shrink-0">
                    <button
                      type="button"
                      onClick={showPrev}
                      aria-label="Previous photograph"
                      className="inline-flex h-11 w-11 items-center justify-center border border-[#171412]/25 hover:bg-[#5E1924] hover:border-[#5E1924] hover:text-[#FAF7F1] transition-colors cursor-pointer"
                    >
                      <ChevronLeft className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={showNext}
                      aria-label="Next photograph"
                      className="inline-flex h-11 w-11 items-center justify-center border border-[#171412]/25 hover:bg-[#5E1924] hover:border-[#5E1924] hover:text-[#FAF7F1] transition-colors cursor-pointer"
                    >
                      <ChevronRight className="h-4 w-4" />
                    </button>
                  </div>
                ) : null}
              </div>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}
