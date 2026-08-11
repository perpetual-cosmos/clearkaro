import type { Metadata } from "next";
import { Syne, DM_Sans, DM_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import WhatsAppButton from "@/components/shared/WhatsAppButton";

const syne = Syne({
  variable: "--font-syne",
  subsets: ["latin"],
  weight: ["400", "600", "700", "800"],
});

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  weight: ["300", "400", "500"],
});

const dmMono = DM_Mono({
  variable: "--font-dm-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
});

export const metadata: Metadata = {
  title: {
    default: "ClearKaro | India's Most Personal Online Classroom",
    template: "%s | ClearKaro",
  },
  description: "1-on-1 tuition for Class 5–10, Coding, and Interview Prep. Personalized learning with India's top tutors.",
  metadataBase: new URL("https://clearkaro.in"),
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://clearkaro.in",
    siteName: "ClearKaro",
  },
};

import BackgroundPattern from "@/components/ui/BackgroundPattern";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en-IN"
      className={`${syne.variable} ${dmSans.variable} ${dmMono.variable} dark antialiased`}
    >
      <body className="min-h-screen bg-ink text-primary selection:bg-gold/30 selection:text-gold-light flex flex-col relative overflow-x-hidden">
        <BackgroundPattern />
        <Navbar />
        <div className="flex-grow pt-[104px] relative z-10">
          {children}
        </div>
        <Footer />
        <WhatsAppButton />
      </body>
    </html>
  );
}
