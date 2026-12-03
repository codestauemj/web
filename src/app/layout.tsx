import type { Metadata } from "next";
import { Manrope, Space_Grotesk } from "next/font/google";
import "./globals.css";

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Codesta Coding Club | UEM Jaipur",
  description:
    "Codesta Coding Club at UEM Jaipur is a student-driven technology community focused on coding, development, AI, innovation, competitions and technical learning.",
  keywords: [
    "Codesta",
    "Codesta Coding Club",
    "UEM Jaipur Coding Club",
    "UEM Jaipur",
    "Coding Club Jaipur",
    "UEM Coding Club",
    "Programming Club Jaipur",
    "Technology Club UEM Jaipur",
  ],
  metadataBase: new URL("https://example.com"),
  openGraph: {
    title: "Codesta Coding Club | UEM Jaipur",
    description:
      "A student-driven coding and technology community building innovation, collaboration and technical excellence at UEM Jaipur.",
    url: "https://example.com",
    siteName: "Codesta Coding Club",
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: "/favicon.svg",
        width: 512,
        height: 512,
        alt: "Codesta Coding Club",
      },
    ],
  },
  icons: {
    icon: "/favicon.svg",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${manrope.variable} ${spaceGrotesk.variable} h-full scroll-smooth`}>
      <body className="min-h-full bg-slate-50 text-slate-900">{children}</body>
    </html>
  );
}
