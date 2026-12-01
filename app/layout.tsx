import type { Metadata } from "next";
import { Anton, Geist_Mono, Inter_Tight } from "next/font/google";
import "./globals.css";

const anton = Anton({
  weight: "400",
  variable: "--font-anton",
  subsets: ["latin"],
});

const interTight = Inter_Tight({
  weight: ["400", "500", "600", "700"],
  variable: "--font-inter-tight",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "ACE Studio — Two-Person Tech Portfolio",
  description:
    "Combined engineering portfolio showcasing delivered products, architecture, and upcoming builds.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${anton.variable} ${interTight.variable} ${geistMono.variable} h-full antialiased dark`}
    >
      <body className="min-h-full flex flex-col bg-[#070911] text-[#f0f4ff]">
        {children}
      </body>
    </html>
  );
}
