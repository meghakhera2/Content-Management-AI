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

export const metadata: Metadata = {
  title: "Contently | AI-Powered Content Platform for Creators",
  description: "For creators, business, and more! Create once, publish everywhere. AI handles captions, hooks, and formatting. You focus on creating.",
  keywords: ["content management", "social media", "AI", "creators", "scheduling", "cross-posting"],
  authors: [{ name: "Contently" }],
  openGraph: {
    title: "Contently | AI-Powered Content Platform for Creators",
    description: "For creators, business, and more! Create once, publish everywhere.",
    type: "website",
    locale: "en_US",
    siteName: "Contently",
  },
  twitter: {
    card: "summary_large_image",
    title: "Contently | AI-Powered Content Platform for Creators",
    description: "For creators, business, and more! Create once, publish everywhere.",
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
      </body>
    </html>
  );
}
