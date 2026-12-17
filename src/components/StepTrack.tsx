"use client";

import { useId, useRef, useState, type KeyboardEvent } from "react";
import { motion, useReducedMotion } from "framer-motion";
import type { TrackTab } from "@/lib/services";

// Three-across, every card stretches to the row's height and the lower steps
// start further down, so the tops always climb by 4rem whichever card has
// the most text. (Fixed min-heights broke as soon as a step's text outgrew
// its height.)
const STEP_STYLES = [
  "bg-accent text-accent-foreground @2xl:mt-32",
  "bg-highlight text-highlight-foreground @2xl:mt-16",
  "bg-primary text-primary-foreground",
];

interface StepTrackProps {
  /** Accessible name for the subject tablist, e.g. "Course subjects". */
  label: string;
  tabs: TrackTab[];
}

/**
 * Subject pills plus the three-step ladder for the selected subject. It has
 * no heading of its own: whatever contains it (the Courses panel) provides
 * the heading and intro, so the ladder can sit under any title.
 */
const StepTrack = ({ label, tabs }: StepTrackProps) => {
  const [activeIndex, setActiveIndex] = useState(0);
  // Animate only swaps the visitor asks for. Animating the first render
  // would bake `opacity: 0` into the server HTML, leaving the ladder blank
  // until JavaScript loads (or for good, if it never does).
  const [hasSwitched, setHasSwitched] = useState(false);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const reduceMotion = useReducedMotion();
  const baseId = useId();

  const active = tabs[activeIndex];
  const tabId = (i: number) => `${baseId}-tab-${i}`;

  const select = (i: number) => {
    setActiveIndex(i);
    setHasSwitched(true);
  };

  // Arrow keys move between pills (standard tablist keyboard behaviour).
  const onKeyDown = (e: KeyboardEvent<HTMLButtonElement>) => {
    const last = tabs.length - 1;
    let next: number | null = null;
    if (e.key === "ArrowRight") next = activeIndex === last ? 0 : activeIndex + 1;
    if (e.key === "ArrowLeft") next = activeIndex === 0 ? last : activeIndex - 1;
    if (e.key === "Home") next = 0;
    if (e.key === "End") next = last;
    if (next === null) return;
    e.preventDefault();
    select(next);
    tabRefs.current[next]?.focus();
  };

  return (
    // A size container: the ladder goes three-across based on the space it is
    // given (a panel beside a rail), not on the viewport's width.
    <div className="@container">
      {/* One row, never wrapped: wrapped rows make the tab order hard to
          follow. If the pills ever outgrow the width (larger text, a fifth
          subject) the row scrolls sideways instead. The padding and negative
          margin leave room for the focus outline, which the scroll container
          would otherwise clip. */}
      <div role="tablist" aria-label={label} className="-m-2 flex gap-2.5 overflow-x-auto p-2 sm:gap-3">
        {tabs.map((tab, i) => {
          const selected = i === activeIndex;
          return (
            <button
              key={tab.id}
              ref={(el) => {
                tabRefs.current[i] = el;
              }}
              id={tabId(i)}
              type="button"
              role="tab"
              aria-selected={selected}
              tabIndex={selected ? 0 : -1}
              onClick={() => select(i)}
              onKeyDown={onKeyDown}
              className={
                "min-h-11 flex-none rounded-button px-4 text-[0.9375rem] font-bold transition-colors sm:px-6 sm:text-base " +
                "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring " +
                (selected
                  ? "bg-foreground text-background"
                  : "bg-[var(--background-secondary)] text-foreground hover:bg-[color-mix(in_srgb,var(--stc-blue)_18%,var(--stc-cream))]")
              }
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      <motion.div
        key={active.id}
        role="tabpanel"
        aria-labelledby={tabId(activeIndex)}
        initial={hasSwitched && !reduceMotion ? { opacity: 0, y: 12 } : false}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3, ease: "easeOut" }}
        className="mt-10 grid border-b-4 border-foreground @2xl:grid-cols-3"
      >
        {active.steps.map((step, i) => (
          <article key={step.label} className={`flex flex-col p-6 sm:p-8 ${STEP_STYLES[i]}`}>
            <p className="text-sm font-bold">{step.label}</p>
            <h4 className="mt-1 font-heading text-2xl leading-tight font-extrabold tracking-tight sm:text-3xl">
              {step.title}
            </h4>
            <ul className="mt-5 list-disc space-y-2 pl-5 leading-snug">
              {step.points.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
          </article>
        ))}
      </motion.div>
    </div>
  );
};

export default StepTrack;
