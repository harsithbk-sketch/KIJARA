import type { Metadata } from "next";
import "./globals.css";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { SITE_CONTENT } from "@/lib/content";

export const metadata: Metadata = {
  title: {
    default: `${SITE_CONTENT.officialTitle} | ${SITE_CONTENT.tagline}`,
    template: "%s | KIJARA",
  },
  description: SITE_CONTENT.heroSupportText,
  keywords: [
    "KIJARA",
    "KIJARA Technology",
    "KIJARA Tech Services",
    "KIJARA Experiences",
    "AI Fundamentals Workshop",
    "Learn Build Travel Grow",
  ],
  openGraph: {
    title: SITE_CONTENT.officialTitle,
    description: SITE_CONTENT.heroSupportText,
    type: "website",
    images: ["/images/kijara-logo.jpg"],
  },
  icons: {
    icon: [
      { url: "/favicon.png", sizes: "64x64", type: "image/png" },
      { url: "/icon.png", sizes: "256x256", type: "image/png" },
    ],
    apple: [{ url: "/apple-icon.png", sizes: "180x180", type: "image/png" }],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=Montserrat:wght@400;500;600;700;800&display=swap"
        />
      </head>
      <body className="min-h-screen bg-[#050505] text-white antialiased selection:bg-[#F4BD48]/30 selection:text-[#FFD978]">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-[#FFD978] focus:px-5 focus:py-2 focus:text-xs focus:font-bold focus:text-[#050505]"
        >
          Skip to main content
        </a>
        <Navbar />
        <main id="main-content" className="min-h-screen">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
