import type { Metadata } from "next";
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

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} | ${site.domain}`,
    template: `%s | ${site.name}`,
  },
  description: site.description,
  keywords: ["أسماء الله الحسنى", "99 names of Allah", "Asma Ul Husna", "معاني أسماء الله", "تدبر أسماء الله الحسنى", "أدلة أسماء الله الحسنى من القرآن والسنة"],
  alternates: { canonical: "/" },
  openGraph: {
    title: `${site.name} | تدبّر وفهم المعاني`,
    description: site.description,
    url: site.url,
    siteName: site.name,
    locale: "ar_AR",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: `${site.name} | ${site.nameEn}`,
    description: site.description,
  },
  icons: {
    icon: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'%3E%3Ctext y='50' x='6' font-size='52'%3E%F0%9F%95%8C%3C/text%3E%3C/svg%3E",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ar" dir="rtl" className={`${amiri.variable} ${tajawal.variable} ${kufi.variable}`}>
      <body className="min-h-screen bg-[#071a13] text-white antialiased">
        <div className="relative flex min-h-screen flex-col">
          <Navbar />
          <main className="relative z-10 flex-1">{children}</main>
          <Footer />
        </div>
      </body>
    </html>
  );
}
