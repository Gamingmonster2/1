import type { Metadata } from "next";
import { FavoritesClient } from "@/components/favorites-client";
import { BlurFade } from "@/components/magicui/blur-fade";

export const metadata: Metadata = {
  title: "الأسماء المفضلة",
  description: "احفظ أسماء الله الحسنى للرجوع إليها لاحقًا ومتابعة التدبر وفهم المعاني.",
  alternates: { canonical: "/favorites/" },
};

export default function FavoritesPage() {
  return (
    <div className="relative pt-28 pb-16 sm:pb-24 overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_70%_40%_at_50%_0%,rgba(212,175,55,0.10),transparent_70%)]" />
      <div className="container-max section-padding relative">
        <BlurFade delay={0.05}>
          <div className="text-center max-w-3xl mx-auto mb-10">
            <span className="inline-flex rounded-full border border-gold-400/25 bg-gold-400/10 px-4 py-2 text-sm text-gold-200 mb-5">
              قائمتك الخاصة
            </span>
            <h1 className="font-kufi text-4xl sm:text-5xl font-bold mb-5">
              الأسماء <span className="gold-text">المفضلة</span>
            </h1>
            <p className="text-white/65 leading-9">
              احفظ الأسماء التي تود التدبر فيها والرجوع إليها لاحقاً.
            </p>
          </div>
        </BlurFade>
        <FavoritesClient />
      </div>
    </div>
  );
}
