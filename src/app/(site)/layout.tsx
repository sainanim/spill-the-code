import SiteHeader from "@/components/header/SiteHeader";
import Footer from "@/components/Footer";

// The public marketing pages share the header and footer. Pages outside this
// route group, such as /attendance, get a bare <body> from the root layout.
export default function SiteLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <>
      <SiteHeader />
      {children}
      <Footer />
    </>
  );
}
