"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { NAVIGATION, SITE } from "@/data/site";
import { EDITORIAL_EASE } from "@/components/MotionPrimitives";

export function SiteHeader() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);

  return (
    <>
      <header
        className={`sticky top-0 z-50 w-full transition-all duration-300 ${
          scrolled
            ? "bg-[#F6F1E7]/94 backdrop-blur-md border-b border-[#171412]/14"
            : "bg-[#F6F1E7]/98 border-b border-[#171412]/10"
        }`}
      >
        <div className="mx-auto max-w-[1380px] px-5 sm:px-10 lg:px-14">
          <div className="flex h-[64px] sm:h-[74px] items-center justify-between gap-4 sm:gap-6">
            {/* Editorial Monogram Wordmark */}
            <Link
              href="/"
              className="group flex items-center gap-3 sm:gap-3.5 shrink-0"
              aria-label="Jayalaxmi Aripina — Home"
            >
              <span className="relative flex h-9 w-9 items-center justify-center border border-[#5E1924]/45 text-[#5E1924] font-serif text-[16px] font-medium tracking-[0.06em] transition-colors duration-300 group-hover:bg-[#5E1924] group-hover:text-[#FAF7F1]">
                {SITE.monogram}
              </span>
              <span className="font-serif text-[19px] sm:text-[21px] font-medium tracking-[0.025em] text-[#171412] leading-none whitespace-nowrap">
                {SITE.name}
              </span>
            </Link>

            {/* Desktop Masthead Navigation */}
            <nav aria-label="Primary navigation" className="hidden xl:flex items-center gap-7">
              {NAVIGATION.filter((item) => item.href !== "/").map((item) => {
                const active = isActive(item.href);
                const isConnect = item.href === "/contact";

                if (isConnect) {
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      className={`ml-1 inline-flex items-center gap-1.5 border px-4 py-2 font-mono text-[11px] uppercase tracking-[0.16em] transition-colors duration-250 ${
                        active
                          ? "bg-[#5E1924] border-[#5E1924] text-[#FAF7F1]"
                          : "border-[#171412]/35 text-[#171412] hover:bg-[#5E1924] hover:border-[#5E1924] hover:text-[#FAF7F1]"
                      }`}
                    >
                      {item.label}
                    </Link>
                  );
                }

                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`relative py-1.5 font-mono text-[11px] uppercase tracking-[0.16em] transition-colors duration-250 ${
                      active ? "text-[#5E1924]" : "text-[#3A332E] hover:text-[#171412]"
                    }`}
                  >
                    {item.shortLabel ?? item.label}
                    {active ? (
                      <motion.span
                        layoutId="header-active-rule"
                        transition={{ duration: 0.35, ease: EDITORIAL_EASE }}
                        className="absolute left-0 right-0 -bottom-px h-[1.5px] bg-[#9E7B3B]"
                      />
                    ) : null}
                  </Link>
                );
              })}
            </nav>

            {/* Compact Desktop / Tablet & Mobile Menu Trigger */}
            <div className="flex items-center gap-4 xl:hidden">
              <Link
                href="/contact"
                className="hidden sm:inline-flex items-center border border-[#171412]/30 px-3.5 py-2 font-mono text-[10px] uppercase tracking-[0.18em] text-[#171412] hover:bg-[#5E1924] hover:border-[#5E1924] hover:text-[#FAF7F1] transition-colors"
              >
                Connect
              </Link>
              <button
                type="button"
                onClick={() => setMenuOpen((open) => !open)}
                aria-expanded={menuOpen}
                aria-controls="mobile-navigation-drawer"
                aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
                className="inline-flex h-11 w-11 items-center justify-center border border-[#171412]/25 text-[#171412] hover:border-[#5E1924] hover:text-[#5E1924] transition-colors"
              >
                {menuOpen ? <X className="h-4.5 w-4.5" strokeWidth={1.6} /> : <Menu className="h-4.5 w-4.5" strokeWidth={1.6} />}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Full-Screen Editorial Drawer Menu */}
      <AnimatePresence>
        {menuOpen ? (
          <motion.div
            id="mobile-navigation-drawer"
            role="dialog"
            aria-modal="true"
            aria-label="Site navigation"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.28 }}
            className="fixed inset-x-0 top-0 h-[100dvh] z-40 bg-[#230C10] text-[#FAF7F1] pt-[80px] sm:pt-[92px] pb-[max(2rem,env(safe-area-inset-bottom))] px-5 sm:px-10 overflow-y-auto flex flex-col justify-between"
          >
            <nav className="max-w-xl mx-auto w-full my-auto py-4 sm:py-8">
              <p className="font-mono text-[10px] uppercase tracking-[0.26em] text-[#CBB07A] mb-5 sm:mb-8">
                Index
              </p>
              <ul className="divide-y divide-[#FAF7F1]/14 border-y border-[#FAF7F1]/14">
                {NAVIGATION.map((item, idx) => {
                  const active = isActive(item.href);
                  return (
                    <motion.li
                      key={item.href}
                      initial={{ opacity: 0, y: 14 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.04 * idx, duration: 0.42, ease: EDITORIAL_EASE }}
                    >
                      <Link
                        href={item.href}
                        onClick={() => setMenuOpen(false)}
                        className="group flex items-center justify-between py-3.5 sm:py-4 min-h-[50px] transition-colors"
                      >
                        <div className="flex items-baseline gap-4 sm:gap-5">
                          <span className="font-mono text-[11px] text-[#CBB07A]/80">
                            0{idx + 1}
                          </span>
                          <span
                            className={`font-serif text-[1.72rem] sm:text-[2.4rem] leading-none transition-transform duration-300 group-hover:translate-x-1.5 ${
                              active ? "italic text-[#E8CFA0]" : "text-[#FAF7F1]"
                            }`}
                          >
                            {item.label}
                          </span>
                        </div>
                        <ArrowUpRight
                          className="h-4 w-4 shrink-0 text-[#CBB07A]/70 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                          strokeWidth={1.4}
                        />
                      </Link>
                    </motion.li>
                  );
                })}
              </ul>
            </nav>

            <div className="max-w-xl mx-auto w-full flex flex-wrap items-center justify-between gap-4 pt-5 border-t border-[#FAF7F1]/15">
              <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#E6DAC6]/70">
                {SITE.location}
              </span>
              <div className="flex items-center gap-6">
                <a
                  href={SITE.social.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="py-1 font-mono text-[11px] uppercase tracking-[0.18em] text-[#CBB07A] hover:text-[#FAF7F1] transition-colors"
                >
                  LinkedIn ↗
                </a>
                <a
                  href={SITE.social.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="py-1 font-mono text-[11px] uppercase tracking-[0.18em] text-[#CBB07A] hover:text-[#FAF7F1] transition-colors"
                >
                  Instagram ↗
                </a>
              </div>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
