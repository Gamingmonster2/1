import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { namesOfAllah, getNameByNumber, getNameBySlug, getNameSlug } from "@/lib/names";
import { NameDetail } from "@/components/name-detail";
import { site } from "@/lib/site";

type Props = { params: { number: string } };

export function generateStaticParams() {
  // Generate numeric and slug-based params for better SEO URLs.
  const params: { number: string }[] = [];
  for (const n of namesOfAllah) {
    params.push({ number: String(n.number) });
    params.push({ number: getNameSlug(n) });
  }
  return params;
}

export function generateMetadata({ params }: Props): Metadata {
  const name = getNameBySlug(params.number) || getNameByNumber(Number(params.number));
  if (!name) return { title: "اسم غير موجود" };
  const title = `معنى اسم الله ${name.arabic} (${name.transliteration})`;
  const description = `معنى اسم الله ${name.arabic} (${name.english}): ${name.meaningAr}. تدبر وفهم المعنى مع ذكر الدليل والمصدر.`.slice(0, 160);
  const url = `/names/${getNameSlug(name)}/`;
  return {
    title,
    description,
    alternates: { canonical: url },
    keywords: [name.arabic, `معنى ${name.arabic}`, `اسم الله ${name.arabic}`, "أسماء الله الحسنى", "معاني أسماء الله الحسنى", name.transliteration, name.english],
    openGraph: {
      title: `${title} | ${site.name}`,
      description,
      url,
      type: "article",
      locale: "ar_AR",
      images: [{ url: "/og-image.svg", width: 1200, height: 630, alt: `معنى اسم الله ${name.arabic}` }],
    },
    twitter: {
      card: "summary_large_image",
      title: `${title} | ${site.name}`,
      description,
      images: ["/og-image.svg"],
    },
  };
}

export default function NamePage({ params }: Props) {
  const name = getNameBySlug(params.number) || getNameByNumber(Number(params.number));
  if (!name) notFound();

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: `${name.arabic} - ${name.transliteration}`,
    description: name.meaningAr,
    inLanguage: "ar",
    mainEntityOfPage: `${site.url}/names/${getNameSlug(name)}/`,
    author: { "@type": "Organization", name: site.name },
    publisher: { "@type": "Organization", name: site.name },
  };

  return (
    <div className="relative pt-28 pb-16 sm:pb-24 overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_70%_40%_at_50%_0%,rgba(56,163,111,0.18),transparent_70%)]" />
      <div className="container-max section-padding relative">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <NameDetail name={name} />
      </div>
    </div>
  );
}
