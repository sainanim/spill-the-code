import type { Metadata } from "next";
import "./globals.css";
import StickyHeader from "@/components/StickyHeader";
import Footer from "@/components/Footer";
import { CartProvider } from "@/components/cart/CartProvider";
import { geistSans, geistMono, bricolageGrotesque } from "@/lib/fonts";

export const metadata: Metadata = {
  title: "Spill the Code",
  description: "Academy of Intelligent Minds",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} ${bricolageGrotesque.variable} antialiased`}
      >
        <CartProvider>
          {/* <StickyHeader /> */ }
          {children}
          <Footer />
        </CartProvider>
      </body>
    </html>
  );
}
