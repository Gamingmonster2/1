import Link from "next/link";
import { ArrowLeft, BookOpen, Heart, Search, Compass } from "lucide-react";
import { namesOfAllah, getNameSlug } from "@/lib/names";
import { BlurFade } from "@/components/magicui/blur-fade";
import { ShimmerButton } from "@/components/magicui/shimmer-button";
import { DotPattern } from "@/components/magicui/dot-pattern";
import { Particles } from "@/components/magicui/particles";
import { NumberTicker } from "@/components/magicui/number-ticker";
import { BorderBeam } from "@/components/magicui/border-beam";
import { NameCard } from "@/components/name-card";
import { DailyNameCard, DailyNameLink } from "@/components/daily-name";
import { PwaControls } from "@/components/pwa-controls";

export const metadata = {
  title: "أسماء الله الحسنى | معاني وتدبر 99 اسمًا مع الدليل",
  description: "موقع أسماء الله الحسنى يعرض 99 اسمًا في صفحات مستقلة مع المعنى، التدبر وفهم المعنى، ودليل من القرآن أو السنة مع ذكر المصدر وروابط تحقق.",
  alternates: { canonical: "/" },
};

export default function HomePage() {
  const featured = [1, 2, 4, 17, 26, 33, 47, 93].map((n) => namesOfAllah[n - 1]).filter(Boolean);

  return (
    <div className="relative overflow-hidden">
      {/* Hero */}
      <section className="relative min-h-[92vh] flex items-center pt-28 pb-16">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_50%_-10%,rgba(56,163,111,0.35),transparent_70%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_50%_40%_at_80%_60%,rgba(212,175,55,0.12),transparent_70%)]" />
        <DotPattern className="opacity-40 [mask-image:radial-gradient(ellipse_70%_70%_at_center,black,transparent)]" />
        <Particles className="absolute inset-0" quantity={55} color="#d4af37" staticity={30} />
        <div className="absolute inset-0 pattern-islamic opacity-20 [mask-image:radial-gradient(ellipse_70%_70%_at_center,black,transparent)]" />

        <div className="container-max section-padding relative">
          <div className="grid lg:grid-cols-2 gap-10 items-center">
            <div className="text-center lg:text-right">
              <BlurFade delay={0.08}>
                <div className="relative w-full overflow-hidden rounded-3xl border border-white/10 bg-white/[0.05] backdrop-blur-xl px-5 py-8 sm:px-10 sm:py-10 shadow-[0_10px_40px_rgba(0,0,0,0.25)] mb-8">
                  <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_50%_0%,rgba(212,175,55,0.16),transparent_65%)]" />
                  <div className="absolute -top-10 -left-10 h-32 w-32 rounded-full bg-gold-400/10 blur-2xl" />
                  <div className="absolute -bottom-10 -right-10 h-32 w-32 rounded-full bg-brand-400/10 blur-2xl" />
                  <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 text-center pointer-events-none select-none px-4">
                    <span className="font-amiri text-5xl sm:text-6xl md:text-7xl lg:text-8xl text-white/[0.035] leading-none">أسماء الله الحسنى</span>
                  </div>
                  <div className="relative text-center">
                    <p
                      className="font-amiri text-[1.75rem] sm:text-3xl md:text-4xl lg:text-[2.6rem] text-white/92 leading-[1.85] sm:leading-[1.8] mb-5 px-1 text-center"
                      style={{ textWrap: "balance" } as React.CSSProperties}
                    >
                      <span className="text-gold-300/85">﴿ </span>
                      <span>وَلِلَّهِ الْأَسْمَاءُ الْحُسْنَىٰ فَادْعُوهُ </span>
                      <span className="whitespace-nowrap">بِهَا <span className="text-gold-300/85">﴾</span></span>
                    </p>
                    <div className="inline-flex items-center gap-2 rounded-full border border-gold-400/20 bg-gold-400/10 px-4 py-1.5 text-xs sm:text-sm text-gold-200/85">
                      <span>سورة الأعراف</span>
                      <span className="text-gold-400/60">•</span>
                      <span>الآية 180</span>
                    </div>
                  </div>
                </div>
              </BlurFade>

              <BlurFade delay={0.16}>
                <h1 className="font-amiri font-bold leading-[1.08] mb-6">
                  <span className="block text-5xl sm:text-6xl md:text-7xl xl:text-8xl gold-text">أسماء الله</span>
                  <span className="block text-5xl sm:text-6xl md:text-7xl xl:text-8xl text-white mt-3">الحسنى</span>
                </h1>
              </BlurFade>

              <BlurFade delay={0.24}>
                <p className="text-white/68 text-base sm:text-lg leading-9 max-w-2xl mx-auto lg:mx-0 mb-8">
                  تعرّف على أسماء الله الحسنى الـ 99 في تجربة عصرية هادئة تساعدك على التدبر وفهم المعاني.
                  صفحة لكل اسم، مع المعنى، والتدبر، والدليل من القرآن والسنة.
                </p>
              </BlurFade>

              <BlurFade delay={0.30}>
                <div className="flex flex-col sm:flex-row items-center gap-4 justify-center lg:justify-start">
                  <Link href="/names">
                    <ShimmerButton className="px-7 py-3.5 text-base">
                      <BookOpen className="h-4 w-4" />
                      تصفّح الأسماء
                      <ArrowLeft className="h-4 w-4" />
                    </ShimmerButton>
                  </Link>
                  <DailyNameLink />
                </div>
                <PwaControls />
              </BlurFade>

              <BlurFade delay={0.38}>
                <div className="mt-10 flex items-center gap-8 justify-center lg:justify-start text-center">
                  <div>
                    <div className="text-3xl font-bold text-gold-300 font-tajawal">
                      <NumberTicker value={99} />
                    </div>
                    <div className="text-xs text-white/50 mt-1">اسماً حسنى</div>
                  </div>
                  <div className="h-10 w-px bg-white/10" />
                  <div>
                    <div className="text-3xl font-bold text-gold-300 font-tajawal">
                      <NumberTicker value={99} />
                    </div>
                    <div className="text-xs text-white/50 mt-1">صفحة مستقلة</div>
                  </div>
                  <div className="h-10 w-px bg-white/10" />
                  <div>
                    <div className="text-3xl font-bold text-gold-300 font-tajawal">∞</div>
                    <div className="text-xs text-white/50 mt-1">أجر الذكر</div>
                  </div>
                </div>
              </BlurFade>
            </div>

            <BlurFade delay={0.2} className="relative">
              <DailyNameCard />
            </BlurFade>
          </div>
        </div>

        <div className="absolute bottom-0 inset-x-0 h-32 bg-gradient-to-t from-[#071a13] to-transparent" />
      </section>

      {/* Features */}
      <section className="relative py-16 sm:py-20">
        <div className="container-max section-padding">
          <BlurFade delay={0.05}>
            <div className="text-center mb-12">
              <span className="text-gold-300/90 text-sm font-medium">تجربة مصممة بعناية</span>
              <h2 className="font-kufi text-3xl sm:text-4xl font-bold mt-3 mb-4">كل ما تحتاجه في رحلة التدبر</h2>
              <p className="text-white/60 max-w-2xl mx-auto leading-8">
                واجهة هادئة، محتوى واضح، وتنظيم يجعل الوصول إلى أي اسم ومعناه سهلاً وسريعاً.
              </p>
            </div>
          </BlurFade>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { icon: BookOpen, title: "99 صفحة مستقلة", desc: "كل اسم من أسماء الله الحسنى له صفحة خاصة بمحتوى منظم." },
              { icon: Search, title: "بحث سريع", desc: "ابحث بالاسم أو المعنى أو الترجمة للوصول الفوري." },
              { icon: Heart, title: "مفضلة شخصية", desc: "احفظ الأسماء التي تتدبرها للرجوع إليها بسهولة." },
              { icon: Compass, title: "تدبر ودليل", desc: "معنى واضح، تدبر عملي، وذكر من القرآن أو السنة مع المصدر." },
            ].map((f, i) => (
              <BlurFade key={f.title} delay={0.08 + i * 0.05}>
                <div className="glass-soft rounded-2xl p-6 h-full hover:bg-white/[0.07] transition group">
                  <div className="h-12 w-12 rounded-xl bg-gold-400/10 border border-gold-400/20 flex items-center justify-center text-gold-300 mb-4 group-hover:scale-105 transition">
                    <f.icon className="h-5 w-5" />
                  </div>
                  <h3 className="font-semibold text-white mb-2">{f.title}</h3>
                  <p className="text-sm text-white/60 leading-7">{f.desc}</p>
                </div>
              </BlurFade>
            ))}
          </div>
        </div>
      </section>

      {/* Featured names */}
      <section className="relative py-16 sm:py-20 bg-[#06130e]/50">
        <div className="absolute inset-0 pattern-grid opacity-20 [mask-image:radial-gradient(ellipse_70%_60%_at_center,black,transparent)]" />
        <div className="container-max section-padding relative">
          <BlurFade delay={0.05}>
            <div className="flex items-end justify-between gap-4 mb-10 flex-wrap">
              <div>
                <span className="text-gold-300/90 text-sm font-medium">من الأسماء الحسنى</span>
                <h2 className="font-kufi text-3xl sm:text-4xl font-bold mt-3">تعرّف على أسماء مختارة للتدبر</h2>
              </div>
              <Link href="/names" className="inline-flex items-center gap-2 text-gold-300 hover:text-gold-200 transition text-sm">
                عرض كل الأسماء
                <ArrowLeft className="h-4 w-4" />
              </Link>
            </div>
          </BlurFade>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
            {featured.map((name, i) => (
              <BlurFade key={name.number} delay={0.06 + i * 0.04}>
                <NameCard name={name} />
              </BlurFade>
            ))}
          </div>
        </div>
      </section>

      {/* Our Projects */}
      <section className="relative py-16 sm:py-20">
        <div className="container-max section-padding">
          <BlurFade delay={0.05}>
            <div className="flex items-end justify-between gap-4 mb-10 flex-wrap">
              <div>
                <span className="text-gold-300/90 text-sm font-medium">شبكة مشاريع com.ly</span>
                <h2 className="font-kufi text-3xl sm:text-4xl font-bold mt-3">مشاريعنا الإسلامية الأخرى</h2>
                <p className="text-white/60 mt-3 leading-8 max-w-2xl">مشاريع نافعة أخرى على نفس النطاق — تفتح في صفحة جديدة.</p>
              </div>
              <Link href="/projects" className="inline-flex items-center gap-2 text-gold-300 hover:text-gold-200 transition text-sm">
                عرض كل المشاريع
                <ArrowLeft className="h-4 w-4" />
              </Link>
            </div>
          </BlurFade>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
            {[
              { name: "البوابة الملكية للقرآن الكريم", domain: "2.com.ly", url: "https://2.com.ly/", desc: "استماع وتصفح سور القرآن الكريم بصوت قراء متعددين." },
              { name: "تخصيص 5", domain: "5.com.ly", url: "https://5.com.ly/", desc: "أدعية صحيحة من الكتاب والسنة بتجربة سهلة للحفظ والمشاركة." },
              { name: "The Holy Quran", domain: "10.com.ly", url: "https://10.com.ly/", desc: "مصحف إلكتروني مع ترجمة إنجليزية (Sher Ali)." },
            ].map((p, i) => (
              <BlurFade key={p.domain} delay={0.06 + i * 0.05}>
                <a href={p.url} target="_blank" rel="noopener noreferrer" className="glass-soft rounded-2xl overflow-hidden block hover:bg-white/[0.07] transition group">
                  <div className="relative aspect-[16/9] bg-[#0b261c]">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={`https://s.wordpress.com/mshots/v1/${encodeURIComponent(p.url)}?w=900`} alt={p.name} loading="lazy" className="absolute inset-0 w-full h-full object-cover object-top opacity-90 group-hover:opacity-100 transition" />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#071a13] via-transparent to-transparent opacity-80" />
                    <div className="absolute top-3 left-3 rounded-full border border-white/15 bg-black/30 backdrop-blur px-3 py-1 text-[11px] text-white/85">{p.domain}</div>
                  </div>
                  <div className="p-5">
                    <h3 className="font-kufi text-xl text-white mb-2">{p.name}</h3>
                    <p className="text-sm text-white/60 leading-7">{p.desc}</p>
                  </div>
                </a>
              </BlurFade>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative py-20 sm:py-28">
        <div className="container-max section-padding">
          <BlurFade delay={0.05}>
            <div className="relative glass rounded-3xl p-8 sm:p-12 md:p-16 text-center overflow-hidden">
              <BorderBeam size={300} duration={18} />
              <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_60%_at_50%_0%,rgba(212,175,55,0.12),transparent_70%)]" />
              <div className="relative">
                <p className="font-amiri text-3xl sm:text-4xl text-white/90 mb-4">
                  ﴿ وَاللَّهُ لَهُ الْأَسْمَاءُ الْحُسْنَىٰ فَادْعُوهُ بِهَا ﴾
                </p>
                <p className="text-white/55 mb-8">سورة الأعراف — 180</p>
                <h2 className="font-kufi text-3xl sm:text-4xl font-bold mb-4">ابدأ التدبر في أسماء الله الحسنى</h2>
                <p className="text-white/65 max-w-2xl mx-auto leading-8 mb-8">
                  تدبّر اسمًا كل يوم وافهم معناه، وقرّبه من قلبك ودعائك.
                </p>
                <Link href="/names">
                  <ShimmerButton className="mx-auto px-8 py-4 text-base">
                    استكشف الأسماء الـ 99
                    <ArrowLeft className="h-4 w-4" />
                  </ShimmerButton>
                </Link>
              </div>
            </div>
          </BlurFade>
        </div>
      </section>
    </div>
  );
}
