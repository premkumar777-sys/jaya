import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { NAVIGATION, SITE } from "@/data/site";

export function SiteFooter() {
  return (
    <footer className="bg-[#230C10] text-[#FAF7F1] border-t border-[#9E7B3B]/35">
      <div className="mx-auto max-w-[1380px] px-5 sm:px-10 lg:px-14 pt-12 pb-10 md:pt-24 md:pb-14">
        {/* Top Colophon Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-12 pb-11 md:pb-14 border-b border-[#FAF7F1]/14">
          {/* Identity */}
          <div className="md:col-span-5">
            <div className="flex items-center gap-3.5 mb-6">
              <span className="flex h-10 w-10 items-center justify-center border border-[#CBB07A]/50 font-serif text-[17px] text-[#E6CFA0]">
                {SITE.monogram}
              </span>
              <span className="font-serif text-[26px] font-normal tracking-[0.02em] text-[#FAF7F1]">
                {SITE.name}
              </span>
            </div>
            <p className="font-serif italic text-[1.4rem] leading-[1.35] text-[#E6DAC6] max-w-[30ch]">
              “{SITE.headline}”
            </p>
            <p className="mt-5 text-[15px] leading-[1.68] text-[#E6DAC6]/78 max-w-[42ch]">
              {SITE.positioning}
            </p>
          </div>

          {/* Index Links */}
          <div className="md:col-span-4 md:pl-8">
            <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-[#CBB07A] mb-5">
              Site Index
            </p>
            <ul className="grid grid-cols-2 gap-x-6 gap-y-3">
              {NAVIGATION.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-[15px] text-[#E6DAC6]/85 hover:text-[#FAF7F1] hover:underline underline-offset-4 decoration-[#CBB07A]/60 transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Public Channels */}
          <div className="md:col-span-3">
            <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-[#CBB07A] mb-5">
              Channels & Reference
            </p>
            <ul className="space-y-3">
              <li>
                <a
                  href={SITE.social.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-[15px] text-[#E6DAC6]/85 hover:text-[#FAF7F1] transition-colors"
                >
                  LinkedIn <ArrowUpRight className="h-3.5 w-3.5 text-[#CBB07A]" />
                </a>
              </li>
              <li>
                <a
                  href={SITE.social.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-[15px] text-[#E6DAC6]/85 hover:text-[#FAF7F1] transition-colors"
                >
                  Instagram <ArrowUpRight className="h-3.5 w-3.5 text-[#CBB07A]" />
                </a>
              </li>
              <li>
                <a
                  href={SITE.social.tedx}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-[15px] text-[#E6DAC6]/85 hover:text-[#FAF7F1] transition-colors"
                >
                  TEDxTRP Talk <ArrowUpRight className="h-3.5 w-3.5 text-[#CBB07A]" />
                </a>
              </li>
              <li>
                <a
                  href={SITE.social.msiNewsdesk}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-[15px] text-[#E6DAC6]/85 hover:text-[#FAF7F1] transition-colors"
                >
                  MSI Newsdesk <ArrowUpRight className="h-3.5 w-3.5 text-[#CBB07A]" />
                </a>
              </li>
            </ul>

            <div className="mt-7 pt-5 border-t border-[#FAF7F1]/12">
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#E6DAC6]/60">
                Direct Inquiries
              </p>
              <p className="mt-1.5 text-[14px] text-[#E6DAC6]/85">
                {SITE.email ? (
                  <a
                    href={`mailto:${SITE.email}`}
                    className="hover:text-[#FAF7F1] underline underline-offset-4 decoration-[#CBB07A]/60"
                  >
                    {SITE.email}
                  </a>
                ) : (
                  <Link
                    href="/contact"
                    className="hover:text-[#FAF7F1] underline underline-offset-4 decoration-[#CBB07A]/60"
                  >
                    Use the contact form
                  </Link>
                )}
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Legal & Attribution Bar */}
        <div className="pt-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-[12px] text-[#E6DAC6]/62">
          <p>
            © {new Date().getFullYear()} {SITE.name}. Personal public profile — not an NGO or donation portal.
          </p>
        </div>
      </div>
    </footer>
  );
}
