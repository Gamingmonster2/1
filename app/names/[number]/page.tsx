import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { namesOfAllah, getNameByNumber } from "@/lib/names";
import { NameDetail } from "@/components/name-detail";
import { site } from "@/lib/site";

type Props = { params: { number: string } };

export function generateStaticParams() {
  return namesOfAllah.map((n) => ({ number: String(n.number) }));
}

export function generateMetadata({ params }: Props): Metadata {
  const num = Number(params.number);
  const name = getNameByNumber(num);
  if (!name) return { title: "اسم غير موجود" };
  const title = `${name.arabic} (${name.transliteration})`;
  const description = `${name.arabic} — ${name.meaningAr}`.slice(0, 160);
  const url = `/names/${name.number}/`;
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      title: `${name.arabic} | ${site.name}`,
      description,
      url,
      type: "article",
      locale: "ar_AR",
    },
    twitter: {
      card: "summary_large_image",
      title: `${name.arabic} | ${site.name}`,
      description,
    },
  };
}

export default function NamePage({ params }: Props) {
  const num = Number(params.number);
  const name = getNameByNumber(num);
  if (!name || Number.isNaN(num)) notFound();

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: `${name.arabic} - ${name.transliteration}`,
    description: name.meaningAr,
    inLanguage: "ar",
    mainEntityOfPage: `${site.url}/names/${name.number}/`,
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
