import type { Metadata } from "next";
import { Fraunces, Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import { site } from "@/content/site";
import "./globals.css";

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  display: "swap",
});

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta",
  subsets: ["latin"],
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: `${site.brand} Sekip — Laundry Palembang`,
    template: `%s · ${site.brand}`,
  },
  description: site.description,
  keywords: [
    "laundry Sekip Palembang",
    "laundry Palembang",
    "MASS Laundry",
    "cuci kiloan Palembang",
    "laundry express Sekip Jaya",
    "laundry Kemuning",
  ],
  openGraph: {
    title: `${site.brand} — Laundry andalan kawasan Sekip`,
    description: site.description,
    locale: "id_ID",
    type: "website",
    siteName: site.brand,
  },
  twitter: {
    card: "summary_large_image",
    title: `${site.brand} Sekip Palembang`,
    description: site.tagline,
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="id"
      className={`${fraunces.variable} ${plusJakarta.variable} ${jetbrains.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col font-sans">{children}</body>
    </html>
  );
}
