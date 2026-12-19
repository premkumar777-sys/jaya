import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import {
  AWARDS,
  HOME_FEATURE_LINKS,
  LEADERSHIP_METRICS,
  MEDIA_ITEMS,
  SITE,
} from "@/data/site";
import { EditorialPlate } from "@/components/EditorialPlate";
import { DrawRule, Reveal } from "@/components/MotionPrimitives";
import { TedxFacade } from "@/components/TedxFacade";

export default function HomePage() {
  const featuredAward = AWARDS.find((a) => a.featured) ?? AWARDS[0];
  const tedx = MEDIA_ITEMS.find((m) => m.youtubeId) ?? MEDIA_ITEMS[0];
  const pressItems = MEDIA_ITEMS.filter((m) => m.type === "Press");

  return (
    <div className="w-full">
      {/* 1. BROADSHEET COVER HERO */}
      <section className="relative pt-7 pb-12 sm:pt-12 sm:pb-20 lg:pt-14 lg:pb-24 rule-b overflow-hidden">
        <div className="mx-auto max-w-[1380px] px-5 sm:px-10 lg:px-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            {/* Editorial Copy Column */}
            <div className="lg:col-span-7 flex flex-col justify-center">
              <Reveal delay={0.05}>
                <p className="font-serif italic text-[1.12rem] sm:text-[1.35rem] text-[#7A5C24] tracking-[0.01em] mb-3 sm:mb-4">
                  Young Trustbuilder of the Year 2026
                </p>
              </Reveal>

              <Reveal delay={0.1}>
                <h1 className="font-serif font-normal text-[#171412] text-[clamp(2.9rem,12vw,6.8rem)] leading-[0.94] sm:leading-[0.92] tracking-[-0.025em]">
                  Jayalaxmi
                  <br />
                  Aripina
                </h1>
              </Reveal>

              <Reveal delay={0.18}>
                <p className="mt-5 sm:mt-7 font-serif italic text-[clamp(1.5rem,5.2vw,2.75rem)] leading-[1.18] sm:leading-[1.15] text-[#5E1924]">
                  “{SITE.headline}”
                </p>
              </Reveal>

              <Reveal delay={0.24}>
                <p className="mt-5 sm:mt-6 text-[1.03rem] sm:text-[1.2rem] leading-[1.66] sm:leading-[1.68] text-[#3A332E] max-w-[44ch] text-balance">
                  {SITE.intro}
                </p>
              </Reveal>

              <Reveal delay={0.3}>
                <div className="mt-8 sm:mt-10 flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-4 sm:gap-8">
                  <Link
                    href="/about"
                    className="group w-full sm:w-auto inline-flex items-center justify-center gap-3 bg-[#5E1924] px-7 py-4 font-mono text-[11px] uppercase tracking-[0.2em] text-[#FAF7F1] transition-colors duration-300 hover:bg-[#3D1018]"
                  >
                    Explore My Journey
                    <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                  </Link>

                  <Link
                    href="/contact"
                    className="editorial-link self-start sm:self-auto font-mono text-[11px] uppercase tracking-[0.2em] text-[#171412] hover:text-[#5E1924] py-2.5"
                  >
                    Connect &amp; Inquiries
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </Reveal>
            </div>

            {/* Hero Portrait Plate */}
            <div className="lg:col-span-5">
              <Reveal delay={0.16} y={24}>
                <div className="relative mx-auto max-w-[380px] sm:max-w-[460px] lg:max-w-none">
                  {/* Offset architectural brass outline frame */}
                  <div
                    className="hidden sm:block absolute -right-3.5 -bottom-3.5 left-5 top-5 border border-[#9E7B3B]/45 pointer-events-none"
                    aria-hidden="true"
                  />
                  <div className="relative">
                    <EditorialPlate
                      plate={SITE.heroPlate}
                      priority
                      sizes="(max-width: 1024px) 92vw, 38vw"
                    />
                  </div>
                </div>
              </Reveal>
            </div>
          </div>

          {/* Core Areas Horizontal Strip */}
          <Reveal delay={0.34}>
            <div className="mt-11 sm:mt-14 lg:mt-16 pt-5 sm:pt-6 rule-t flex flex-wrap items-center gap-x-4 gap-y-2 sm:gap-x-6 sm:gap-y-2.5">
              <span className="w-full sm:w-auto font-mono text-[10px] uppercase tracking-[0.22em] text-[#7A5C24] sm:mr-2 mb-0.5 sm:mb-0">
                Core Areas
              </span>
              {SITE.coreAreas.map((area, index) => (
                <span key={area} className="inline-flex items-center gap-4 sm:gap-6 text-[13.5px] sm:text-[14px] text-[#3A332E]">
                  <span>{area}</span>
                  {index < SITE.coreAreas.length - 1 ? (
                    <span className="hidden sm:inline text-[#9E7B3B]" aria-hidden="true">
                      ·
                    </span>
                  ) : null}
                </span>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* 2. DIGNITY STATEMENT / OXBLOOD FOLIO BAND */}
      <section className="relative bg-[#3D1018] text-[#FAF7F1] py-16 sm:py-28">
        <div className="mx-auto max-w-[1160px] px-5 sm:px-10 lg:px-14">
          <Reveal>
            <div className="flex flex-col items-start md:items-center md:text-center">
              <span className="font-mono text-[10px] uppercase tracking-[0.26em] text-[#D7BC86] mb-6 sm:mb-8">
                A Civic Conviction
              </span>
              <blockquote className="font-serif italic text-[clamp(1.6rem,4.5vw,3.3rem)] leading-[1.24] sm:leading-[1.2] text-[#FAF7F1] max-w-[28ch]">
                “{SITE.pullQuote}”
              </blockquote>
              <div className="mt-8 sm:mt-10 w-16 h-px bg-[#CBB07A]/60" aria-hidden="true" />
              <p className="mt-5 sm:mt-6 font-mono text-[10.5px] sm:text-[11px] uppercase tracking-[0.18em] sm:tracking-[0.22em] text-[#E6DAC6]/80 leading-relaxed">
                {SITE.name} · Hyderabad City Children’s Parliament
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 3. FEATURE INDEX — FIVE CHAPTERS */}
      <section className="py-16 sm:py-28 rule-b">
        <div className="mx-auto max-w-[1380px] px-5 sm:px-10 lg:px-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-10 mb-10 sm:mb-14">
            <Reveal className="lg:col-span-5">
              <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#7A5C24] flex items-center gap-3 mb-4">
                <span className="inline-block w-8 h-px bg-[#9E7B3B]" aria-hidden="true" />
                Navigate the Archive
              </span>
              <h2 className="font-serif font-normal text-[clamp(2.1rem,4.4vw,3.75rem)] leading-[1.04] sm:leading-[1.02] text-[#171412]">
                Voices, work &amp; <em className="italic text-[#5E1924]">recognition</em>
              </h2>
            </Reveal>
            <Reveal delay={0.1} className="lg:col-span-6 lg:col-start-7 flex items-end">
              <p className="text-[1rem] sm:text-[1.0625rem] leading-[1.68] text-[#3A332E] max-w-[52ch]">
                {SITE.positioning}
              </p>
            </Reveal>
          </div>

          <DrawRule />

          <div className="divide-y divide-[#171412]/14 rule-b">
            {HOME_FEATURE_LINKS.map((item, idx) => (
              <Reveal key={item.href} delay={idx * 0.05} y={14}>
                <Link
                  href={item.href}
                  className="group grid grid-cols-1 md:grid-cols-12 gap-2.5 md:gap-8 items-baseline py-6 sm:py-9 transition-colors duration-300 hover:bg-[#EFE8DA]/60 sm:px-4 sm:-mx-4"
                >
                  <div className="flex items-center justify-between md:block md:col-span-1">
                    <span className="font-mono text-[12px] tracking-[0.18em] text-[#7A5C24]">
                      {item.index}
                    </span>
                    <ArrowUpRight
                      className="h-5 w-5 md:hidden text-[#5E1924]"
                      strokeWidth={1.5}
                    />
                  </div>
                  <h3 className="font-serif text-[clamp(1.65rem,3vw,2.55rem)] leading-[1.08] text-[#171412] transition-transform duration-300 group-hover:translate-x-1.5 group-hover:text-[#5E1924] md:col-span-4">
                    {item.title}
                  </h3>
                  <div className="md:col-span-6">
                    <p className="font-mono text-[10.5px] sm:text-[11px] uppercase tracking-[0.16em] text-[#655A51]">
                      {item.subtitle}
                    </p>
                    <p className="mt-1.5 text-[14.5px] sm:text-[15px] leading-[1.6] text-[#3A332E]">
                      {item.detail}
                    </p>
                  </div>
                  <div className="hidden md:flex md:col-span-1 md:justify-end">
                    <ArrowUpRight
                      className="h-5 w-5 text-[#5E1924] transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                      strokeWidth={1.5}
                    />
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 4. FEATURED RECOGNITION — 2026 YOUNG TRUSTBUILDER */}
      <section className="bg-[#EFE8DA] py-16 sm:py-28 rule-b">
        <div className="mx-auto max-w-[1380px] px-5 sm:px-10 lg:px-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
            <Reveal className="lg:col-span-7">
              <span className="font-mono text-[10.5px] sm:text-[11px] uppercase tracking-[0.18em] sm:tracking-[0.22em] text-[#7A5C24] flex items-center gap-3 mb-5 sm:mb-6">
                <span className="inline-block w-6 sm:w-8 h-px bg-[#9E7B3B]" aria-hidden="true" />
                International Recognition · {featuredAward.year}
              </span>

              <h2 className="font-serif font-normal text-[clamp(2.2rem,4.8vw,4.2rem)] leading-[1.04] sm:leading-[1.02] text-[#171412]">
                {featuredAward.title}
              </h2>
              <p className="mt-3 sm:mt-4 font-serif italic text-[1.35rem] sm:text-[1.7rem] text-[#5E1924]">
                {featuredAward.organisation}
              </p>
              <p className="mt-2 font-mono text-[10.5px] sm:text-[11px] uppercase tracking-[0.16em] sm:tracking-[0.18em] text-[#655A51]">
                {featuredAward.location} · November 2026
              </p>

              <p className="mt-6 sm:mt-7 text-[1rem] sm:text-[1.0625rem] leading-[1.7] sm:leading-[1.72] text-[#3A332E] max-w-[54ch]">
                {featuredAward.summary}
              </p>

              <div className="mt-8 sm:mt-9 flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-5 sm:gap-7">
                <Link
                  href="/recognition"
                  className="group w-full sm:w-auto inline-flex items-center justify-center gap-2.5 bg-[#171412] px-6 py-4 sm:py-3.5 font-mono text-[11px] uppercase tracking-[0.18em] text-[#FAF7F1] transition-colors hover:bg-[#5E1924]"
                >
                  All 10 Recognitions
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                </Link>
                {featuredAward.sourceUrl ? (
                  <a
                    href={featuredAward.sourceUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="editorial-link self-start sm:self-auto font-mono text-[11px] uppercase tracking-[0.16em] text-[#5E1924] py-1.5"
                  >
                    Official IofC Announcement
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                ) : null}
              </div>
            </Reveal>

            {/* Recorded Leadership Figures Ledger */}
            <Reveal delay={0.12} className="lg:col-span-5">
              <div className="border border-[#171412]/16 bg-[#FAF7F1] p-5 sm:p-9">
                <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#7A5C24] pb-4 sm:pb-5 rule-b">
                  Recorded Leadership &amp; Reach
                </p>
                <div className="divide-y divide-[#171412]/12">
                  {LEADERSHIP_METRICS.slice(0, 3).map((metric) => (
                    <div key={metric.label} className="py-4 sm:py-5">
                      <div className="flex items-baseline justify-between gap-4">
                        <span className="font-serif text-[2.15rem] sm:text-[2.45rem] leading-none text-[#5E1924]">
                          {metric.figure}
                        </span>
                        <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#655A51]">
                          {metric.period}
                        </span>
                      </div>
                      <p className="mt-1.5 font-medium text-[15px] text-[#171412]">
                        {metric.label}
                      </p>
                      <p className="mt-1 text-[13.5px] leading-[1.55] text-[#655A51]">
                        {metric.context}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 5. TEDxTRP & SELECTED PRESS */}
      <section className="py-16 sm:py-28 rule-b">
        <div className="mx-auto max-w-[1380px] px-5 sm:px-10 lg:px-14">
          <div className="flex flex-wrap items-end justify-between gap-5 mb-10 sm:mb-12">
            <Reveal>
              <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#7A5C24] flex items-center gap-3 mb-4">
                <span className="inline-block w-8 h-px bg-[#9E7B3B]" aria-hidden="true" />
                In the Public Eye
              </span>
              <h2 className="font-serif font-normal text-[clamp(2.1rem,4.4vw,3.75rem)] leading-[1.04] sm:leading-[1.02] text-[#171412]">
                TEDxTRP &amp; <em className="italic text-[#5E1924]">selected press</em>
              </h2>
            </Reveal>
            <Reveal delay={0.1}>
              <Link
                href="/media"
                className="editorial-link font-mono text-[11px] uppercase tracking-[0.18em] text-[#171412] hover:text-[#5E1924] py-1.5"
              >
                Full Media Archive
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </Reveal>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            <Reveal className="lg:col-span-7">
              {tedx.youtubeId ? (
                <TedxFacade
                  youtubeId={tedx.youtubeId}
                  title={tedx.title}
                  date={tedx.date}
                  url={tedx.url}
                />
              ) : null}
            </Reveal>

            <Reveal delay={0.12} className="lg:col-span-5">
              <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#655A51] pb-4 rule-b">
                National &amp; Regional Coverage
              </p>
              <ul className="divide-y divide-[#171412]/14 rule-b">
                {pressItems.map((article) => (
                  <li key={article.id}>
                    <a
                      href={article.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group block py-4.5 sm:py-5 transition-colors hover:bg-[#EFE8DA]/55 sm:px-2 sm:-mx-2"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2 mb-1.5">
                        <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#5E1924]">
                          {article.outlet}
                        </span>
                        <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#655A51]">
                          {article.date}
                        </span>
                      </div>
                      <div className="flex items-start justify-between gap-3 sm:gap-4">
                        <p className="font-serif text-[1.18rem] sm:text-[1.22rem] leading-[1.28] text-[#171412] group-hover:text-[#5E1924] transition-colors">
                          {article.title}
                        </p>
                        <ArrowUpRight className="h-4 w-4 shrink-0 mt-1 text-[#7A5C24] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </div>
                    </a>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 6. QUIET CLOSING INVITATION */}
      <section className="py-16 sm:py-24 bg-[#FAF7F1]">
        <div className="mx-auto max-w-[1380px] px-5 sm:px-10 lg:px-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-10 items-center">
            <Reveal className="lg:col-span-8">
              <p className="font-mono text-[10.5px] sm:text-[11px] uppercase tracking-[0.22em] text-[#7A5C24] mb-3 sm:mb-4">
                Speaking · Media · Collaborations
              </p>
              <h2 className="font-serif font-normal text-[clamp(1.95rem,4vw,3.4rem)] leading-[1.1] sm:leading-[1.08] text-[#171412]">
                For lectures, press interviews and{" "}
                <em className="italic text-[#5E1924]">institutional dialogue.</em>
              </h2>
            </Reveal>
            <Reveal delay={0.1} className="lg:col-span-4 flex lg:justify-end">
              <Link
                href="/contact"
                className="group w-full sm:w-auto inline-flex items-center justify-center gap-3 bg-[#5E1924] px-7 py-4 font-mono text-[11px] uppercase tracking-[0.2em] text-[#FAF7F1] transition-colors hover:bg-[#3D1018]"
              >
                Start a Conversation
                <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
              </Link>
            </Reveal>
          </div>
        </div>
      </section>
    </div>
  );
}
