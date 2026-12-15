import type { Metadata } from "next";
import { NamesExplorer } from "@/components/names-explorer";
import { DotPattern } from "@/components/magicui/dot-pattern";
import { BlurFade } from "@/components/magicui/blur-fade";
import { namesOfAllah, getNameSlug } from "@/lib/names";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "فهرس أسماء الله الحسنى الـ 99 ومعانيها",
  description: "فهرس أسماء الله الحسنى كاملة (99 اسمًا) مع المعنى والتدبر والدليل. ابحث عن أي اسم من أسماء الله الحسنى وافتح صفحته المستقلة.",
  alternates: { canonical: "/names/" },
  keywords: ["أسماء الله الحسنى", "معاني أسماء الله الحسنى", "أسماء الله الحسنى 99", "فهرس أسماء الله الحسنى", "شرح أسماء الله الحسنى"],
};

export default function NamesPage() {
  const itemListLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "أسماء الله الحسنى",
    itemListOrder: "https://schema.org/ItemListOrderAscending",
    numberOfItems: namesOfAllah.length,
    itemListElement: namesOfAllah.map((n) => ({
      "@type": "ListItem",
      position: n.number,
      url: `${site.url}/names/${getNameSlug(n)}/`,
      name: `${n.arabic} (${n.transliteration})`,
    })),
  };

  return (
    <div className="relative pt-28 pb-16 sm:pb-24 overflow-hidden">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListLd) }} />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_70%_40%_at_50%_0%,rgba(56,163,111,0.20),transparent_70%)]" />
      <DotPattern className="opacity-30 [mask-image:radial-gradient(ellipse_70%_70%_at_center,black,transparent)]" />
      <div className="container-max section-padding relative">
        <BlurFade delay={0.05}>
          <div className="text-center max-w-3xl mx-auto mb-10">
            <span className="inline-flex rounded-full border border-gold-400/25 bg-gold-400/10 px-4 py-2 text-sm text-gold-200 mb-5">
              الفهرس الكامل
            </span>
            <h1 className="font-kufi text-4xl sm:text-5xl md:text-6xl font-bold mb-5">
              أسماء الله <span className="gold-text">الحسنى</span>
            </h1>
            <p className="text-white/65 leading-9 text-base sm:text-lg">
              تصفح الأسماء الـ 99، وابحث عن اسم معين، وافتح صفحة كل اسم لتتعرف على معناه ودلالته.
            </p>
          </div>
        </BlurFade>

        <BlurFade delay={0.12}>
          <NamesExplorer />
        </BlurFade>
      </div>
    </div>
  );
}
