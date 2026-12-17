export type NavLink = {
  label: string;
  href: string;
};

// Every link points at a section of the home page. The "/" prefix makes them
// work from other pages too: HashLink scrolls in place when already on "/".
//
// TODO(shop, auth): the design also has a Shop button and an account icon
// (to /login) in the header, and "Shop Blix kits" in the phone menu. They are
// left out until those pages exist; booking actions go to the contact form
// in the meantime.
export const NAV_LINKS: readonly NavLink[] = [
  { label: "Services", href: "/#services" },
  { label: "Pricing", href: "/#pricing" },
  { label: "About us", href: "/#about" },
  { label: "Contact us", href: "/#contact" },
];
