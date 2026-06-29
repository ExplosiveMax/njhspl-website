import type { Metadata } from "next";
import "./globals.css";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://njhspl.org";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "New Jersey High School Pickleball League",
    template: "%s | NJHSPL"
  },
  description:
    "Building New Jersey's first statewide interscholastic pickleball league.",
  openGraph: {
    title: "New Jersey High School Pickleball League",
    description:
      "Building New Jersey's first statewide interscholastic pickleball league.",
    url: siteUrl,
    siteName: "New Jersey High School Pickleball League",
    images: [
      {
        url: "/hero-pickleball.png",
        width: 1672,
        height: 941,
        alt: "High school students playing pickleball"
      }
    ],
    type: "website"
  },
  twitter: {
    card: "summary_large_image",
    title: "New Jersey High School Pickleball League",
    description:
      "Building New Jersey's first statewide interscholastic pickleball league.",
    images: ["/hero-pickleball.png"]
  }
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-white text-slate-900 antialiased">
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
