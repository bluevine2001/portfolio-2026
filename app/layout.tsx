import type { Metadata } from "next";
import { Anton, Space_Grotesk, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const anton = Anton({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-anton",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Bechichi Oussama — Dev Full-Stack",
  description:
    "Dev full-stack basé à Lyon. Je construis des trucs qui tournent en prod — pas juste sur mon localhost. SaaS, infra, APIs.",
  keywords: ["développeur", "full-stack", "Lyon", "Next.js", "React", "TypeScript"],
  authors: [{ name: "Bechichi Oussama" }],
  openGraph: {
    title: "Bechichi Oussama — Dev Full-Stack",
    description: "Dev full-stack basé à Lyon. SaaS, infra, APIs.",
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
      lang="fr"
      className={`${anton.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable}`}
      style={
        {
          "--font-display": "var(--font-anton), 'Bebas Neue', Impact, sans-serif",
          "--font-sans": "var(--font-space-grotesk), system-ui, sans-serif",
          "--font-mono": "var(--font-jetbrains-mono), monospace",
        } as React.CSSProperties
      }
    >
      <body>{children}</body>
    </html>
  );
}
