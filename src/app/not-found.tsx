import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <section className="py-28 sm:py-36">
      <div className="mx-auto max-w-[900px] px-6 sm:px-10 text-center">
        <p className="font-mono text-[11px] uppercase tracking-[0.26em] text-[#7A5C24] mb-6">
          Error 404 · Page Not Found
        </p>
        <h1 className="font-serif font-normal text-[clamp(2.8rem,6vw,4.8rem)] leading-[1.02] text-[#171412]">
          This folio could not be <em className="italic text-[#5E1924]">located.</em>
        </h1>
        <p className="mt-6 text-[1.0625rem] leading-[1.68] text-[#3A332E] max-w-[46ch] mx-auto">
          The page you requested may have moved or is no longer available. Return to the homepage to continue reading.
        </p>
        <div className="mt-10">
          <Link
            href="/"
            className="inline-flex items-center gap-2.5 bg-[#5E1924] px-7 py-4 font-mono text-[11px] uppercase tracking-[0.2em] text-[#FAF7F1] hover:bg-[#3D1018] transition-colors"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Return Home
          </Link>
        </div>
      </div>
    </section>
  );
}
