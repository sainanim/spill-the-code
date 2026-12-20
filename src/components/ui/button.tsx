import { cva, type VariantProps } from "class-variance-authority";

/**
 * The brand's chunky buttons, as class names, so they style any element: a
 * <button>, a next/link <Link> or a HashLink. Colours come from the surface
 * roles (bg-accent, bg-primary, ...), so a button adapts to the section it
 * sits in.
 *
 * "Pressable" buttons carry the hard 5px offset shadow; on hover they nudge
 * 2px into it, as if pressed. The nudge is spatial motion, so it only runs
 * for visitors who haven't asked for reduced motion; the shadow change still
 * shows the hover state for everyone.
 *
 * The 2px border is transparent on filled buttons: invisible normally, but
 * Forced Colors mode (Windows High Contrast) drops backgrounds and shadows
 * and paints borders, so the button keeps its outline there.
 */
export const buttonVariants = cva(
  "inline-flex items-center justify-center rounded-button border-2 text-center font-bold transition " +
    "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring",
  {
    variants: {
      variant: {
        /** Yellow: the main call to action on cream, blue and navy. */
        accent: "border-transparent bg-accent text-accent-foreground",
        /** The surface's own action colour (navy on yellow, yellow on navy). */
        primary: "border-transparent bg-primary text-primary-foreground",
        /** Secondary action: an outline that fills on hover. */
        outline: "border-foreground text-foreground hover:bg-foreground hover:text-background",
      },
      shadow: {
        none: "",
        navy:
          "shadow-[5px_5px_0_var(--stc-navy)] hover:shadow-[3px_3px_0_var(--stc-navy)] " +
          "motion-safe:hover:translate-x-0.5 motion-safe:hover:translate-y-0.5",
        orange:
          "shadow-[5px_5px_0_var(--stc-orange)] hover:shadow-[3px_3px_0_var(--stc-orange)] " +
          "motion-safe:hover:translate-x-0.5 motion-safe:hover:translate-y-0.5",
      },
      size: {
        lg: "min-h-14 px-8 py-3 text-[1.0625rem] sm:text-lg",
        md: "min-h-13 px-7 py-2.5 text-[1.0625rem]",
      },
    },
    defaultVariants: {
      variant: "accent",
      shadow: "navy",
      size: "lg",
    },
  },
);

export type ButtonVariantProps = VariantProps<typeof buttonVariants>;
