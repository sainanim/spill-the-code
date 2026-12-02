export type NavLink = {
  label: string;
  href: string;
  /** "button" renders the link as the header's bordered call to action. */
  variant?: "button";
};

// Events and Courses still point at their own pages so the live site keeps
// working. When those sections move onto the home page, switch them to
// "/#events" and "/#courses" here; nothing else needs to change.
export const NAV_LINKS: readonly NavLink[] = [
  { label: "Services", href: "/#services" },
  { label: "Events", href: "/events" },
  { label: "Courses", href: "/courses" },
  { label: "About us", href: "/#about-us" },
  { label: "Contact us", href: "/#contact-us", variant: "button" },
];
