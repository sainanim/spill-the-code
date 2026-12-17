import Image from "next/image";
import TeacherCard from "./TeacherCard";
import { ABOUT_INTRO, TEACHERS, VALUES } from "@/lib/about";

interface AboutSectionProps {
  id?: string;
}

// A Server Component: static content, so it ships no JavaScript.
const AboutSection = ({ id }: AboutSectionProps) => (
  <section id={id} aria-labelledby="about-heading" className="surface-cream py-16 sm:py-24 lg:py-28">
    <div className="container mx-auto px-4 lg:px-6">
      <div className="mx-auto max-w-6xl">
        {/* The photo comes first in the HTML because it leads on phones; from
            lg up the grid places it in the right-hand column instead. */}
        <div className="grid items-center gap-9 lg:grid-cols-2 lg:gap-14">
          {/* Below the fold, so it lazy-loads (next/image's default) at normal
              priority: only the hero logo is fetched with high priority. */}
          <Image
            src="/imgs/STC_Opening.JPG"
            alt="The ribbon cutting at the Spill the Code storefront in Erin Mills Town Centre"
            width={1600}
            height={1066}
            sizes="(min-width: 1152px) 548px, (min-width: 1024px) calc(50vw - 4.75rem), calc(100vw - 2.3rem)"
            className="mr-[5px] aspect-[3/2] w-[calc(100%-5px)] rounded-2xl border-[3px] border-[var(--stc-navy)] object-cover shadow-[5px_5px_0_var(--stc-navy)] lg:col-start-2 lg:row-start-1 lg:mr-0 lg:w-full"
          />

          <div className="lg:col-start-1 lg:row-start-1">
            <h2
              id="about-heading"
              className="font-heading text-[clamp(1.75rem,1.2rem+1.6vw,2.5rem)] leading-[1.15] font-extrabold tracking-tight text-balance"
            >
              A bigger space at Erin Mills Town Centre.
            </h2>
            <p className="mt-3.5 text-[1.0625rem] leading-relaxed sm:mt-5 sm:text-lg">{ABOUT_INTRO}</p>

            {/* An ordered list: the 01–03 numbers are the list's own order,
                shown in mono and hidden from screen readers, which already
                announce the position. */}
            <ol className="mt-8 grid gap-4">
              {VALUES.map((value, i) => (
                <li key={value.name} className="flex items-baseline gap-4">
                  <span aria-hidden="true" className="font-mono text-[0.8125rem] font-semibold">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span>
                    <strong>{value.name}.</strong> {value.description}
                  </span>
                </li>
              ))}
            </ol>
          </div>
        </div>

        <h3 className="mt-10 font-heading text-2xl font-extrabold tracking-tight sm:mt-24 sm:text-[2rem]">
          Meet the teachers
        </h3>
        {/* auto-fill, not auto-fit: the cards keep a third of the row each,
            so the row's look doesn't change when a third teacher is added. */}
        <ul className="mt-4.5 grid gap-3.5 sm:mt-8 sm:grid-cols-[repeat(auto-fill,minmax(16.25rem,1fr))] sm:gap-8">
          {TEACHERS.map((teacher) => (
            <li key={teacher.name}>
              <TeacherCard teacher={teacher} />
            </li>
          ))}
        </ul>
      </div>
    </div>
  </section>
);

export default AboutSection;
