import { GALLERY_ITEMS } from "@/data/site";
import { buildPageMetadata } from "@/lib/seo";
import { PageHero, Reveal } from "@/components/MotionPrimitives";
import { GalleryGrid } from "@/components/GalleryGrid";

export const metadata = buildPageMetadata({
  title: "Gallery",
  description:
    "Curated photograph archive slots for Jayalaxmi Aripina: portraits, Children’s Parliament, TEDx and conferences, awards, and international diplomatic engagements.",
  path: "/gallery",
});

export default function GalleryPage() {
  return (
    <div className="w-full">
      <PageHero
        eyebrow="Photographic Archive"
        title="Visual"
        italicWord="gallery."
        lead="Structured editorial plates ready to receive Jayalaxmi’s approved high-resolution photographs—swappable from one single data file."
        meta="11 Curated Slots · 5 Categories"
      />

      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-[1380px] px-6 sm:px-10 lg:px-14">
          <Reveal>
            <GalleryGrid items={GALLERY_ITEMS} />
          </Reveal>
        </div>
      </section>
    </div>
  );
}
