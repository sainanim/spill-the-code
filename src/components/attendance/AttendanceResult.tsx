import { Check, Star } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { formatDay, formatTime } from "@/lib/attendance";

export type Result =
  | { kind: "signed-in"; firstName: string; at: number }
  | { kind: "already-signed-in"; firstName: string; at: number }
  | { kind: "registered"; studentId: string };

interface AttendanceResultProps {
  result: Result;
  onDone: () => void;
  onSignInWithId: (studentId: string) => void;
}

/**
 * The card shown after signing in or registering. It renders inside the
 * kiosk's role="status" region, so screen readers read it out when it appears.
 */
export default function AttendanceResult({ result, onDone, onSignInWithId }: AttendanceResultProps) {
  const { icon, iconBg, title, text } = describe(result);

  return (
    <div className="mr-[5px] flex flex-col gap-4 rounded-2xl border-[3px] border-[var(--stc-navy)] bg-white p-6 shadow-[5px_5px_0_var(--stc-navy)] sm:p-8">
      <span
        aria-hidden="true"
        className={cn("inline-flex size-16 items-center justify-center rounded-full", iconBg)}
      >
        {icon}
      </span>
      <h2 className="font-heading text-[2rem] leading-[1.1] font-extrabold tracking-[-0.025em]">{title}</h2>

      {result.kind === "registered" && (
        <p className="rounded-[14px] border-[3px] border-[var(--stc-navy)] bg-[var(--stc-yellow)] p-4.5 text-center font-mono text-[3.5rem] leading-none font-semibold tracking-[0.3em] sm:p-4.5">
          {/* The letter spacing also follows the last digit; this pulls it back to centre. */}
          <span className="-mr-[0.3em]">{result.studentId}</span>
        </p>
      )}

      <p className="text-[1.0625rem] leading-relaxed">{text}</p>

      <div className="flex flex-wrap gap-3 pt-1">
        {result.kind === "registered" && (
          <button
            type="button"
            onClick={() => onSignInWithId(result.studentId)}
            data-autofocus
            className={cn(buttonVariants({ size: "md" }), "flex-[1_1_180px] cursor-pointer")}
          >
            Sign in now
          </button>
        )}
        <button
          type="button"
          onClick={onDone}
          data-autofocus={result.kind !== "registered" || undefined}
          className={cn(
            buttonVariants({ variant: "outline", shadow: "none", size: "md" }),
            "flex-[1_1_140px] cursor-pointer bg-white",
          )}
        >
          Done
        </button>
      </div>
    </div>
  );
}

function describe(result: Result) {
  switch (result.kind) {
    case "signed-in":
      return {
        icon: <Check strokeWidth={3} className="size-8" />,
        iconBg: "bg-[var(--stc-yellow)]",
        title: `You're signed in, ${result.firstName}!`,
        text: `${formatDay(result.at)} at ${formatTime(result.at)}. Grab a seat, class is about to start.`,
      };
    case "already-signed-in":
      return {
        icon: <Check strokeWidth={3} className="size-8" />,
        // The design's #e3ecf2: 10 percent blue over cream.
        iconBg: "bg-(--background-secondary)",
        title: `You already signed in, ${result.firstName}.`,
        text: `We have you down at ${formatTime(result.at)} today, so you are all set.`,
      };
    case "registered":
      return {
        icon: <Star strokeWidth={2.5} className="size-8 fill-current" />,
        iconBg: "bg-[var(--stc-yellow)]",
        title: "Your Student ID is",
        text: "Remember it, or take a photo of this screen. You will type it every time you come in.",
      };
  }
}
