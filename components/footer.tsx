import Link from "next/link";
import { Heart, Globe, Github } from "lucide-react";
import { site } from "@/lib/site";
import { BrandLogo } from "@/components/brand-logo";

export function Footer() {
  return (
    <footer className="relative z-10 border-t border-white/10 bg-[#06130e]/80">
      <div className="container-max section-padding py-12">
        <div className="grid gap-10 md:grid-cols-3 items-start">
          <div>
            <div className="mb-4">
              <BrandLogo size={48} showWordmark subtitle="تدبّر • فهم المعنى • دليل ومصدر" />
            </div>
            <p className="text-white/65 leading-8 text-sm max-w-sm">
              مشروع إسلامي معرفي يهدف إلى تقريب معاني أسماء الله الحسنى بواجهة عصرية هادئة، مع التركيز على التدبر وفهم المعاني وذكر الدليل والمصدر.
            </p>
          </div>
          <div>
            <h3 className="text-sm font-semibold text-white/90 mb-4">روابط سريعة</h3>
            <ul className="space-y-3 text-sm text-white/65">
              <li><Link href="/" className="hover:text-gold-300 transition">الرئيسية</Link></li>
              <li><Link href="/names" className="hover:text-gold-300 transition">فهرس الأسماء الحسنى</Link></li>
              <li><Link href="/favorites" className="hover:text-gold-300 transition">الأسماء المفضلة</Link></li>
              <li><Link href="/projects" className="hover:text-gold-300 transition">مشاريعنا</Link></li>
              <li><Link href="/contact" className="hover:text-gold-300 transition">تواصل / ملاحظات</Link></li>
              <li><Link href="/about" className="hover:text-gold-300 transition">عن المشروع</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="text-sm font-semibold text-white/90 mb-4">رسالة المشروع</h3>
            <p className="text-white/65 text-sm leading-8 mb-4">
              "وَلِلَّهِ الْأَسْمَاءُ الْحُسْنَىٰ فَادْعُوهُ بِهَا"
            </p>
            <div className="flex flex-wrap gap-2">
              <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs text-white/70">
                <Globe className="h-3.5 w-3.5 text-gold-300" />
                {site.domain}
              </div>
              <a href={site.repoUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs text-white/70 hover:text-white hover:bg-white/10 transition">
                <Github className="h-3.5 w-3.5 text-gold-300" />
                الكود المصدري
              </a>
            </div>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/45">
          <p>© {new Date().getFullYear()} {site.name} — جميع الحقوق محفوظة.</p>
          <div className="flex items-center gap-4">
            <a href="https://github.com/Gamingmonster2/1" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 hover:text-gold-300 transition">
              <Github className="h-3.5 w-3.5" />
              <span>المستودع على GitHub</span>
            </a>
            <p className="flex items-center gap-1.5">
              صُنع بـ <Heart className="h-3.5 w-3.5 text-gold-400 fill-gold-400" /> لوجه الله
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
