import { ArrowUpRight } from "lucide-react";
import { SITE } from "@/data/site";
import { buildPageMetadata } from "@/lib/seo";
import { PageHero, Reveal } from "@/components/MotionPrimitives";
import { ContactForm } from "@/components/ContactForm";

export const metadata = buildPageMetadata({
  title: "Connect",
  description:
    "Reach out to Jayalaxmi Aripina for speaking invitations, media requests, collaborations and institutional engagements.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <div className="w-full">
      <PageHero
        eyebrow="Inquiries & Dialogue"
        title="Let’s"
        italicWord="connect."
        lead="For speaking invitations, media requests, research collaborations and institutional engagements."
        meta={SITE.location}
      />

      <section className="py-12 sm:py-24">
        <div className="mx-auto max-w-[1380px] px-5 sm:px-10 lg:px-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-16 items-start">
            {/* Direct Channels Column */}
            <Reveal className="lg:col-span-4 space-y-10">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#7A5C24] pb-3 rule-b">
                  Professional Email
                </p>
                <p className="mt-4 text-[1.08rem] text-[#171412]">
                  {SITE.email ? (
                    <a
                      href={`mailto:${SITE.email}`}
                      className="underline underline-offset-4 decoration-[#9E7B3B] hover:text-[#5E1924]"
                    >
                      {SITE.email}
                    </a>
                  ) : (
                    <span className="italic text-[#5F544B]">
                      {SITE.emailPlaceholderLabel}
                    </span>
                  )}
                </p>
              </div>

              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#7A5C24] pb-3 rule-b">
                  Verified Social Profiles
                </p>
                <ul className="mt-4 space-y-3.5">
                  <li>
                    <a
                      href={SITE.social.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 font-serif text-[1.45rem] text-[#171412] hover:text-[#5E1924] transition-colors"
                    >
                      LinkedIn
                      <ArrowUpRight className="h-4 w-4 text-[#7A5C24]" />
                    </a>
                  </li>
                  <li>
                    <a
                      href={SITE.social.instagram}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 font-serif text-[1.45rem] text-[#171412] hover:text-[#5E1924] transition-colors"
                    >
                      Instagram
                      <ArrowUpRight className="h-4 w-4 text-[#7A5C24]" />
                    </a>
                  </li>
                </ul>
              </div>

              <div className="border-t border-[#171412]/14 pt-6">
                <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#7A5C24] mb-3">
                  Inquiry Scope
                </p>
                <ul className="space-y-2 text-[14.5px] leading-[1.6] text-[#3A332E]">
                  <li>· Keynote &amp; lecture invitations</li>
                  <li>· Panel discussions &amp; academic forums</li>
                  <li>· Press, magazine &amp; podcast interviews</li>
                  <li>· Civic &amp; institutional collaborations</li>
                </ul>
              </div>

              <div className="border-l-2 border-[#5E1924] pl-5 py-1">
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#5E1924] mb-1.5">
                  Privacy Note
                </p>
                <p className="text-[13.5px] leading-[1.6] text-[#5F544B]">
                  For personal safety and privacy, no private phone number or home address is published on this website.
                </p>
              </div>
            </Reveal>

            {/* Form Column */}
            <Reveal delay={0.1} className="lg:col-span-8">
              <div className="bg-[#FAF7F1] border border-[#171412]/14 p-5 sm:p-11">
                <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#7A5C24] mb-2">
                  Send a Message
                </p>
                <h2 className="font-serif font-normal text-[1.75rem] sm:text-[2.4rem] leading-tight text-[#171412] mb-7 sm:mb-9">
                  Public &amp; institutional inquiry
                </h2>
                <ContactForm />
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </div>
  );
}
