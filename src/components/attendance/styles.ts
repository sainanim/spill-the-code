// Class names the attendance steps share. The contact form has similar
// fields, but this is only their second use, so they aren't merged yet.

export const fieldStyles =
  "peer min-h-14 w-full min-w-0 rounded-xl border-2 border-[var(--stc-navy)] bg-white px-4 text-lg text-[var(--stc-navy)] " +
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring " +
  // Error state: border, tint and a message below, never colour alone.
  "user-invalid:border-error user-invalid:bg-(--stc-error-tint) aria-invalid:border-error aria-invalid:bg-(--stc-error-tint)";

/** The message under a field. Shown by peer-user-invalid, so it must follow its field. */
export const fieldErrorStyles =
  "hidden items-start gap-1.5 text-[0.9375rem] leading-snug font-bold text-error peer-user-invalid:flex peer-aria-invalid:flex";

export const stepHeadingStyles = "font-heading text-[2.125rem] leading-tight font-extrabold tracking-[-0.025em]";

/** "← Back" and similar: text buttons with a 44px tap target. */
export const textButtonStyles =
  "inline-flex min-h-11 cursor-pointer items-center gap-1.5 font-bold underline underline-offset-[5px] " +
  "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring";
