
import type { Metadata } from "next";
import "./globals.css";

import Header from "@/components/layout/header";
import Footer from "@/components/layout/footer";
import HeroSection from "@/components/home/hero-section";

export const metadata: Metadata = {
  title: "EduPlatform - Learn and Grow",
  description: "Online learning platform for professional courses.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-white">
        <Header />

        <main className="min-h-[60vh]">
          <HeroSection />
          {children}
        </main>

        <Footer />
      </body>
    </html>
  );
}
