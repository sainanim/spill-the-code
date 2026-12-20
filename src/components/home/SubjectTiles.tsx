import type { TutoringSubject } from "@/lib/services";

// One brand colour per tile, in subject order. Navy last: the darkest block
// anchors the end of the row.
const TILE_STYLES = [
  "bg-accent text-accent-foreground",
  "bg-highlight text-highlight-foreground",
  "bg-primary text-primary-foreground",
  "bg-secondary text-secondary-foreground",
];

interface SubjectTilesProps {
  subjects: TutoringSubject[];
}

/**
 * Tutoring's graphic: a chunky block per subject, in the same bordered,
 * hard-shadowed style as the hero's buttons. 2×2 in a narrow panel, one row
 * of four once the panel is wide enough (container query, not viewport).
 */
const SubjectTiles = ({ subjects }: SubjectTilesProps) => (
  <div className="@container">
    <ul className="grid grid-cols-2 gap-4 sm:gap-6 @3xl:grid-cols-4">
      {subjects.map((subject, i) => (
        <li
          key={subject.name}
          className={
            "flex flex-col rounded-2xl border-[3px] border-foreground p-5 shadow-[5px_5px_0_var(--secondary)] sm:p-6 " +
            TILE_STYLES[i % TILE_STYLES.length]
          }
        >
          {/* Decoration: the subject name right below says the same thing. */}
          <span aria-hidden="true" className="font-heading text-5xl leading-none font-extrabold sm:text-6xl">
            {subject.glyph}
          </span>
          <h4 className="mt-6 font-heading text-xl leading-tight font-extrabold tracking-tight sm:mt-10 sm:text-2xl">
            {subject.name}
          </h4>
          <p className="mt-2 text-sm leading-snug">{subject.coverage}</p>
        </li>
      ))}
    </ul>
  </div>
);

export default SubjectTiles;
