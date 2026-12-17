import Image from "next/image";
import HashLink from "@/components/HashLink";
import { CONTACT } from "@/lib/contact";
import { NAV_LINKS } from "@/lib/navigation";

// min-h-11: every footer link is a 44px tap target, so the columns are a
// little taller than the design's tightly spaced lists.
const link =
  "inline-flex min-h-11 items-center rounded-sm decoration-2 underline-offset-[6px] hover:underline " +
  "focus-visible:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring";

const columnHeading = "text-base font-bold text-primary";

// A Server Component: shared by every page through the root layout, and
// static, so it ships no JavaScript of its own.
const Footer = () => (
  <footer className="surface-navy px-4 pt-12 pb-8 text-[0.9375rem] sm:pt-16 sm:pb-10 lg:px-6">
    <div className="mx-auto flex max-w-6xl flex-wrap justify-between gap-x-12 gap-y-7">
      <div className="flex-[1_1_17.5rem]">
        <p className="flex items-center gap-2.5 sm:gap-3">
          <Image src="/spill_the_code_logo.png" alt="" width={40} height={40} className="size-9 sm:size-10" />
          <span className="font-heading text-xl font-extrabold tracking-tight sm:text-2xl">Spill the Code</span>
        </p>
        <p className="mt-4 max-w-xs leading-normal">
          Coding, robotics and tutoring for kids at Erin Mills Town Centre, Mississauga.
        </p>
      </div>

      {/* TODO(shop, auth): the design has a third "Parents" column with Log
          in (/login), Create an account (/signup) and Shop Blix kits (/shop).
          Add it back once those pages exist. */}
      <nav aria-label="Footer" className="grid grid-cols-2 gap-x-12 gap-y-6 sm:flex sm:flex-wrap">
        <div>
          <h2 className={columnHeading}>Explore</h2>
          <ul className="mt-1">
            {NAV_LINKS.map((item) => (
              <li key={item.href}>
                <HashLink href={item.href} className={link}>
                  {item.label}
                </HashLink>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className={columnHeading}>Follow</h2>
          <ul className="mt-1">
            <li>
              <a href={CONTACT.instagram} className={link}>
                Instagram
              </a>
            </li>
            <li>
              <a href={`mailto:${CONTACT.email}`} className={link}>
                Email us
              </a>
            </li>
          </ul>
        </div>
      </nav>
    </div>

    {/* TODO(content): link the policies once their pages exist; until then
        they are plain text so nothing points at a missing page. */}
    <div className="mx-auto mt-8 flex max-w-6xl flex-wrap gap-x-6 gap-y-2 border-t-2 border-foreground/25 pt-5 text-[0.8125rem] sm:mt-12 sm:pt-6 sm:text-sm">
      {/* Evaluated when the page is built, which for this static site is
          every deploy. */}
      <p>© {new Date().getFullYear()} Spill the Code</p>
      <p>Privacy policy</p>
      <p>Terms</p>
      <p>Refund policy</p>
    </div>
  </footer>
);

export default Footer;
