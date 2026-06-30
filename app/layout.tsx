import type { Metadata } from "next";
import { Manrope, Playfair_Display } from "next/font/google";
import "./globals.css";

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap"
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap"
});

export const metadata: Metadata = {
  metadataBase: new URL("https://catredu.com"),
  title: "Centre for Advanced Training & Research Foundation",
  description:
    "A Section 8 foundation advancing skill development, vocational education, entrepreneurship, digital learning and community advancement across India.",
  icons: {
    icon: "/icon.png",
    apple: "/icon.png"
  },
  openGraph: {
    title: "Centre for Advanced Training & Research Foundation",
    description:
      "A Section 8 foundation advancing skill development, vocational education, entrepreneurship, digital learning and community advancement across India.",
    images: ["/catrf-logo.png"],
    type: "website"
  }
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${manrope.variable} ${playfair.variable}`}>{children}</body>
    </html>
  );
}
