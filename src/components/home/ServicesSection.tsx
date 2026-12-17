"use client";

import { useEffect, useId, useLayoutEffect, useRef, useState, type KeyboardEvent } from "react";
import HashLink from "@/components/HashLink";
import StepTrack from "../StepTrack";
import SubjectTiles from "./SubjectTiles";
import ProgramTickets from "./ProgramTickets";
import styles from "./ServicesSection.module.css";
import { SERVICES, type Service } from "@/lib/services";

// Courses: the flagship, and where the hero's main button points.
const DEFAULT_INDEX = SERVICES.findIndex((service) => service.id === "courses");

interface ServicesSectionProps {
  id?: string;
}

const ServicesSection = ({ id }: ServicesSectionProps) => {
  const [selectedIndex, setSelectedIndex] = useState(DEFAULT_INDEX);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const panelRefs = useRef<(HTMLDivElement | null)[]>([]);
  const panelsRef = useRef<HTMLDivElement>(null);
  const baseId = useId();
  const tabId = (i: number) => `${baseId}-tab-${i}`;

  // React only knows `hidden` as a true/false attribute, so it renders plain
  // `hidden` (also the server HTML, so nothing flashes before hydration).
  // Upgrade inactive panels to hidden="until-found" so find-in-page can
  // still reach their text. Before paint, so there's no frame where they
  // differ. Browsers without support treat the value as plain `hidden`.
  useLayoutEffect(() => {
    panelRefs.current.forEach((panel, i) => {
      if (panel && i !== selectedIndex) panel.setAttribute("hidden", "until-found");
    });
  }, [selectedIndex]);

  // Find-in-page reveals a matching hidden panel on its own; follow it by
  // selecting that panel's tab. React has no prop for this event.
  useEffect(() => {
    const panels = panelsRef.current;
    if (!panels) return;
    const onBeforeMatch = (event: Event) => {
      const index = panelRefs.current.indexOf(event.target as HTMLDivElement);
      if (index !== -1) setSelectedIndex(index);
    };
    panels.addEventListener("beforematch", onBeforeMatch);
    return () => panels.removeEventListener("beforematch", onBeforeMatch);
  }, []);

  // Roving tabindex for a horizontal tablist: Left/Right wrap around,
  // Home/End jump. Up/Down are left alone so they still scroll the page.
  // Selection follows focus.
  const onKeyDown = (event: KeyboardEvent<HTMLButtonElement>) => {
    const count = SERVICES.length;
    let next: number | null = null;
    if (event.key === "ArrowRight") next = (selectedIndex + 1) % count;
    if (event.key === "ArrowLeft") next = (selectedIndex - 1 + count) % count;
    if (event.key === "Home") next = 0;
    if (event.key === "End") next = count - 1;
    if (next === null) return;
    event.preventDefault();
    setSelectedIndex(next);
    tabRefs.current[next]?.focus();
  };

  return (
    <section id={id} aria-labelledby="services-heading" className="surface-cream py-16 sm:py-24 lg:py-32">
      <div className="container mx-auto px-4">
        <div className="mx-auto max-w-6xl">
          <h2
            id="services-heading"
            className="max-w-4xl font-heading text-[clamp(1.75rem,1.2rem+1.6vw,2.25rem)] leading-[1.15] font-extrabold tracking-tight text-balance"
          >
            Choose between intriguing courses, specialized programs, or personalized tutoring.
          </h2>

          <div role="tablist" aria-label="Services" className={`${styles.rail} mt-10 flex max-w-3xl md:mt-14`}>
            {SERVICES.map((service, i) => {
              const selected = i === selectedIndex;
              return (
                <button
                  key={service.id}
                  ref={(el) => {
                    tabRefs.current[i] = el;
                  }}
                  id={tabId(i)}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  tabIndex={selected ? 0 : -1}
                  onClick={() => setSelectedIndex(i)}
                  onKeyDown={onKeyDown}
                  className={
                    `${styles.tab} flex flex-1 flex-col items-center gap-1 px-2 py-3 transition-colors md:py-4 ` +
                    "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring " +
                    (selected ? "text-foreground" : "text-[var(--text-secondary)] hover:text-foreground")
                  }
                >
                  <span aria-hidden="true" className="font-mono text-xs font-semibold md:text-sm">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="font-heading text-lg leading-tight font-extrabold tracking-tight md:text-2xl">
                    {service.name}
                  </span>
                </button>
              );
            })}
          </div>

          {/* No gap or padding here: hidden="until-found" panels keep a
              (empty) box, so spacing on them would leave stray gaps. */}
          <div ref={panelsRef} className="mt-10 md:mt-14">
            {SERVICES.map((service, i) => {
              const selected = i === selectedIndex;
              return (
                <div
                  key={service.id}
                  ref={(el) => {
                    panelRefs.current[i] = el;
                  }}
                  role="tabpanel"
                  aria-labelledby={tabId(i)}
                  // No tabIndex: every panel ends in its booking links, so
                  // keyboard users always have somewhere to land inside it.
                  hidden={!selected}
                >
                  <div className={selected ? styles.enter : undefined}>
                    <ServiceDetails service={service} />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

// Same yellow "pressable" button as the hero's main call to action.
const primaryButton =
  "inline-flex min-h-14 items-center justify-center rounded-[14px] border-2 border-transparent bg-accent px-8 text-lg font-bold text-accent-foreground " +
  "shadow-[5px_5px_0_var(--secondary)] transition hover:shadow-[3px_3px_0_var(--secondary)] " +
  "motion-safe:hover:translate-x-0.5 motion-safe:hover:translate-y-0.5 " +
  "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring";

function ServiceDetails({ service }: { service: Service }) {
  const { name, badge, summary, stats, cta } = service;
  return (
    <>
      <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
        <h3 className="font-heading text-[2rem] leading-tight font-extrabold tracking-tight sm:text-[2.5rem]">
          {name}
        </h3>
        <p className="inline-flex min-h-8 items-center rounded-full bg-secondary px-3.5 text-sm font-bold text-secondary-foreground">
          {badge}
        </p>
      </div>
      <p className="mt-4 max-w-2xl text-lg leading-relaxed">{summary}</p>

      {/* Key figures. Value then caption in the HTML too, so it reads
          naturally aloud ("6+ ages"). */}
      <ul className="mt-8 grid max-w-2xl grid-cols-3 divide-x-2 divide-foreground">
        {stats.map((stat) => (
          <li key={stat.label} className="flex flex-col px-3 first:ps-0 sm:px-6">
            <span className="font-heading text-[clamp(1.75rem,1.2rem+2.4vw,3rem)] leading-none font-extrabold tracking-tight">
              {stat.value}
            </span>
            <span className="mt-2 text-sm leading-snug font-semibold text-[var(--text-secondary)]">{stat.label}</span>
          </li>
        ))}
      </ul>

      <div className="mt-12">
        <ProgressionGraphic service={service} />
      </div>

      {/* Full-width stack on phones (as in the design), one row from sm up.
          mr-[5px] keeps the button's offset shadow inside the column. */}
      <div className="mt-10 mr-[5px] flex flex-col gap-4 sm:mt-12 sm:mr-0 sm:flex-row sm:flex-wrap sm:items-center sm:gap-6">
        <HashLink href={cta.href} className={primaryButton}>
          {cta.label}
        </HashLink>
        <HashLink
          href="/#pricing"
          className="inline-flex min-h-11 items-center justify-center rounded-lg font-bold underline decoration-2 underline-offset-[6px] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
        >
          See pricing
        </HashLink>
      </div>
    </>
  );
}

function ProgressionGraphic({ service }: { service: Service }) {
  const { progression } = service;
  switch (progression.kind) {
    case "ladder":
      return <StepTrack label={`${service.name} subjects`} tabs={progression.track.tabs} />;
    case "tiles":
      return <SubjectTiles subjects={progression.subjects} />;
    case "tickets":
      return <ProgramTickets programs={progression.programs} />;
    default: {
      // Exhaustiveness check: a new progression kind fails the build here.
      const unhandled: never = progression;
      return unhandled;
    }
  }
}

export default ServicesSection;
