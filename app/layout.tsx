import type { Metadata } from "next";
import { Syne, DM_Sans, DM_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import WhatsAppButton from "@/components/shared/WhatsAppButton";
import SchemaMarkup from "@/components/shared/SchemaMarkup";
import { generateWebSiteSchema, generateFounderPersonSchema } from "@/lib/schema/jsonld";
import BackgroundPattern from "@/components/ui/BackgroundPattern";
import { SITE_URL } from "@/lib/constants/site";

const syne = Syne({
  variable: "--font-syne",
  subsets: ["latin"],
  weight: ["400", "600", "700", "800"],
  display: "swap",
});

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  display: "swap",
});

const dmMono = DM_Mono({
  variable: "--font-dm-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "ClearKaro | 1-on-1 Online Coding & Tuition for Students in India",
    template: "%s | ClearKaro",
  },
  description: "Personalized 1-on-1 online coding and academic tuition for school and college students across India. Learn Python, Java, C++, MERN Stack, Maths, Science & Physics with expert tutors. Free demo class available.",
  metadataBase: new URL(SITE_URL),
  alternates: {
    canonical: "/",
  },
  keywords: [
    "online tuition India",
    "1-on-1 coding classes",
    "personalized tutoring",
    "maths tutor India",
    "physics tutor India",
    "coding tutor India",
    "Python classes for students",
    "Java tutor",
    "online learning India",
    "ClearKaro",
    "Tarun Singh tutor"
  ],
  authors: [{ name: "Tarun Singh", url: `${SITE_URL}/about` }],
  creator: "Tarun Singh",
  publisher: "ClearKaro",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: SITE_URL,
    siteName: "ClearKaro",
    title: "ClearKaro | 1-on-1 Online Coding & Tuition for Students in India",
    description: "Personalized 1-on-1 online coding and academic tuition for school and college students. Python, Java, C++, MERN, Maths, Science & Physics. Free demo class.",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "ClearKaro - India's Most Personal Online Classroom",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "ClearKaro | 1-on-1 Online Coding & Tuition for Students",
    description: "Personalized 1-on-1 online coding and tuition for school and college students across India. Free demo class available.",
    images: ["/og-image.jpg"],
  },
  icons: {
    icon: [
      { url: "/icon.png", type: "image/png", sizes: "512x512" },
      { url: "/favicon.ico", sizes: "32x32" },
      { url: "/icon.svg", type: "image/svg+xml" },
    ],
    shortcut: "/icon.png",
    apple: "/apple-icon.png",
  },
  verification: {
    google: "Gc85FN33EizEpPrHlE6XZWLON19ZNJe7fw8pe_0rEgg",
  },
};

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
        <SchemaMarkup schema={generateWebSiteSchema()} />
        <SchemaMarkup schema={generateFounderPersonSchema()} />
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

