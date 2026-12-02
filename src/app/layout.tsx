import type { Metadata } from "next";
import "./globals.css";
import SiteHeader from "@/components/header/SiteHeader";
import Footer from "@/components/Footer";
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
        <SiteHeader />
        {children}
        <Footer />
      </body>
    </html>
  );
}
