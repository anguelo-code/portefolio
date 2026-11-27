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

export const metadata: Metadata = {
  title: `${profile.firstName} ${profile.lastName} | Étudiant Cybersécurité`,
  description:
    "Portfolio d’Anguelo Carathanasis, étudiant en Bachelor Cybersécurité à Paris Ynov Campus et passionné d’aéronautique.",
  openGraph: {
    title: `${profile.firstName} ${profile.lastName} | Étudiant Cybersécurité`,
    description:
      "Portfolio d’Anguelo Carathanasis, étudiant en Bachelor Cybersécurité à Paris Ynov Campus et passionné d’aéronautique.",
    locale: "fr_FR",
    type: "website",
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
