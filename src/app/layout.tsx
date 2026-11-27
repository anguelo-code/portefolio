import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { profile } from "@/data/profile";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const fullName = `${profile.firstName} ${profile.lastName}`;
const description =
  "Portfolio d’Anguelo Carathanasis, étudiant en cybersécurité à Paris Ynov Campus. Découvrez ses projets en cybersécurité, systèmes et réseaux.";
const portrait = "/images/anguelo-carathanasis-original.jpg";

export const metadata: Metadata = {
  metadataBase: new URL(profile.websiteUrl),
  title: `${fullName} | Portfolio cybersécurité`,
  description,
  applicationName: `${fullName} — Portfolio`,
  authors: [{ name: fullName, url: profile.websiteUrl }],
  creator: fullName,
  keywords: [
    fullName,
    `portfolio ${fullName}`,
    "étudiant cybersécurité",
    "portfolio cybersécurité",
    "alternance cybersécurité",
    "Paris Ynov Campus",
  ],
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  openGraph: {
    title: `${fullName} | Portfolio cybersécurité`,
    description,
    url: "/",
    siteName: `${fullName} — Portfolio`,
    images: [{ url: portrait, alt: `Portrait de ${fullName}` }],
    locale: "fr_FR",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: `${fullName} | Portfolio cybersécurité`,
    description,
    images: [portrait],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="fr"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
