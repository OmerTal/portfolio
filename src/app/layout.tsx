import type { Metadata } from "next";
import { Crimson_Pro, Source_Sans_3 } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";

const crimsonPro = Crimson_Pro({
  variable: "--font-crimson",
  subsets: ["latin"],
  display: "swap",
});

const sourceSans = Source_Sans_3({
  variable: "--font-source",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Omer Tal | Software Engineer",
  description: "Software Engineer based in Tel Aviv. Passionate about technology, art, and creating efficient solutions. Senior Backend Engineer at Apono with 8+ years of experience.",
  keywords: ["Software Engineer", "Full Stack Developer", "Backend Developer", "Tel Aviv", "React", "TypeScript", "Kotlin", "Go", "AWS"],
  authors: [{ name: "Omer Tal" }],
  openGraph: {
    title: "Omer Tal | Software Engineer",
    description: "Software Engineer based in Tel Aviv. Passionate about technology, art, and creating efficient solutions.",
    url: "https://omertal.com",
    siteName: "Omer Tal",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Omer Tal | Software Engineer",
    description: "Software Engineer based in Tel Aviv. Passionate about technology, art, and creating efficient solutions.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={`${crimsonPro.variable} ${sourceSans.variable} antialiased`}
      >
        {children}
        <Analytics />
      </body>
    </html>
  );
}
