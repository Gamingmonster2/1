import Link from "next/link";
import { Heart, Github, Globe } from "lucide-react";
import { site } from "@/lib/site";

export function Footer() {
  return (
    <footer className="relative z-10 border-t border-white/10 bg-[#06130e]/80">
      <div className="container-max section-padding py-12">
        <div className="grid gap-10 md:grid-cols-3 items-start">
          <div>
            <div className="font-kufi text-2xl text-gold-300 mb-3">{site.name}</div>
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
              <li><Link href="/about" className="hover:text-gold-300 transition">عن المشروع</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="text-sm font-semibold text-white/90 mb-4">رسالة المشروع</h3>
            <p className="text-white/65 text-sm leading-8 mb-4">
              "وَلِلَّهِ الْأَسْمَاءُ الْحُسْنَىٰ فَادْعُوهُ بِهَا"
            </p>
            <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs text-white/70">
              <Globe className="h-3.5 w-3.5 text-gold-300" />
              {site.domain}
            </div>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/45">
          <p>© {new Date().getFullYear()} {site.name} — جميع الحقوق محفوظة.</p>
          <p className="flex items-center gap-1.5">
            صُنع بـ <Heart className="h-3.5 w-3.5 text-gold-400 fill-gold-400" /> لوجه الله
          </p>
        </div>
      </div>
    </footer>
  );
}
