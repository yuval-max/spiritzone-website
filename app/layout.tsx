import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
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
  title: {
    default: "SpiritZone Ltd | AI-Powered Digital Marketing Agency Milano",
    template: "%s | SpiritZone Ltd",
  },
  description:
    "SpiritZone is a Milano-based digital marketing agency specializing in AI-powered SEO, PPC advertising, social media marketing, web development, and brand strategy. Google Partner & Meta Partner.",
  keywords: [
    "digital marketing agency",
    "AI marketing",
    "SEO agency",
    "PPC management",
    "social media marketing",
    "web development",
    "Milano marketing agency",
    "Google Ads agency",
    "content marketing",
    "email marketing",
    "brand strategy",
    "marketing automation",
  ],
  authors: [{ name: "SpiritZone Ltd" }],
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "SpiritZone Ltd",
    title: "SpiritZone Ltd | AI-Powered Digital Marketing Agency",
    description:
      "Milano-based digital marketing agency specializing in AI-powered SEO, PPC, social media, and web development. 120+ clients. 5x average ROI.",
  },
  twitter: {
    card: "summary_large_image",
    title: "SpiritZone Ltd | AI-Powered Digital Marketing Agency",
    description:
      "Milano-based digital marketing agency specializing in AI-powered SEO, PPC, social media, and web development.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "SpiritZone Limited",
  url: "https://spiritzoneltd.com",
  logo: "https://spiritzoneltd.com/logo.png",
  description:
    "AI-powered digital marketing agency with offices in Hong Kong and Milano, specializing in SEO, PPC, social media marketing, and web development.",
  address: [
    {
      "@type": "PostalAddress",
      streetAddress: "Units 1909-13, 19/F., Tai Yau Building, 181 Johnston Road",
      addressLocality: "Wanchai",
      addressCountry: "HK",
    },
    {
      "@type": "PostalAddress",
      streetAddress: "Via Brera 15",
      addressLocality: "Milano",
      postalCode: "20121",
      addressCountry: "IT",
    },
  ],
  contactPoint: {
    "@type": "ContactPoint",
    email: "info@spiritzone.com",
    telephone: "+393371686465",
    contactType: "customer service",
  },
  sameAs: [
    "https://linkedin.com/company/spiritzone",
    "https://instagram.com/spiritzone",
    "https://x.com/spiritzone",
    "https://facebook.com/spiritzone",
  ],
  knowsAbout: [
    "Search Engine Optimization",
    "AI Marketing",
    "PPC Advertising",
    "Social Media Marketing",
    "Web Development",
    "Content Marketing",
    "Email Marketing",
    "Brand Strategy",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="min-h-full flex flex-col">
        <Navbar />
        <main className="flex-1 pt-[73px]">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
