import type { Metadata } from "next";
import { BlurFade } from "@/components/magicui/blur-fade";
import { BorderBeam } from "@/components/magicui/border-beam";
import { BookOpen, Heart, Sparkles, Globe, ShieldCheck } from "lucide-react";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "عن المشروع",
  description: "تعرف على رسالة مشروع أسماء الله الحسنى وأهدافه.",
};

export default function AboutPage() {
  return (
    <div className="relative pt-28 pb-16 sm:pb-24 overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_70%_40%_at_50%_0%,rgba(56,163,111,0.18),transparent_70%)]" />
      <div className="container-max section-padding relative">
        <BlurFade delay={0.05}>
          <div className="text-center max-w-3xl mx-auto mb-12">
            <span className="inline-flex rounded-full border border-gold-400/25 bg-gold-400/10 px-4 py-2 text-sm text-gold-200 mb-5">
              عن المشروع
            </span>
            <h1 className="font-kufi text-4xl sm:text-5xl font-bold mb-5">
              مشروع <span className="gold-text">أسماء الله الحسنى</span>
            </h1>
            <p className="text-white/65 leading-9 text-lg">
              عمل معرفي بسيط الهدف منه تقريب معاني أسماء الله الحسنى للناس بواجهة جميلة، هادئة، وسهلة الاستخدام.
            </p>
          </div>
        </BlurFade>

        <div className="grid md:grid-cols-2 gap-6 mb-8">
          <BlurFade delay={0.1}>
            <div className="glass-soft rounded-2xl p-7 h-full">
              <div className="h-12 w-12 rounded-xl bg-gold-400/10 border border-gold-400/20 flex items-center justify-center text-gold-300 mb-4">
                <Sparkles className="h-5 w-5" />
              </div>
              <h2 className="font-kufi text-2xl mb-3">الرسالة</h2>
              <p className="text-white/68 leading-9">
                أن يكون هذا الموقع رفيقاً يومياً للتدبر، يساعدك على معرفة اسم من أسماء الله الحسنى، فهم معناه، والتقرب إلى الله به في الدعاء والحياة.
              </p>
            </div>
          </BlurFade>
          <BlurFade delay={0.15}>
            <div className="glass-soft rounded-2xl p-7 h-full">
              <div className="h-12 w-12 rounded-xl bg-gold-400/10 border border-gold-400/20 flex items-center justify-center text-gold-300 mb-4">
                <BookOpen className="h-5 w-5" />
              </div>
              <h2 className="font-kufi text-2xl mb-3">المحتوى</h2>
              <p className="text-white/68 leading-9">
                يضم الموقع 99 اسماً، ولكل اسم صفحة مستقلة تحتوي على الاسم بالعربية، النطق بالإنجليزية، المعنى، تدبر عملي (فهم معنى الاسم والعمل به)، ومقطع قرآني أو إشارة معتبرة حيث أمكن.
              </p>
            </div>
          </BlurFade>
        </div>

        <BlurFade delay={0.2}>
          <div className="relative glass rounded-3xl p-8 sm:p-10 overflow-hidden">
            <BorderBeam size={220} duration={16} />
            <div className="relative grid sm:grid-cols-3 gap-8 text-center">
              <div>
                <div className="mx-auto mb-3 h-12 w-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-gold-300">
                  <Globe className="h-5 w-5" />
                </div>
                <h3 className="font-semibold mb-2">متاح للجميع</h3>
                <p className="text-sm text-white/60 leading-7">موقع سريع وخفيف يعمل على كل الأجهزة.</p>
              </div>
              <div>
                <div className="mx-auto mb-3 h-12 w-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-gold-300">
                  <Heart className="h-5 w-5" />
                </div>
                <h3 className="font-semibold mb-2">تجربة هادئة</h3>
                <p className="text-sm text-white/60 leading-7">تصميم يركز على المحتوى ويبعد المشتتات ليساعد على التدبر.</p>
              </div>
              <div>
                <div className="mx-auto mb-3 h-12 w-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-gold-300">
                  <ShieldCheck className="h-5 w-5" />
                </div>
                <h3 className="font-semibold mb-2">احترام الخصوصية</h3>
                <p className="text-sm text-white/60 leading-7">المفضلة تُحفظ محلياً على جهازك فقط.</p>
              </div>
            </div>
          </div>
        </BlurFade>

        <BlurFade delay={0.25}>
          <p className="text-center text-white/40 text-sm mt-10">
            {site.domain} — صدقة جارية معرفية.
          </p>
        </BlurFade>
      </div>
    </div>
  );
}
