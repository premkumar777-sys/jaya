import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { ENGAGEMENTS, MEDIA_ITEMS } from "@/data/site";
import { buildPageMetadata } from "@/lib/seo";
import { DrawRule, PageHero, Reveal } from "@/components/MotionPrimitives";
import { TedxFacade } from "@/components/TedxFacade";

export const metadata = buildPageMetadata({
  title: "Speaking & Engagements",
  description:
    "TEDxTRP talk, conferences, academic presentations, diplomatic initiatives and public engagements featuring Jayalaxmi Aripina.",
  path: "/speaking",
});

const ROLE_STYLE: Record<(typeof ENGAGEMENTS)[number]["roleType"], string> = {
  speaker: "border-[#5E1924]/45 text-[#5E1924] bg-[#5E1924]/[0.04]",
  panelist: "border-[#7A5C24]/40 text-[#7A5C24] bg-[#9E7B3B]/[0.06]",
  presenter: "border-[#171412]/30 text-[#171412] bg-[#EFE8DA]",
  guest: "border-[#5E1924]/35 text-[#5E1924] bg-[#FAF7F1]",
  diplomatic: "border-[#7A5C24]/45 text-[#3D1018] bg-[#9E7B3B]/[0.08]",
  participant: "border-[#171412]/30 text-[#3A332E] bg-[#ECE4D4]",
};

export default function SpeakingPage() {
  const tedx = MEDIA_ITEMS.find((m) => m.youtubeId);

  return (
    <div className="w-full">
      <PageHero
        eyebrow="Speaking, Conferences & Forums"
        title="Public voice &"
        italicWord="engagements."
        lead="Conversations across TEDx stages, universities, diplomatic initiatives and grassroots convenings—documented with strict role accuracy."
        meta="09 Recorded Engagements"
      />

      {/* FEATURED TEDx TALK */}
      {tedx && tedx.youtubeId ? (
        <section className="py-12 sm:py-24 bg-[#EFE8DA] rule-b">
          <div className="mx-auto max-w-[1380px] px-5 sm:px-10 lg:px-14">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
              <Reveal className="lg:col-span-5">
                <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-[#7A5C24] mb-4">
                  Featured Talk · {tedx.date}
                </p>
                <h2 className="font-serif font-normal text-[clamp(2rem,3.6vw,3.1rem)] leading-[1.08] text-[#171412]">
                  {tedx.outlet}
                </h2>
                <p className="mt-4 font-serif italic text-[1.5rem] leading-[1.25] text-[#5E1924]">
                  “{tedx.title}”
                </p>
                <p className="mt-5 text-[15.5px] leading-[1.7] text-[#3A332E]">
                  {tedx.summary}
                </p>
                <div className="mt-8">
                  <Link
                    href="/contact"
                    className="editorial-link font-mono text-[11px] uppercase tracking-[0.18em] text-[#171412] hover:text-[#5E1924]"
                  >
                    Invite Jayalaxmi to Speak
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </Reveal>

              <Reveal delay={0.1} className="lg:col-span-7">
                <TedxFacade
                  youtubeId={tedx.youtubeId}
                  title={tedx.title}
                  date={tedx.date}
                  url={tedx.url}
                />
              </Reveal>
            </div>
          </div>
        </section>
      ) : null}

      {/* FULL CHRONOLOGICAL LEDGER */}
      <section className="py-12 sm:py-24">
        <div className="mx-auto max-w-[1380px] px-5 sm:px-10 lg:px-14">
          <Reveal className="mb-10 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#7A5C24] mb-2">
                Chronological Record
              </p>
              <h2 className="font-serif font-normal text-[clamp(2rem,3.4vw,2.9rem)] leading-[1.08] text-[#171412]">
                All public engagements
              </h2>
            </div>
            <p className="text-[13.5px] text-[#655A51] max-w-[40ch]">
              Each entry explicitly distinguishes speaking, panel, presentation, diplomatic and attendance roles.
            </p>
          </Reveal>

          <DrawRule />

          <div className="divide-y divide-[#171412]/14 rule-b">
            {ENGAGEMENTS.map((item, idx) => (
              <Reveal key={item.id} delay={idx * 0.03} y={12}>
                <article className="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-8 py-8 sm:py-9 items-baseline">
                  <div className="lg:col-span-2">
                    <p className="font-mono text-[12px] uppercase tracking-[0.14em] text-[#5E1924]">
                      {item.date}
                    </p>
                    <p className="mt-1 text-[13px] text-[#655A51]">{item.location}</p>
                  </div>

                  <div className="lg:col-span-3">
                    <span
                      className={`inline-block border px-3 py-1 font-mono text-[10px] uppercase tracking-[0.16em] ${ROLE_STYLE[item.roleType]}`}
                    >
                      {item.role}
                    </span>
                  </div>

                  <div className="lg:col-span-7">
                    <h3 className="font-serif text-[1.55rem] sm:text-[1.72rem] leading-[1.18] text-[#171412]">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-[#655A51]">
                      {item.organisation}
                    </p>
                    <p className="mt-3 text-[15px] leading-[1.68] text-[#3A332E] max-w-[60ch]">
                      {item.summary}
                    </p>
                    {item.note ? (
                      <p className="mt-3 border-l border-[#9E7B3B] pl-3.5 text-[13px] italic text-[#5F544B]">
                        {item.note}
                      </p>
                    ) : null}
                    {item.link ? (
                      <a
                        href={item.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-4 inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.16em] text-[#5E1924] hover:underline underline-offset-4"
                      >
                        {item.linkLabel ?? "View Reference"}
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    ) : null}
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
