import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { company } from "@/content/site";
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
  title: `${company.legalName} — Technology Holding Company`,
  description: `${company.legalName} is a Nigerian technology holding company and the parent company of Samuel Financial Intelligence (SAMUELFIN) and Batt Garbs.`,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    // Switch to data-palette="cobalt" for the Graphite & Cobalt palette.
    <html
      lang="en"
      data-palette="amber"
      className={`${geistSans.variable} ${geistMono.variable} antialiased`}
    >
      <body className="min-h-screen font-sans">{children}</body>
    </html>
  );
}
