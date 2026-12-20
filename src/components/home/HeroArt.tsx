import Image from "next/image";
import type { CSSProperties } from "react";
import styles from "./HeroArt.module.css";
import { HERO_PILLS, MOBILE_PILLS, type PillTone } from "@/lib/heroPills";

// Raw palette values on purpose: the pills are a fixed brand mix that should
// look the same whatever surface they spill onto, not follow surface roles.
const TONE_CLASSES: Record<PillTone, string> = {
  yellow: "bg-[var(--stc-yellow)] text-[var(--stc-navy)]",
  orange: "bg-[var(--stc-orange)] text-[var(--stc-navy)]",
  navy: "bg-[var(--stc-navy)] text-[var(--stc-cream)]",
  white: "bg-[var(--stc-cream)] text-[var(--stc-navy)]",
};

const pillBase =
  "inline-block rounded-full font-mono font-semibold whitespace-nowrap leading-none " +
  "shadow-[0_0.15em_0_rgb(0_0_0/0.18)] rotate-[calc(var(--tilt)*1deg)]";

type PillVars = CSSProperties & Record<`--${string}`, number>;

/**
 * The logo the pills pour out of. Decorative: the header already names the
 * brand. Its resting pose is upright; the animation tips it 24deg to pour the
 * pills out, then rocks it back. rotate-0 is the identity on purpose: the
 * element keeps the same stacking context whether or not the animation runs.
 * Shown small above the text on phones; from md
 * up it sits on the right, positioned against the hero section so it shares
 * the heap's coordinates. Its vertical position lives in HeroArt.module.css
 * next to the tip position, which depends on it and on the right-[12%] /
 * w-[22%] values here. Rendered in the
 * content column, not the heap layer, so one <Image> serves both layouts.
 */
export function HeroLogo() {
  return (
    <Image
      src="/spill_the_code_logo_solid.png"
      alt=""
      width={500}
      height={500}
      loading="eager"
      fetchPriority="high"
      sizes="(min-width: 768px) min(22vw, 28rem), (min-width: 640px) 192px, 144px"
      className={`${styles.logo} mx-auto mb-8 h-auto w-36 rotate-0 sm:w-48 md:absolute md:right-[12%] md:m-0 md:w-[22%] md:max-w-md`}
    />
  );
}

/**
 * Desktop heap: an absolutely positioned layer covering the whole hero.
 * container-type: size makes cqw mean "% of the hero's width", so the pile
 * (positions, pill size, font size) scales as one picture. It is decoration
 * only: aria-hidden, no pointer events, and clipped at the hero's edges.
 */
export function HeroPillHeap() {
  return (
    <div
      aria-hidden="true"
      className={`${styles.heap} pointer-events-none absolute inset-0 -z-10 hidden overflow-clip [container-type:size] md:block`}
    >
      {HERO_PILLS.map((pill) => (
        // Two elements per pill so the animation can give the sideways and
        // the downward motion different easings (see HeroArt.module.css).
        // Positions are custom properties, not plain left/bottom, because the
        // keyframes compute each pill's start offset from the same numbers.
        <span
          key={`${pill.order}-${pill.term}`}
          style={{ "--x": pill.x, "--y": pill.y, "--tilt": pill.tilt, "--order": pill.order } as PillVars}
          className={`${styles.flight} absolute bottom-[calc(var(--y)*1cqw)] left-[calc(var(--x)*1cqw)]`}
        >
          <span
            className={`${styles.pill} ${pillBase} ${TONE_CLASSES[pill.tone]} px-[0.8em] py-[0.55em] text-[1.15cqw]`}
          >
            {pill.term}
          </span>
        </span>
      ))}
    </div>
  );
}

/**
 * Phone strip: a short, static, wrapping row under the CTAs. The full heap at
 * 360px would be dozens of unreadable specks, and phones get no animation.
 * aria-hidden because it repeats the intro paragraph's subjects as decoration.
 */
export function HeroPillStrip() {
  return (
    <div aria-hidden="true" className="mt-10 flex flex-wrap justify-center gap-2 md:hidden">
      {MOBILE_PILLS.map((pill) => (
        <span
          key={pill.term}
          style={{ "--tilt": pill.tilt } as PillVars}
          className={`${pillBase} ${TONE_CLASSES[pill.tone]} px-3 py-2 text-sm`}
        >
          {pill.term}
        </span>
      ))}
    </div>
  );
}
