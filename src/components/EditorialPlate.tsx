import Image from "next/image";
import type { ImageSlot } from "@/data/site";

const ASPECT_CLASSES: Record<ImageSlot["aspect"], string> = {
  portrait: "aspect-[3/4]",
  tall: "aspect-[4/5]",
  landscape: "aspect-[4/3]",
  wide: "aspect-[16/10]",
  square: "aspect-square",
};

const TONE_STYLES: Record<
  NonNullable<ImageSlot["tone"]>,
  {
    bg: string;
    frame: string;
    text: string;
    muted: string;
    accent: string;
    rule: string;
  }
> = {
  burgundy: {
    bg: "bg-[linear-gradient(155deg,#4A151E_0%,#2E0C12_62%,#1D080B_100%)]",
    frame: "border-[#CBB07A]/35",
    text: "text-[#FAF7F1]",
    muted: "text-[#E6DAC6]/72",
    accent: "text-[#D7BC86]",
    rule: "bg-[#CBB07A]/40",
  },
  charcoal: {
    bg: "bg-[linear-gradient(160deg,#25211E_0%,#191614_65%,#12100E_100%)]",
    frame: "border-[#FAF7F1]/18",
    text: "text-[#FAF7F1]",
    muted: "text-[#E4DAC6]/65",
    accent: "text-[#CBB07A]",
    rule: "bg-[#CBB07A]/35",
  },
  linen: {
    bg: "bg-[linear-gradient(155deg,#EFE8DA_0%,#E4D9C4_100%)]",
    frame: "border-[#171412]/16",
    text: "text-[#171412]",
    muted: "text-[#584E45]",
    accent: "text-[#5E1924]",
    rule: "bg-[#9E7B3B]/45",
  },
  ivory: {
    bg: "bg-[linear-gradient(155deg,#FAF7F1_0%,#EDE5D6_100%)]",
    frame: "border-[#171412]/14",
    text: "text-[#171412]",
    muted: "text-[#5F544B]",
    accent: "text-[#7A5C24]",
    rule: "bg-[#5E1924]/30",
  },
};

export function EditorialPlate({
  plate,
  priority = false,
  className = "",
  sizes = "(max-width: 768px) 100vw, 50vw",
  showHint = true,
  aspectOverride,
}: {
  plate: ImageSlot;
  priority?: boolean;
  className?: string;
  sizes?: string;
  showHint?: boolean;
  aspectOverride?: string;
}) {
  const aspectClass = aspectOverride ?? ASPECT_CLASSES[plate.aspect];
  const tone = TONE_STYLES[plate.tone ?? "linen"];

  if (plate.src) {
    return (
      <div
        className={`relative w-full overflow-hidden bg-[#ECE4D4] ${aspectClass} ${className}`}
      >
        <Image
          src={plate.src}
          alt={plate.alt}
          fill
          priority={priority}
          sizes={sizes}
          className="object-cover transition-transform duration-700 ease-out hover:scale-[1.02]"
          style={{ objectPosition: plate.objectPosition ?? "center 20%" }}
        />
      </div>
    );
  }

  return (
    <div
      role="img"
      aria-label={`${plate.alt} — photograph pending approval`}
      className={`group relative w-full overflow-hidden ${aspectClass} ${tone.bg} ${className} select-none`}
    >
      {/* Subtle architectural double-hairline inner frame */}
      <div
        className={`absolute inset-2.5 sm:inset-5 border ${tone.frame} pointer-events-none transition-opacity duration-500`}
        aria-hidden="true"
      />

      {/* Precision print-studio crop marks */}
      <span
        className={`absolute top-1.5 left-1.5 sm:top-2.5 sm:left-2.5 w-2.5 h-2.5 sm:w-3 sm:h-3 border-t border-l ${tone.frame} opacity-80`}
        aria-hidden="true"
      />
      <span
        className={`absolute top-1.5 right-1.5 sm:top-2.5 sm:right-2.5 w-2.5 h-2.5 sm:w-3 sm:h-3 border-t border-r ${tone.frame} opacity-80`}
        aria-hidden="true"
      />
      <span
        className={`absolute bottom-1.5 left-1.5 sm:bottom-2.5 sm:left-2.5 w-2.5 h-2.5 sm:w-3 sm:h-3 border-b border-l ${tone.frame} opacity-80`}
        aria-hidden="true"
      />
      <span
        className={`absolute bottom-1.5 right-1.5 sm:bottom-2.5 sm:right-2.5 w-2.5 h-2.5 sm:w-3 sm:h-3 border-b border-r ${tone.frame} opacity-80`}
        aria-hidden="true"
      />

      {/* Quiet botanical / geometric horizon watermark */}
      <svg
        viewBox="0 0 240 240"
        className={`absolute inset-0 w-full h-full pointer-events-none opacity-[0.07] ${tone.text}`}
        aria-hidden="true"
      >
        <circle cx="120" cy="120" r="82" fill="none" stroke="currentColor" strokeWidth="0.6" />
        <circle cx="120" cy="120" r="56" fill="none" stroke="currentColor" strokeWidth="0.5" strokeDasharray="3 5" />
        <line x1="120" y1="20" x2="120" y2="220" stroke="currentColor" strokeWidth="0.4" />
        <line x1="20" y1="120" x2="220" y2="120" stroke="currentColor" strokeWidth="0.4" />
      </svg>

      {/* Content */}
      <div className="relative h-full w-full flex flex-col justify-between p-4 sm:p-8">
        <div className="flex items-center justify-between gap-2">
          <span className={`font-mono text-[9px] sm:text-[10px] uppercase tracking-[0.16em] sm:tracking-[0.22em] whitespace-nowrap ${tone.accent}`}>
            {plate.plateCode}
          </span>
          <span className={`font-mono text-[8.5px] sm:text-[10px] uppercase tracking-[0.12em] sm:tracking-[0.18em] whitespace-nowrap ${tone.muted}`}>
            Photo Pending
          </span>
        </div>

        <div className="my-auto text-center px-2">
          <div className={`w-8 sm:w-10 h-px ${tone.rule} mx-auto mb-3.5 sm:mb-5`} aria-hidden="true" />
          <p className={`font-serif italic text-[clamp(1.2rem,2.4vw,2rem)] leading-tight ${tone.text}`}>
            {plate.label}
          </p>
          {showHint ? (
            <p
              className={`mt-2.5 sm:mt-3 text-[11.5px] sm:text-[13px] leading-relaxed max-w-[26ch] sm:max-w-[28ch] mx-auto ${tone.muted}`}
            >
              {plate.hint}
            </p>
          ) : null}
        </div>

        <div className="flex items-center justify-between gap-2">
          <span className={`font-mono text-[8px] sm:text-[9px] uppercase tracking-[0.14em] sm:tracking-[0.2em] truncate ${tone.muted}`}>
            Jayalaxmi Aripina
          </span>
          <span className={`font-mono text-[8px] sm:text-[9px] uppercase tracking-[0.14em] sm:tracking-[0.16em] shrink-0 ${tone.muted}`}>
            {plate.aspect}
          </span>
        </div>
      </div>
    </div>
  );
}
