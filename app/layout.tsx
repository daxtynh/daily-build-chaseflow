import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Analytics } from "@vercel/analytics/react";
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
  title: "ChaseFlow - Get Paid Faster with AI Payment Reminders",
  description: "Stop chasing payments manually. ChaseFlow sends professional, escalating payment reminders automatically. Connect your Stripe, set your schedule, get paid.",
  keywords: ["invoice reminders", "payment reminders", "freelancer tools", "get paid faster", "stripe invoicing"],
  openGraph: {
    title: "ChaseFlow - Get Paid Faster with AI Payment Reminders",
    description: "Stop chasing payments manually. Automatic, professional payment reminders that escalate until you get paid.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
        <Analytics />
      </body>
    </html>
  );
}
