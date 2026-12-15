import type { Metadata, Viewport } from "next";
import { Amiri, Tajawal, Reem_Kufi } from "next/font/google";
import "./globals.css";
import { site } from "@/lib/site";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";

const amiri = Amiri({
  subsets: ["arabic", "latin"],
  weight: ["400", "700"],
  variable: "--font-amiri",
  display: "swap",
});
const tajawal = Tajawal({
  subsets: ["arabic", "latin"],
  weight: ["300", "400", "500", "700", "800"],
  variable: "--font-tajawal",
  display: "swap",
});
const kufi = Reem_Kufi({
  subsets: ["arabic", "latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-kufi",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#0b261c",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} | معاني وتدبر 99 اسمًا`,
    template: `%s | ${site.name}`,
  },
  description: site.description,
  applicationName: site.name,
  keywords: site.keywords,
  alternates: { canonical: "/" },
  manifest: "/manifest.webmanifest",
  openGraph: {
    title: `${site.name} | معاني وتدبر 99 اسمًا`,
    description: site.description,
    url: site.url,
    siteName: site.name,
    locale: "ar_AR",
    type: "website",
    images: [{ url: "/og-image.svg", width: 1200, height: 630, alt: "أسماء الله الحسنى - معاني وتدبر" }],
  },
  twitter: {
    card: "summary_large_image",
    title: `${site.name} | معاني وتدبر 99 اسمًا`,
    description: site.description,
    images: ["/og-image.svg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  category: "religion",
  icons: {
    icon: [
      { url: "/favicon.svg", type: "image/svg+xml" },
    ],
    apple: [{ url: "/apple-touch-icon.svg", type: "image/svg+xml" }],
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const websiteLd = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: site.name,
    alternateName: site.nameEn,
    url: site.url,
    inLanguage: "ar",
    description: site.description,
    publisher: {
      "@type": "Organization",
      name: site.name,
      url: site.url,
      logo: `${site.url}/favicon.svg`,
      sameAs: [site.repoUrl, "https://2.com.ly/", "https://5.com.ly/", "https://10.com.ly/"],
    },
    potentialAction: {
      "@type": "SearchAction",
      target: `${site.url}/names/?q={search_term_string}`,
      "query-input": "required name=search_term_string",
    },
  };

  const orgLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "مشاريع com.ly الإسلامية",
    url: site.url,
    sameAs: [site.repoUrl, "https://2.com.ly/", "https://5.com.ly/", "https://10.com.ly/"],
  };

  return (
    <html lang="ar" dir="rtl" className={`${amiri.variable} ${tajawal.variable} ${kufi.variable}`}>
      <body className="min-h-screen bg-[#071a13] text-white antialiased">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteLd) }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(orgLd) }} />
        <div className="relative flex min-h-screen flex-col">
          <Navbar />
          <main className="relative z-10 flex-1">{children}</main>
          <Footer />
        </div>
      </body>
    </html>
  );
}
