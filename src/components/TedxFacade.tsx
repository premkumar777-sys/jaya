"use client";

import { useState } from "react";
import { Play, ArrowUpRight } from "lucide-react";

export function TedxFacade({
  youtubeId,
  title,
  date,
  url,
}: {
  youtubeId: string;
  title: string;
  date: string;
  url: string;
}) {
  const [loaded, setLoaded] = useState(false);

  return (
    <div className="relative w-full">
      <div
        className={`relative w-full overflow-hidden bg-[#1D080B] border border-[#9E7B3B]/35 ${
          loaded ? "aspect-[16/9]" : "min-h-[268px] sm:min-h-0 sm:aspect-[16/9]"
        }`}
      >
        {loaded ? (
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${youtubeId}?autoplay=1&rel=0`}
            title={`TEDxTRP — ${title}`}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
            className="h-full w-full border-0"
          />
        ) : (
          <button
            type="button"
            onClick={() => setLoaded(true)}
            aria-label={`Play TEDxTRP talk: ${title}`}
            className="group relative flex h-full min-h-[268px] sm:min-h-0 w-full flex-col justify-between p-5 sm:p-10 text-left bg-[radial-gradient(circle_at_72%_32%,#5E1924_0%,#2A0B11_55%,#140608_100%)] cursor-pointer"
          >
            {/* Subtle stage lines */}
            <div
              className="absolute inset-2.5 sm:inset-4 border border-[#CBB07A]/25 pointer-events-none"
              aria-hidden="true"
            />
            <div
              className="absolute bottom-0 right-[12%] h-40 w-40 rounded-full bg-[#CBB07A]/10 blur-3xl pointer-events-none"
              aria-hidden="true"
            />

            <div className="relative flex flex-wrap items-center justify-between gap-2">
              <span className="font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.18em] sm:tracking-[0.22em] text-[#D7BC86]">
                TEDxTRP · Official Talk
              </span>
              <span className="font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.14em] sm:tracking-[0.18em] text-[#E6DAC6]/70">
                {date}
              </span>
            </div>

            <div className="relative my-auto py-4 max-w-2xl">
              <p className="font-serif italic text-[clamp(1.38rem,3.6vw,3rem)] leading-[1.12] sm:leading-[1.08] text-[#FAF7F1]">
                “{title}”
              </p>
              <p className="mt-3 sm:mt-4 text-[13px] sm:text-[14px] text-[#E6DAC6]/80">
                Jayalaxmi Aripina · Tap to load video player
              </p>
            </div>

            <div className="relative flex items-center gap-3.5 sm:gap-4">
              <span className="inline-flex h-11 w-11 sm:h-14 sm:w-14 items-center justify-center rounded-full border border-[#D7BC86]/70 bg-[#FAF7F1]/10 text-[#FAF7F1] transition-all duration-300 group-hover:scale-105 group-hover:bg-[#FAF7F1] group-hover:text-[#5E1924] shrink-0">
                <Play className="h-4 w-4 sm:h-5 sm:w-5 ml-0.5 fill-current" />
              </span>
              <span className="font-mono text-[10.5px] sm:text-[11px] uppercase tracking-[0.2em] text-[#E6DAC6] group-hover:text-[#FAF7F1]">
                Play Talk
              </span>
            </div>
          </button>
        )}
      </div>

      <div className="mt-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-[12.5px] sm:text-[13px] text-[#655A51]">
        <span>Privacy-enhanced embed loads only on tap.</span>
        <a
          href={url}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 py-1 font-mono text-[11px] uppercase tracking-[0.16em] text-[#5E1924] hover:underline underline-offset-4 self-start sm:self-auto"
        >
          Open on YouTube <ArrowUpRight className="h-3.5 w-3.5" />
        </a>
      </div>
    </div>
  );
}
