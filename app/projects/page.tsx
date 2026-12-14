import type { Metadata } from "next";
import { BlurFade } from "@/components/magicui/blur-fade";
import { ProjectPreview } from "@/components/project-preview";
import { ExternalLink, Globe, BookOpen, Sparkles } from "lucide-react";

export const metadata: Metadata = {
  title: "مشاريعنا",
  description: "تعرّف على مشاريعنا الإسلامية الأخرى على نطاق com.ly: القرآن الكريم، الأدعية، والمصاحف المترجمة.",
  alternates: { canonical: "/projects/" },
};

const projects = [
  {
    name: "البوابة الملكية للقرآن الكريم",
    domain: "2.com.ly",
    url: "https://2.com.ly/",
    description: "بوابة قرآنية أنيقة للاستماع وتصفح سور القرآن الكريم بصوت قراء متعددين مع خيارات تخصيص المظهر وحفظ الجلسة.",
    tags: ["القرآن الكريم", "استماع", "قراء"],
    accent: "from-emerald-500/20 to-gold-400/10",
  },
  {
    name: "تخصيص 5",
    domain: "5.com.ly",
    url: "https://5.com.ly/",
    description: "تطبيق ويب تفاعلي للأدعية الصحيحة من الكتاب والسنة، مصمم لتسهيل القراءة والحفظ والمشاركة كصدقة جارية.",
    tags: ["أدعية", "أذكار", "صدقة جارية"],
    accent: "from-sky-500/20 to-gold-400/10",
  },
  {
    name: "The Holy Quran",
    domain: "10.com.ly",
    url: "https://10.com.ly/",
    description: "مصحف إلكتروني مع ترجمة إنجليزية (Sher Ali) مع عرض الصفحات وخيارات القراءة والتنزيل، مناسب للناطقين بالإنجليزية.",
    tags: ["Quran", "English Translation", "Mushaf"],
    accent: "from-violet-500/20 to-gold-400/10",
  },
];


export default function ProjectsPage() {
  return (
    <div className="relative pt-28 pb-16 sm:pb-24 overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_70%_40%_at_50%_0%,rgba(56,163,111,0.18),transparent_70%)]" />
      <div className="container-max section-padding relative">
        <BlurFade delay={0.05}>
          <div className="text-center max-w-3xl mx-auto mb-12">
            <span className="inline-flex rounded-full border border-gold-400/25 bg-gold-400/10 px-4 py-2 text-sm text-gold-200 mb-5">
              مشاريع com.ly
            </span>
            <h1 className="font-kufi text-4xl sm:text-5xl font-bold mb-5">
              مشاريعنا <span className="gold-text">الإسلامية</span>
            </h1>
            <p className="text-white/65 leading-9 text-lg">
              مجموعة مشاريع دينية بسيطة ونافعة تهدف إلى تقديم محتوى موثوق وتجربة استخدام هادئة. يسعدنا زيارتك للمشاريع الأخرى.
            </p>
          </div>
        </BlurFade>

        <div className="grid gap-6 lg:grid-cols-3">
          {projects.map((p, i) => (
            <BlurFade key={p.domain} delay={0.08 + i * 0.05}>
              <article className="glass-soft rounded-3xl overflow-hidden h-full flex flex-col group hover:bg-white/[0.07] transition">
                <a href={p.url} target="_blank" rel="noopener noreferrer" className="block relative aspect-[16/10] overflow-hidden bg-[#0b261c]">
                  <div className={`absolute inset-0 bg-gradient-to-br ${p.accent}`} />
                  <ProjectPreview url={p.url} name={p.name} />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#071a13] via-transparent to-transparent opacity-70" />
                  <div className="absolute top-4 left-4 inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-black/30 backdrop-blur px-3 py-1.5 text-[11px] text-white/85">
                    <Globe className="h-3 w-3 text-gold-300" />
                    {p.domain}
                  </div>
                </a>

                <div className="p-6 flex flex-col flex-1">
                  <div className="flex items-start justify-between gap-3 mb-3">
                    <h2 className="font-kufi text-2xl text-white leading-snug">{p.name}</h2>
                  </div>
                  <p className="text-white/65 text-sm leading-8 mb-5 flex-1">{p.description}</p>

                  <div className="flex flex-wrap gap-2 mb-5">
                    {p.tags.map((t) => (
                      <span key={t} className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-[11px] text-white/60">
                        {t}
                      </span>
                    ))}
                  </div>

                  <a
                    href={p.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-xl border border-gold-400/25 bg-gold-400/10 px-4 py-3 text-sm text-gold-200 hover:bg-gold-400/15 transition"
                  >
                    زيارة المشروع
                    <ExternalLink className="h-4 w-4" />
                  </a>
                </div>
              </article>
            </BlurFade>
          ))}
        </div>

        <BlurFade delay={0.25}>
          <div className="mt-10 glass-soft rounded-2xl p-6 sm:p-7 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div>
              <h2 className="font-kufi text-xl text-white mb-2 flex items-center gap-2">
                <Sparkles className="h-5 w-5 text-gold-300" />
                هذا المشروع مفتوح المصدر
              </h2>
              <p className="text-white/60 text-sm leading-7">يمكنك متابعة التطوير أو الإبلاغ عن ملاحظة عبر مستودع GitHub.</p>
            </div>
            <a
              href="https://github.com/Gamingmonster2/1"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white/85 hover:bg-white/10 transition"
            >
              <BookOpen className="h-4 w-4 text-gold-300" />
              مستودع المشروع
            </a>
          </div>
        </BlurFade>
      </div>
    </div>
  );
}
