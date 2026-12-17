import HashLink from "@/components/HashLink";
import { HeroLogo, HeroPillHeap, HeroPillStrip } from "@/components/home/HeroArt";

const buttonBase =
  "inline-flex min-h-14 items-center justify-center rounded-xl border-2 px-8 py-3 text-base font-bold transition sm:text-lg " +
  "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring";

const HeroSection = () => {
  return (
    // relative: the logo and the pill heap are both positioned against the
    // section, so their percentages / cqw share one coordinate system.
    // isolate: a local stacking context, so the heap's -z-10 puts it above the
    // section background but under the text, without making the content
    // wrapper positioned (which would steal the logo's containing block).
    // md:pb reserves the strip where the heap lies (its left side is at most
    // ~8% of the hero's width tall), so pills never sit under the text or
    // buttons; vw tracks the heap's cqw because the hero is full width.
    // md:min-h fits the right-hand mound (~17.7vw tall) plus the upright logo
    // (94% of its width) with 4rem clear above and below it, so the logo never
    // crowds the header or the pile on wide screens, where both outgrow the text.
    <section className="surface-blue relative isolate py-16 sm:py-24 md:min-h-[calc(17.7vw+0.94*min(22vw,28rem)+8rem)] md:pb-[calc(8vw+2.5rem)] lg:pt-32">
      <HeroPillHeap />
      <div className="container mx-auto px-4">
        <div className="mx-auto max-w-6xl">
          <div className="@container text-center md:max-w-[58%] md:text-left">
            <HeroLogo />

            {/* No forced lines: the browser picks the breaks, so the headline
                always wraps instead of overflowing at 320px or with an enlarged
                browser font size. Each phrase is an inline-block, so breaks fall
                between phrases first and only split a phrase that can't fit on
                its own. The rem part of the clamp keeps the size responsive to
                the user's font-size setting; max/min stays under 2.5x. */}
            <h1 className="font-heading text-[clamp(2.5rem,1rem+8cqi,6rem)] leading-[1.05] font-extrabold tracking-tight text-balance">
              <span className="inline-block">Think creatively.</span>{" "}
              <span className="inline-block">Build boldly.</span>{" "}
              <span className="inline-block">Learn endlessly.</span>
            </h1>

            <p className="mx-auto mt-6 max-w-xl text-lg font-semibold leading-relaxed sm:text-xl md:mx-0 lg:mt-8">
              Coding & Robotics, Tutoring, and STEM Programs for ages 6 and above, at Erin Mills Town
              Centre in Mississauga.
            </p>

            {/* flex-wrap: in a narrow column the second button drops to a new
                line instead of both buttons squeezing and wrapping their labels. */}
            <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:flex-wrap sm:justify-center md:justify-start lg:mt-10">
              {/* The transparent border is invisible normally, but Forced Colors
                  mode (Windows High Contrast) strips the background and shadow
                  and paints borders in a system colour, so the button keeps an
                  outline there. */}
              {/* TODO(booking): point at /login?intent=trial once parent
                  accounts exist. Until then a trial is requested through the
                  contact form. */}
              <HashLink
                href="/#contact"
                className={`${buttonBase} border-transparent bg-accent text-accent-foreground shadow-[5px_5px_0_var(--secondary)] motion-safe:hover:translate-x-0.5 motion-safe:hover:translate-y-0.5 hover:shadow-[3px_3px_0_var(--secondary)]`}
              >
                Book a free trial
              </HashLink>
              <HashLink
                href="/#services"
                className={`${buttonBase} border-foreground text-foreground hover:bg-foreground hover:text-background`}
              >
                See the courses
              </HashLink>
            </div>

            <HeroPillStrip />
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
