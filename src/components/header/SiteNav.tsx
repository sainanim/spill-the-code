"use client";
import { useRef } from "react";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import HashLink from "@/components/HashLink";
import { NAV_LINKS, type NavLink } from "@/lib/navigation";

const MENU_ID = "site-menu";

const focusRing =
  "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring";

// Hover is an underline rather than a colour change: brand blue on cream is
// ~4.4:1, just under the 4.5:1 AA minimum for body-size text.
const textLink =
  "font-semibold decoration-2 underline-offset-8 hover:underline focus-visible:underline aria-[current=page]:underline";

// Same shape as the Hero's outline button, so the call to action reads as part
// of the same system.
const buttonLink =
  "inline-flex min-h-11 items-center rounded-xl border-[3px] border-foreground px-5 font-bold transition-colors hover:bg-foreground hover:text-background";

// Extra sizing in the mobile menu: full-width rows at least 48px tall, so
// every link is an easy touch target.
const mobileSize = "flex min-h-12 w-full items-center text-lg";

// The menu is a native popover, so it renders in the top layer: above every
// z-index, without pushing the page down. These classes undo the browser's
// centred-dialog defaults and pin it under the header instead.
const menuLayout =
  "fixed inset-x-0 top-(--header-height) bottom-auto m-0 h-auto w-full " +
  "max-h-[calc(100dvh-var(--header-height))] overflow-y-auto " +
  "border-0 border-b-[3px] border-foreground bg-background p-4 text-foreground lg:hidden";

// Fade and slide in and out. @starting-style (starting:) gives the open state a
// value to animate from, and allow-discrete (transition-discrete) keeps the menu
// displayed until the closing fade has finished. Motion-safe only: with reduced
// motion the menu simply appears and disappears.
const menuMotion =
  "opacity-0 -translate-y-2 open:opacity-100 open:translate-y-0 " +
  "data-open:opacity-100 data-open:translate-y-0 " +
  "starting:open:opacity-0 starting:open:-translate-y-2 " +
  "motion-safe:transition-[opacity,translate,display,overlay] motion-safe:transition-discrete motion-safe:duration-200";

// Hash links point at sections of the home page, not at a page of their own,
// so they never count as the current page.
const isCurrentPage = (href: string, pathname: string) =>
  !href.includes("#") && href === pathname;

const linkClassName = (link: NavLink, extra = "") =>
  `${link.variant === "button" ? buttonLink : textLink} ${focusRing} ${extra}`;

// Popover is Baseline Newly available. Browsers without it ignore [popover]
// and popovertarget, so the button toggles a data-open attribute instead (the
// matching CSS that hides the closed menu is in globals.css).
const supportsPopover = () => Object.hasOwn(HTMLElement.prototype, "popover");

const SiteNav = () => {
  const pathname = usePathname();
  const menuRef = useRef<HTMLUListElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);

  const setFallbackOpen = (open: boolean) => {
    menuRef.current?.toggleAttribute("data-open", open);
    buttonRef.current?.setAttribute("aria-expanded", String(open));
  };

  const toggleFallback = () => {
    if (supportsPopover()) return; // popovertarget already handled it
    setFallbackOpen(!menuRef.current?.hasAttribute("data-open"));
  };

  // A link click doesn't close a popover by itself, and client-side navigation
  // keeps the page (and the open menu) alive, so close it explicitly.
  const closeMenu = () => {
    if (supportsPopover()) menuRef.current?.hidePopover();
    else setFallbackOpen(false);
  };

  return (
    <nav aria-label="Primary" className="group">
      <ul className="hidden items-center gap-8 lg:flex">
        {NAV_LINKS.map((link) => (
          <li key={link.href}>
            <HashLink
              href={link.href}
              aria-current={isCurrentPage(link.href, pathname) ? "page" : undefined}
              className={linkClassName(link)}
            >
              {link.label}
            </HashLink>
          </li>
        ))}
      </ul>

      {/* popoverTarget makes the browser toggle the menu and report its
          expanded/collapsed state to screen readers; no React state needed. */}
      <button
        ref={buttonRef}
        type="button"
        popoverTarget={MENU_ID}
        aria-controls={MENU_ID}
        aria-label="Menu"
        onClick={toggleFallback}
        className={`inline-flex size-11 items-center justify-center rounded-lg lg:hidden ${focusRing}`}
      >
        {/* Icon swap is pure CSS: the nav "has" an open menu or it doesn't. */}
        <Menu
          aria-hidden="true"
          className="size-7 group-has-[:popover-open]:hidden group-has-[[data-open]]:hidden"
        />
        <X
          aria-hidden="true"
          className="hidden size-7 group-has-[:popover-open]:block group-has-[[data-open]]:block"
        />
      </button>

      {/* Placed straight after its button so focus order and the browser's
          implicit popover relationship both follow the reading order. */}
      <ul
        ref={menuRef}
        id={MENU_ID}
        popover="auto"
        className={`flex-col gap-2 open:flex data-open:flex ${menuLayout} ${menuMotion}`}
      >
        {NAV_LINKS.map((link) => (
          <li key={link.href}>
            <HashLink
              href={link.href}
              aria-current={isCurrentPage(link.href, pathname) ? "page" : undefined}
              onClick={closeMenu}
              className={linkClassName(
                link,
                link.variant === "button" ? `${mobileSize} mt-2 justify-center` : mobileSize,
              )}
            >
              {link.label}
            </HashLink>
          </li>
        ))}
      </ul>
    </nav>
  );
};

export default SiteNav;
