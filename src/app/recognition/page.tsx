import { ArrowUpRight } from "lucide-react";
import { AWARDS } from "@/data/site";
import { buildPageMetadata } from "@/lib/seo";
import { PageHero, Reveal } from "@/components/MotionPrimitives";
import { RecognitionLedger } from "@/components/RecognitionLedger";

export const metadata = buildPageMetadata({
  title: "Recognition & Awards",
  description:
    "Awards, fellowships and honours received by Jayalaxmi Aripina from 2022 to 2026, including Young Trustbuilder of the Year 2026 by Initiatives of Change International.",
  path: "/recognition",
});

export default function RecognitionPage() {
  const featured = AWARDS.find((a) => a.featured) ?? AWARDS[0];

  return (
    <div className="w-full">
      <PageHero
        eyebrow="Honours & Fellowships"
        title="Recognition &"
        italicWord="awards."
        lead="Each recognition is not an endpoint, but a platform to draw wider attention to the leadership already present in our communities."
        meta="2022 — 2026 · 10 Entries"
      />

      {/* FEATURED 2026 DOSSIER */}
      <section className="bg-[#3D1018] text-[#FAF7F1] py-16 sm:py-24">
        <div className="mx-auto max-w-[1380px] px-6 sm:px-10 lg:px-14">
          <Reveal className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
            <div className="lg:col-span-4 border-b lg:border-b-0 lg:border-r border-[#CBB07A]/30 pb-8 lg:pb-0 lg:pr-10">
              <p className="font-mono text-[10px] uppercase tracking-[0.26em] text-[#D7BC86] mb-3">
                Featured Honour
              </p>
              <p className="font-serif font-light text-[clamp(4.2rem,8vw,6.8rem)] leading-[0.88] text-[#E6CFA0]">
                {featured.year}
              </p>
              <p className="mt-5 font-mono text-[11px] uppercase tracking-[0.2em] text-[#E6DAC6]/78">
                {featured.location} · November 2026
              </p>
            </div>

            <div className="lg:col-span-8">
              <h2 className="font-serif font-normal text-[clamp(2.2rem,4.4vw,3.8rem)] leading-[1.06] text-[#FAF7F1]">
                {featured.title}
              </h2>
              <p className="mt-3 font-serif italic text-[1.5rem] text-[#D7BC86]">
                {featured.organisation}
              </p>
              <p className="mt-6 text-[1.08rem] leading-[1.72] text-[#E6DAC6]/88 max-w-[58ch]">
                {featured.summary}
              </p>
              {featured.sourceUrl ? (
                <a
                  href={featured.sourceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-8 inline-flex items-center gap-2 border border-[#D7BC86]/60 px-6 py-3.5 font-mono text-[11px] uppercase tracking-[0.18em] text-[#FAF7F1] hover:bg-[#FAF7F1] hover:text-[#3D1018] transition-colors"
                >
                  {featured.sourceLabel}
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              ) : null}
            </div>
          </Reveal>
        </div>
      </section>

      {/* FULL FILTERABLE LEDGER */}
      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-[1380px] px-6 sm:px-10 lg:px-14">
          <RecognitionLedger awards={AWARDS} />
        </div>
      </section>
    </div>
  );
}
