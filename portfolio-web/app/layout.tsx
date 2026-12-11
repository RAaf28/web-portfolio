import type { Metadata } from "next";
import { Geist, JetBrains_Mono, Press_Start_2P } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-terminal",
  subsets: ["latin"],
});

const pixelFont = Press_Start_2P({
  variable: "--font-pixel",
  subsets: ["latin"],
  weight: "400",
});

export const metadata: Metadata = {
  title: "Rafly OS | Rafly Enggar Tiarso — Portfolio",
  description:
    "Explore the projects, experience, and technical capabilities of Rafly Enggar Tiarso through the Rafly OS personal portfolio desktop.",
  openGraph: {
    title: "Rafly OS | Rafly Enggar Tiarso",
    description:
      "Interactive portfolio desktop showcasing full-stack web, mobile applications, and IT support experience.",
    type: "website",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${jetbrainsMono.variable} ${pixelFont.variable} h-full antialiased`}
    >
      <body className="min-h-full">{children}</body>
    </html>
  );
}
