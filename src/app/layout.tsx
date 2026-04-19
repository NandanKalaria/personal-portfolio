import type { Metadata } from "next";
import { Playfair_Display, Space_Grotesk, Caveat } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  weight: ["400", "700", "900"],
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

const caveat = Caveat({
  variable: "--font-caveat",
  subsets: ["latin"],
  weight: ["400", "600"],
});

export const metadata: Metadata = {
  title: "Nandan Kalaria — BSA & Product Manager",
  description:
    "From the kite festivals of Vadodara to the saguaro sunsets of Tucson, now building products in the Bay Area. BSA & PM with a love for bridging tech and people.",
  keywords: ["Nandan Kalaria", "Product Manager", "Business Systems Analyst", "Bay Area", "Vadodara", "Tucson"],
  openGraph: {
    title: "Nandan Kalaria — BSA & PM",
    description: "From Vadodara to the Valley — building products that matter.",
    url: "https://nandankalaria.me",
    siteName: "Nandan Kalaria",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${playfair.variable} ${spaceGrotesk.variable} ${caveat.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col font-sans">{children}</body>
    </html>
  );
}
