import Link from "next/link";
import { ArrowRight } from "lucide-react";
import {
  EDUCATION,
  LEADERSHIP_ROLES,
  LONG_BIO_PARAGRAPHS,
  SHORT_BIO,
  SITE,
  TIMELINE,
} from "@/data/site";
import { buildPageMetadata } from "@/lib/seo";
import { EditorialPlate } from "@/components/EditorialPlate";
import { DrawRule, PageHero, Reveal } from "@/components/MotionPrimitives";

export const metadata = buildPageMetadata({
  title: "My Journey",
  description:
    "Biography, education, leadership roles and milestones of Jayalaxmi Aripina — youth advocate from Hyderabad working at the intersection of child leadership, dignity and grassroots governance.",
  path: "/about",
});

const CATEGORY_LABEL: Record<(typeof TIMELINE)[number]["category"], string> = {
  leadership: "Civic Leadership",
  education: "Education",
  international: "International",
  recognition: "Recognition",
  speaking: "Speaking",
};

export default function AboutPage() {
  return (
    <div className="w-full">
      <PageHero
        eyebrow="About · My Journey"
        title="Grounded in community,"
        italicWord="shaped by agency."
        lead="A story told with dignity, leadership and civic purpose—tracing how lived experience in Hyderabad informs public advocacy today."
        meta={SITE.location}
      />

      {/* BIOGRAPHY SPREAD */}
      <section className="py-12 sm:py-24 rule-b">
        <div className="mx-auto max-w-[1380px] px-5 sm:px-10 lg:px-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            {/* Long Biography */}
            <Reveal className="lg:col-span-7">
              <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#7A5C24] mb-7">
                Profile Essay
              </p>
              <div className="space-y-6 text-[1.125rem] sm:text-[1.18rem] leading-[1.78] text-[#28231F] max-w-[62ch]">
                {LONG_BIO_PARAGRAPHS.map((paragraph, index) => (
                  <p
                    key={index}
                    className={index === 0 ? "editorial-dropcap" : ""}
                  >
                    {paragraph}
                  </p>
                ))}
              </div>
            </Reveal>

            {/* Portrait + Concise Bio Card */}
            <Reveal delay={0.12} className="lg:col-span-5 space-y-8">
              <EditorialPlate
                plate={SITE.aboutPlate}
                sizes="(max-width: 1024px) 92vw, 38vw"
              />

              <aside className="bg-[#FAF7F1] border border-[#171412]/15 p-5 sm:p-8">
                <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#5E1924] pb-4 rule-b">
                  Short Biography · Press &amp; Speaker Kit
                </p>
                <p className="mt-5 text-[15px] leading-[1.72] text-[#3A332E]">
                  {SHORT_BIO}
                </p>
              </aside>
            </Reveal>
          </div>
        </div>
      </section>

      {/* EDUCATION & LEADERSHIP ROLES */}
      <section className="py-12 sm:py-24 bg-[#EFE8DA] rule-b">
        <div className="mx-auto max-w-[1380px] px-5 sm:px-10 lg:px-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-14">
            {/* Education */}
            <Reveal className="lg:col-span-6">
              <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#7A5C24] flex items-center gap-3 mb-4">
                <span className="inline-block w-8 h-px bg-[#9E7B3B]" aria-hidden="true" />
                Academic Background
              </span>
              <h2 className="font-serif font-normal text-[clamp(2rem,3.6vw,3rem)] leading-[1.06] text-[#171412] mb-10">
                Education
              </h2>
              <div className="divide-y divide-[#171412]/15 border-y border-[#171412]/15">
                {EDUCATION.map((edu) => (
                  <div key={edu.institution} className="py-7">
                    <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#5E1924]">
                      {edu.period}
                    </p>
                    <h3 className="mt-2 font-serif text-[1.6rem] leading-[1.2] text-[#171412]">
                      {edu.qualification}
                    </h3>
                    <p className="mt-1.5 text-[15.5px] font-medium text-[#3A332E]">
                      {edu.institution} · <span className="font-normal text-[#655A51]">{edu.location}</span>
                    </p>
                  </div>
                ))}
              </div>
            </Reveal>

            {/* Leadership Roles */}
            <Reveal delay={0.1} className="lg:col-span-6">
              <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#7A5C24] flex items-center gap-3 mb-4">
                <span className="inline-block w-8 h-px bg-[#9E7B3B]" aria-hidden="true" />
                Elected &amp; Campus Positions
              </span>
              <h2 className="font-serif font-normal text-[clamp(2rem,3.6vw,3rem)] leading-[1.06] text-[#171412] mb-10">
                Leadership Roles
              </h2>
              <div className="divide-y divide-[#171412]/15 border-y border-[#171412]/15">
                {LEADERSHIP_ROLES.map((item) => (
                  <div key={item.role} className="py-7">
                    <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#5E1924]">
                      {item.period}
                    </p>
                    <h3 className="mt-2 font-serif text-[1.55rem] leading-[1.22] text-[#171412]">
                      {item.role}
                    </h3>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* VERTICAL ARCHIVAL TIMELINE */}
      <section className="py-14 sm:py-28 rule-b">
        <div className="mx-auto max-w-[1380px] px-5 sm:px-10 lg:px-14">
          <Reveal className="mb-14">
            <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#7A5C24] flex items-center gap-3 mb-4">
              <span className="inline-block w-8 h-px bg-[#9E7B3B]" aria-hidden="true" />
              Chronology
            </span>
            <h2 className="font-serif font-normal text-[clamp(2.3rem,4.4vw,3.8rem)] leading-[1.04] text-[#171412]">
              Key milestones, <em className="italic text-[#5E1924]">step by step.</em>
            </h2>
          </Reveal>

          <DrawRule />

          <ol className="divide-y divide-[#171412]/14 rule-b">
            {TIMELINE.map((entry, idx) => (
              <Reveal key={entry.year + entry.title} delay={idx * 0.04} y={14}>
                <li className="grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 py-9 sm:py-11 items-baseline">
                  <div className="md:col-span-3 flex flex-col gap-1.5">
                    <span className="font-serif text-[2.2rem] sm:text-[2.6rem] leading-none text-[#5E1924]">
                      {entry.year}
                    </span>
                    <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#7A5C24]">
                      {CATEGORY_LABEL[entry.category]}
                    </span>
                  </div>

                  <div className="md:col-span-4">
                    <h3 className="font-serif text-[1.6rem] sm:text-[1.8rem] leading-[1.16] text-[#171412]">
                      {entry.title}
                    </h3>
                    <p className="mt-2 font-mono text-[11px] uppercase tracking-[0.14em] text-[#655A51]">
                      {entry.subtitle}
                    </p>
                  </div>

                  <p className="md:col-span-5 text-[15.5px] leading-[1.72] text-[#3A332E]">
                    {entry.description}
                  </p>
                </li>
              </Reveal>
            ))}
          </ol>

          <Reveal delay={0.1} className="mt-14 flex flex-wrap items-center justify-between gap-6">
            <p className="font-serif italic text-[1.45rem] text-[#3A332E]">
              Continue to explore the areas of civic work behind this journey.
            </p>
            <Link
              href="/work"
              className="group w-full sm:w-auto inline-flex items-center justify-center gap-3 bg-[#5E1924] px-7 py-4 font-mono text-[11px] uppercase tracking-[0.2em] text-[#FAF7F1] hover:bg-[#3D1018] transition-colors"
            >
              Explore My Work
              <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
            </Link>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
