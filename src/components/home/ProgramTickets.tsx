import type { Program } from "@/lib/services";
import styles from "./ProgramTickets.module.css";

interface ProgramTicketsProps {
  programs: Program[];
}

/**
 * Programs' graphic: each program is an event ticket, because each one ends
 * at a real event. The stub lists its three stages. The ticket shape is pure
 * decoration (CSS mask); the content is an ordinary heading, paragraph and
 * ordered list, so it reads correctly without the styling.
 */
const ProgramTickets = ({ programs }: ProgramTicketsProps) => (
  <div className={styles.scope}>
    <ul className={styles.list}>
      {programs.map((program) => (
        <li key={program.name} className={styles.wrap}>
          <article className={styles.ticket}>
            <div className={styles.main}>
              <h4 className="font-heading text-2xl leading-tight font-extrabold tracking-tight sm:text-3xl">
                {program.name}
              </h4>
              <p className="mt-2 max-w-xl leading-snug">{program.pitch}</p>
            </div>

            <ol className={`${styles.stub} text-sm font-semibold`}>
              {program.stages.map((stage, i) => (
                <li key={stage} className="flex items-baseline gap-2">
                  <span aria-hidden="true" className="font-mono text-xs opacity-80">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  {stage}
                </li>
              ))}
            </ol>
          </article>
        </li>
      ))}
    </ul>
  </div>
);

export default ProgramTickets;
