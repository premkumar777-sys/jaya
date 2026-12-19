import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { MEDIA_ITEMS } from "@/data/site";
import { buildPageMetadata } from "@/lib/seo";
import { PageHero, Reveal } from "@/components/MotionPrimitives";
import { TedxFacade } from "@/components/TedxFacade";
import { MediaArchive } from "@/components/MediaArchive";

export const metadata = buildPageMetadata({
  title: "Media & Press",
  description:
    "Official TEDxTRP talk and press coverage of Jayalaxmi Aripina in The Times of India, The Logical Indian, Deccan Chronicle, The Pioneer and Hyderabad Mail.",
  path: "/media",
});

export default function MediaPage() {
  const tedx = MEDIA_ITEMS.find((m) => m.youtubeId);

  return (
    <div className="w-full">
      <PageHero
        eyebrow="Press, Video & Coverage"
        title="Media &"
        italicWord="press."
        lead="Selected national features, regional reporting and official video appearances documenting Jayalaxmi’s work and public recognition."
        meta="06 Verified Features"
      />

      {/* FEATURED VIDEO */}
      {tedx && tedx.youtubeId ? (
        <section className="py-12 sm:py-20 bg-[#FAF7F1] rule-b">
          <div className="mx-auto max-w-[1100px] px-5 sm:px-10 lg:px-14">
            <Reveal>
              <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-[#7A5C24] mb-5">
                Featured Video · {tedx.outlet} · {tedx.date}
              </p>
              <TedxFacade
                youtubeId={tedx.youtubeId}
                title={tedx.title}
                date={tedx.date}
                url={tedx.url}
              />
            </Reveal>
          </div>
        </section>
      ) : null}

      {/* FULL ARCHIVE */}
      <section className="py-12 sm:py-24 rule-b">
        <div className="mx-auto max-w-[1380px] px-5 sm:px-10 lg:px-14">
          <MediaArchive items={MEDIA_ITEMS} />
        </div>
      </section>

      {/* PRESS KIT / FUTURE CLIPPINGS NOTE */}
      <section className="py-12 sm:py-20 bg-[#EFE8DA]">
        <div className="mx-auto max-w-[1380px] px-5 sm:px-10 lg:px-14 flex flex-col md:flex-row md:items-center justify-between gap-6 sm:gap-8">
          <Reveal>
            <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#7A5C24] mb-2">
              Press Inquiries &amp; Archive Expansion
            </p>
            <h2 className="font-serif text-[1.9rem] sm:text-[2.3rem] leading-[1.12] text-[#171412]">
              Additional clippings, interviews and podcasts can be added seamlessly.
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <Link
              href="/contact"
              className="group inline-flex items-center gap-3 bg-[#5E1924] px-6 py-4 font-mono text-[11px] uppercase tracking-[0.2em] text-[#FAF7F1] hover:bg-[#3D1018] transition-colors shrink-0"
            >
              Media Requests
              <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
            </Link>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
