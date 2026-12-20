import HashLink from "@/components/HashLink";
import { buttonVariants } from "@/components/ui/button";
import { formatCents } from "@/lib/money";
import { PRICING_INTRO, PRICING_NOTE, PRICING_PLANS, type PricingPlan } from "@/lib/pricing";

// The private class is a navy card: surface-navy swaps the colour roles
// inside it, so its text turns cream and the same bg-primary button turns
// yellow (navy on the white card) with no per-card button classes.
const CARD_STYLES: Record<PricingPlan["id"], string> = {
  group: "bg-card text-card-foreground shadow-[5px_5px_0_var(--stc-navy)]",
  private: "surface-navy shadow-[5px_5px_0_var(--stc-blue)]",
};

const planButton = buttonVariants({ variant: "primary", shadow: "orange", size: "md" });

interface PricingSectionProps {
  id?: string;
}

// A Server Component: static content, so it ships no JavaScript.
const PricingSection = ({ id }: PricingSectionProps) => (
  <section id={id} aria-labelledby="pricing-heading" className="surface-yellow py-16 sm:py-24 lg:py-28">
    <div className="container mx-auto px-4 lg:px-6">
      <div className="mx-auto max-w-6xl">
        <h2
          id="pricing-heading"
          className="font-heading text-[clamp(1.75rem,1.2rem+1.6vw,2.5rem)] leading-[1.15] font-extrabold tracking-tight text-balance"
        >
          Simple, per-class pricing.
        </h2>
        <p className="mt-3 max-w-2xl text-[1.0625rem] leading-relaxed sm:mt-4 sm:text-lg">{PRICING_INTRO}</p>

        {/* mr-[5px] on phones keeps the cards' offset shadows inside the
            column, as in the design. */}
        <ul className="mt-8 mr-[5px] grid gap-6 sm:mt-12 md:mr-0 md:grid-cols-2 md:gap-8">
          {PRICING_PLANS.map((plan) => (
            <li key={plan.id} className="flex">
              <PlanCard plan={plan} />
            </li>
          ))}
        </ul>

        <p className="mt-7 text-[0.9375rem] leading-relaxed font-semibold sm:mt-10 sm:text-base">{PRICING_NOTE}</p>
      </div>
    </div>
  </section>
);

function PlanCard({ plan }: { plan: PricingPlan }) {
  return (
    <article
      className={`flex w-full flex-col rounded-2xl border-[3px] border-[var(--stc-navy)] p-6 sm:p-9 ${CARD_STYLES[plan.id]}`}
    >
      <p className="text-sm font-bold">{plan.eyebrow}</p>
      <h3 className="mt-1 font-heading text-[1.625rem] leading-tight font-extrabold tracking-tight sm:text-[1.875rem]">
        {plan.name}
      </h3>

      <p className="mt-3 flex items-baseline gap-2 sm:mt-5">
        <span className="font-heading text-[3.25rem] leading-none font-extrabold tracking-tight sm:text-[4rem]">
          {formatCents(plan.priceCents)}
        </span>
        <span className="font-semibold sm:text-lg">per hour</span>
      </p>

      <ul className="mt-4 flex-1 list-disc space-y-1 pl-5 leading-normal sm:mt-6 sm:text-[1.0625rem]">
        {plan.points.map((point) => (
          <li key={point}>{point}</li>
        ))}
      </ul>

      <HashLink href={plan.cta.href} className={`mt-5 sm:mt-8 sm:self-start ${planButton}`}>
        {plan.cta.label}
      </HashLink>
    </article>
  );
}

export default PricingSection;
