import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

import { Header } from "@/components/Header";

export const metadata: Metadata = {
  title: "AI Productivity Hub | Elevate",
  description: "Human-Crafted Learning & Productivity Suite.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased dark`}
    >
    <body className="min-h-full flex flex-col bg-[#09090b] text-zinc-100">
      <Header />
      <main className="flex-1 overflow-y-auto">
        {children}
      </main>
    </body>
    </html>
  );
}
