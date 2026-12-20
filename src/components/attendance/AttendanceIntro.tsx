import Image from "next/image";

interface AttendanceIntroProps {
  headline: string;
  intro: string;
}

const PILLS = [
  { label: 'print("hi")', className: "bg-[var(--stc-yellow)] text-[var(--stc-navy)] -rotate-4" },
  { label: "servo motors", className: "bg-[var(--stc-navy)] text-[var(--stc-cream)] rotate-3" },
  { label: "fractions", className: "bg-[var(--stc-cream)] text-[var(--stc-navy)] -rotate-2" },
  { label: "Scratch", className: "bg-[var(--stc-orange)] text-[var(--stc-navy)] rotate-5" },
];

/**
 * The blue panel: brand, a headline that follows the current step, and on
 * wider screens the three steps and a few decorative pills. On phones it
 * shrinks to a short banner so the form stays near the top.
 */
export default function AttendanceIntro({ headline, intro }: AttendanceIntroProps) {
  return (
    <header className="surface-blue flex min-w-0 flex-[1_1_420px] flex-col justify-between gap-4 px-5 pt-5 pb-7 min-[700px]:gap-10 min-[700px]:px-[clamp(24px,5vw,80px)] min-[700px]:py-12">
      <p className="flex items-center gap-3">
        <Image src="/spill_the_code_logo.png" alt="" width={40} height={40} className="size-10" />
        <span className="font-heading text-2xl font-extrabold tracking-[-0.025em]">Spill the Code</span>
      </p>

      <div>
        <h1 className="font-heading text-[2.125rem] leading-[1.02] font-extrabold tracking-[-0.03em] min-[700px]:text-[clamp(2.5rem,1.6rem+2.6vw,4.25rem)]">
          {headline}
        </h1>
        <p className="mt-5 max-w-[460px] leading-normal font-semibold min-[700px]:text-[1.1875rem]">{intro}</p>
        <ol className="mt-8 hidden gap-3.5 text-[1.0625rem] min-[700px]:grid">
          {["Scan the code at the front desk", "Type your 4-digit Student ID", "Head to class"].map((step, i) => (
            <li key={step} className="flex items-baseline gap-3.5">
              <span aria-hidden="true" className="font-mono text-[0.8125rem] text-[var(--stc-yellow)]">
                {String(i + 1).padStart(2, "0")}
              </span>
              {step}
            </li>
          ))}
        </ol>
      </div>

      <div aria-hidden="true" className="hidden flex-wrap gap-2 font-mono text-sm leading-none font-semibold min-[700px]:flex">
        {PILLS.map((pill) => (
          <span key={pill.label} className={`rounded-full px-3 py-2 shadow-[0_0.15em_0_rgb(0_0_0/0.18)] ${pill.className}`}>
            {pill.label}
          </span>
        ))}
      </div>
    </header>
  );
}
