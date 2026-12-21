import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { LEADERSHIP_METRICS, SITE, WORK_PILLARS } from "@/data/site";
import { buildPageMetadata } from "@/lib/seo";
import { EditorialPlate } from "@/components/EditorialPlate";
import { PageHero, Reveal } from "@/components/MotionPrimitives";

export const metadata = buildPageMetadata({
  title: "My Work",
  description:
    "Explore Jayalaxmi Aripina’s engagement across Children’s Parliament, grassroots governance, sanitation worker dignity, education, youth leadership and her association with Montfort Social Institute.",
  path: "/work",
});

export default function WorkPage() {
  return (
    <div className="w-full">
      <PageHero
        eyebrow="Areas of Engagement"
        title="Civic participation &"
        italicWord="systemic dignity."
        lead="Connecting neighbourhood realities with public decision-making across five interconnected pillars of advocacy and leadership."
        meta="05 Focus Pillars"
      />

      {/* QUICK CHAPTER JUMP INDEX */}
      <nav
        aria-label="Work pillars"
        className="bg-[#FAF7F1] rule-b overflow-x-auto no-scrollbar"
      >
        <div className="mx-auto max-w-[1380px] px-5 sm:px-10 lg:px-14 flex items-center gap-6 sm:gap-8 py-3 min-w-max">
          {WORK_PILLARS.map((pillar) => (
            <a
              key={pillar.slug}
              href={`#${pillar.slug}`}
              className="group inline-flex items-center gap-2 min-h-[38px] font-mono text-[10.5px] sm:text-[11px] uppercase tracking-[0.15em] sm:tracking-[0.16em] text-[#3A332E] hover:text-[#5E1924] transition-colors whitespace-nowrap"
            >
              <span className="text-[#7A5C24]">{pillar.numeral}.</span>
              <span>{pillar.eyebrow}</span>
            </a>
          ))}
        </div>
      </nav>

      {/* FIVE NUMBERED CHAPTERS */}
      <div className="divide-y divide-[#171412]/14 rule-b">
        {WORK_PILLARS.map((pillar, index) => {
          const isReversed = index % 2 === 1;
          const isAttribution = pillar.slug === "montfort-social-institute";

          return (
            <section
              key={pillar.slug}
              id={pillar.slug}
              className={`py-12 sm:py-24 scroll-mt-20 ${
                isAttribution ? "bg-[#EFE8DA]" : ""
              }`}
            >
              <div className="mx-auto max-w-[1380px] px-5 sm:px-10 lg:px-14">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
                  {/* Text Column */}
                  <Reveal
                    className={`lg:col-span-6 ${
                      isReversed ? "lg:order-2" : "lg:order-1"
                    }`}
                  >
                    <div className="flex items-center gap-4 mb-6">
                      <span className="font-serif italic text-[2.2rem] leading-none text-[#5E1924]">
                        {pillar.numeral}.
                      </span>
                      <span className="w-8 h-px bg-[#9E7B3B]" aria-hidden="true" />
                      <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#7A5C24]">
                        {pillar.eyebrow}
                      </span>
                    </div>

                    <h2 className="font-serif font-normal text-[clamp(2rem,3.6vw,3.1rem)] leading-[1.08] text-[#171412]">
                      {pillar.title}
                    </h2>

                    <p className="mt-6 text-[1.0625rem] leading-[1.74] text-[#3A332E] max-w-[54ch]">
                      {pillar.summary}
                    </p>

                    <ul className="mt-8 space-y-4 border-t border-[#171412]/14 pt-6">
                      {pillar.focusPoints.map((point) => (
                        <li
                          key={point}
                          className="flex items-start gap-4 text-[15px] leading-[1.65] text-[#2B2521]"
                        >
                          <span
                            className="mt-2.5 h-1.5 w-1.5 shrink-0 bg-[#9E7B3B]"
                            aria-hidden="true"
                          />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>

                    {pillar.attributionNote ? (
                      <div className="mt-8 border-l-2 border-[#5E1924] pl-5 py-1">
                        <p className="text-[14px] leading-[1.6] text-[#3A332E]">
                          {pillar.attributionNote}
                        </p>
                        <a
                          href={SITE.social.msiNewsdesk}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="mt-2 inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.16em] text-[#5E1924] hover:underline underline-offset-4"
                        >
                          Visit MSI Newsdesk <ArrowUpRight className="h-3.5 w-3.5" />
                        </a>
                      </div>
                    ) : null}
                  </Reveal>

                  {/* Visual Plate Column */}
                  <Reveal
                    delay={0.1}
                    className={`lg:col-span-6 ${
                      isReversed ? "lg:order-1" : "lg:order-2"
                    }`}
                  >
                    <div
                      className={
                        pillar.plate.aspect === "portrait"
                          ? "max-w-[460px] mx-auto"
                          : ""
                      }
                    >
                      <EditorialPlate
                        plate={pillar.plate}
                        sizes="(max-width: 1024px) 92vw, 46vw"
                      />
                    </div>
                  </Reveal>
                </div>
              </div>
            </section>
          );
        })}
      </div>

      {/* RECORDED LEADERSHIP SNAPSHOT */}
      <section className="py-14 sm:py-24 bg-[#3D1018] text-[#FAF7F1]">
        <div className="mx-auto max-w-[1380px] px-5 sm:px-10 lg:px-14">
          <Reveal className="mb-14 flex flex-wrap items-end justify-between gap-6">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#D7BC86] mb-3">
                Leadership Record
              </p>
              <h2 className="font-serif font-normal text-[clamp(2rem,3.8vw,3.3rem)] leading-[1.06]">
                Selected collective &amp; personal{" "}
                <em className="italic text-[#E6CFA0]">milestones</em>
              </h2>
            </div>
            <p className="text-[13.5px] text-[#E6DAC6]/75 max-w-[36ch]">
              Recorded from the supplied achievements sheet and distinguished from organisational programmes.
            </p>
          </Reveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-[#CBB07A]/25 border border-[#CBB07A]/25">
            {LEADERSHIP_METRICS.map((item) => (
              <div key={item.label} className="bg-[#3D1018] p-5 sm:p-8 flex flex-col justify-between">
                <div>
                  <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#D7BC86]">
                    {item.period}
                  </span>
                  <p className="mt-4 font-serif text-[2.8rem] leading-none text-[#FAF7F1]">
                    {item.figure}
                  </p>
                  <p className="mt-2 font-medium text-[15px] text-[#E6CFA0]">
                    {item.label}
                  </p>
                </div>
                <p className="mt-4 text-[13.5px] leading-[1.6] text-[#E6DAC6]/78">
                  {item.context}
                </p>
              </div>
            ))}
          </div>

          <Reveal delay={0.1} className="mt-12 flex flex-wrap items-center justify-between gap-6">
            <Link
              href="/recognition"
              className="editorial-link font-mono text-[11px] uppercase tracking-[0.2em] text-[#E6CFA0] hover:text-[#FAF7F1]"
            >
              View Recognition &amp; Awards
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
            <Link
              href="/speaking"
              className="editorial-link font-mono text-[11px] uppercase tracking-[0.2em] text-[#E6CFA0] hover:text-[#FAF7F1]"
            >
              View Speaking &amp; Engagements
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
