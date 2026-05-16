import type { Metadata, Viewport } from "next";
import { Inter, Sora } from "next/font/google";
import { ThemeProvider } from "@/components/theme-provider";
import Navbar from "@/components/layout/navbar";
import Footer from "@/components/layout/footer";
import ScrollProgress from "@/components/ui/scroll-progress";
import "./globals.css";
import { cn } from "@/lib/utils";
import { seoData } from "@/data/seo";
import Script from "next/script";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  weight: ["300", "400", "500", "600", "700", "800"],
  display: 'swap',
});

const sora = Sora({
  subsets: ["latin"],
  variable: "--font-heading",
  weight: ["400", "500", "600", "700", "800"],
  display: 'swap',
  preload: true,
});

import LoadingScreen from "@/components/loading-screen";
import CommandMenu from "@/components/command-menu";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#000000" },
  ],
};

export const metadata: Metadata = {
  metadataBase: new URL(seoData.url),
  title: {
    default: seoData.title,
    template: `%s | ${seoData.author}`
  },
  description: seoData.description,
  keywords: seoData.keywords,
  authors: [{ name: seoData.author }],
  creator: seoData.author,
  openGraph: {
    type: "website",
    locale: "en_US",
    url: seoData.url,
    title: seoData.title,
    description: seoData.description,
    siteName: `${seoData.author} Portfolio`,
    images: [
      {
        url: seoData.ogImage,
        width: 1200,
        height: 630,
        alt: seoData.title,
      }
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: seoData.title,
    description: seoData.description,
    creator: seoData.twitterHandle,
    images: [seoData.ogImage],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  alternates: {
    canonical: seoData.url,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    "name": seoData.author,
    "url": seoData.url,
    "jobTitle": "Full-Stack Software Engineer",
    "sameAs": [
      seoData.socialLinks.linkedin,
      seoData.socialLinks.github,
      seoData.socialLinks.whatsapp
    ],
    "description": seoData.description,
    "knowsAbout": ["MERN Stack", "Next.js", "React.js", "Node.js", "TypeScript", "SaaS Architecture", "UI/UX Design", "System Design"]
  };

  return (
    <html lang="en" suppressHydrationWarning className={cn(inter.variable, sora.variable)}>
      <head>
        <Script
          id="json-ld"
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="relative min-h-screen bg-background font-sans antialiased">
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem
          storageKey="theme"
        >
          <LoadingScreen />
          <CommandMenu />
          <div className="relative flex min-h-screen flex-col">
            <ScrollProgress />
            <Navbar />
            <main className="flex-1">{children}</main>
            <Footer />
          </div>
        </ThemeProvider>
      </body>
    </html>
  );
}
