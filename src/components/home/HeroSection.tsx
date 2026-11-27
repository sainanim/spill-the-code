import Image from "next/image";
import Link from "next/link";

const HEADLINE = ["Think Creatively.", "Build Boldly.", "Learn Endlessly."];

const buttonBase =
  "inline-flex min-h-14 items-center justify-center rounded-xl px-8 py-3 text-base font-bold transition sm:text-lg " +
  "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring";

const HeroSection = () => {
  return (
    <section className="surface-blue flex items-center overflow-hidden py-16 sm:py-24 md:min-h-[80svh] lg:py-32">
      <div className="container mx-auto px-4">
        <div className="mx-auto grid max-w-6xl items-center gap-10 md:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-16">
          <div className="@container text-center md:text-left">
            <h1 className="font-heading text-[clamp(2rem,12cqi,6rem)] leading-[1.05] font-extrabold tracking-tight">
              {HEADLINE.map((line) => (
                <span key={line} className="block whitespace-nowrap">
                  {line}
                </span>
              ))}
            </h1>

            <p className="mx-auto mt-6 max-w-xl text-lg font-semibold leading-relaxed sm:text-xl md:mx-0 lg:mt-8">
              Hands-on coding, AI, robotics and math classes for ages 8 to 22, at Erin Mills Town
              Centre in Mississauga.
            </p>

            <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:justify-center md:justify-start lg:mt-10">
              <Link
                href="/courses"
                className={`${buttonBase} bg-accent text-accent-foreground shadow-[5px_5px_0_var(--stc-navy)] hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-[3px_3px_0_var(--stc-navy)] motion-reduce:transform-none`}
              >
                See the courses
              </Link>
              <Link
                href="/#contact-us"
                className={`${buttonBase} border-2 border-foreground text-foreground hover:bg-foreground hover:text-background`}
              >
                Ask about a class
              </Link>
            </div>
          </div>

          {/* Logo column: shown above the text on phones, to the right from md up. */}
          <div className="order-first flex justify-center md:order-none">
            <Image
              src="/spill_the_code_logo_solid.png"
              alt="Spill the Code logo"
              width={500}
              height={500}
              preload
              sizes="(min-width: 768px) 460px, 192px"
              className="h-auto w-36 sm:w-48 md:w-full md:max-w-md"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
