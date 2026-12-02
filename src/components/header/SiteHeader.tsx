import Image from "next/image";
import Link from "next/link";
import SiteNav from "./SiteNav";

// Stays a Server Component: only the nav needs the browser (current page,
// mobile menu), so everything else ships as plain HTML with no JS.
const SiteHeader = () => {
  return (
    // Height comes from --header-height in globals.css, the same value
    // scroll-padding-top uses, so anchor jumps always land below the header.
    // z-40 keeps it above page sections but under the cart drawer (z-[60]).
    <header className="surface-cream sticky top-0 z-40 h-(--header-height) border-b-[3px] border-foreground">
      <div className="container mx-auto flex h-full items-center justify-between gap-6 px-4">
        <Link
          href="/"
          className="flex items-center gap-3 rounded-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
        >
          {/* Empty alt: the visible name beside it already labels the link,
              so screen readers don't announce "Spill the Code" twice. */}
          <Image
            src="/spill_the_code_logo.png"
            alt=""
            width={40}
            height={40}
            sizes="40px"
            loading="eager"
            className="size-10"
          />
          <span className="font-heading text-xl font-extrabold tracking-tight lg:text-2xl">
            Spill the Code
          </span>
        </Link>

        <SiteNav />
      </div>
    </header>
  );
};

export default SiteHeader;
