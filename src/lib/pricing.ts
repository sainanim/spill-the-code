// Content for the home page Pricing section, and the single source for class
// prices: the Services badges read the same numbers, so a price change is one
// edit here.

import { formatCents } from "./money";

export interface PricingPlan {
  id: "group" | "private";
  /** Which services the plan covers, shown above the plan name. */
  eyebrow: string;
  name: string;
  /** Price per one-hour class, in cents (same unit as Stripe). */
  priceCents: number;
  points: string[];
  cta: { label: string; href: string };
}

// TODO(booking): point both buttons at /login once parent accounts exist.
// Until then, every booking goes through the contact form.
export const GROUP_CLASS: PricingPlan = {
  id: "group",
  eyebrow: "Courses and programs",
  name: "Group class",
  priceCents: 2500,
  points: [
    "Up to 4 kids of similar ages",
    "Best for new subjects like coding and robotics",
    "Pick any open time, week by week",
  ],
  cta: { label: "Book a group class", href: "/#contact" },
};

export const PRIVATE_CLASS: PricingPlan = {
  id: "private",
  eyebrow: "Tutoring",
  name: "Private class",
  priceCents: 3500,
  points: [
    "One-on-one with a teacher",
    "Follows the school curriculum",
    "Best for focused help, like catching up in math",
  ],
  cta: { label: "Book a private class", href: "/#contact" },
};

export const PRICING_PLANS: readonly PricingPlan[] = [GROUP_CLASS, PRIVATE_CLASS];

export const PRICING_INTRO =
  "Pay only for the classes you book: one week at a time, or repeat the same times for as many weeks as you like.";

export const PRICING_NOTE =
  "Every class is 1 hour, starting on the hour or half hour. Cancel or reschedule free up to 24 hours before. HST is added at checkout if it applies.";

/** "$25/hr": the short form used in badges. */
export const hourlyRate = (plan: PricingPlan) => `${formatCents(plan.priceCents)}/hr`;
