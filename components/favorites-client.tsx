"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { Heart, ArrowLeft } from "lucide-react";
import { namesOfAllah } from "@/lib/names";
import { NameCard } from "@/components/name-card";
import { BlurFade } from "@/components/magicui/blur-fade";

const FAV_KEY = "asmaa-favorites";

export function FavoritesClient() {
  const [favNums, setFavNums] = useState<number[] | null>(null);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(FAV_KEY);
      setFavNums(raw ? JSON.parse(raw) : []);
    } catch {
      setFavNums([]);
    }
  }, []);

  if (favNums === null) {
    return <div className="glass rounded-2xl p-10 text-center text-white/50">جارٍ التحميل...</div>;
  }

  const favNames = namesOfAllah.filter((n) => favNums.includes(n.number));

  if (favNames.length === 0) {
    return (
      <BlurFade delay={0.1}>
        <div className="glass rounded-3xl p-10 sm:p-14 text-center max-w-2xl mx-auto">
          <div className="mx-auto mb-5 h-16 w-16 rounded-2xl bg-gold-400/10 border border-gold-400/20 flex items-center justify-center text-gold-300">
            <Heart className="h-7 w-7" />
          </div>
          <h2 className="font-kufi text-2xl text-white mb-3">لا توجد أسماء في المفضلة بعد</h2>
          <p className="text-white/60 leading-8 mb-6">
            افتح أي اسم واضغط على زر القلب لحفظه هنا والعودة إليه للتدبر وفهم معناه وقتما شئت.
          </p>
          <Link href="/names" className="inline-flex items-center gap-2 rounded-full border border-gold-400/25 bg-gold-400/10 px-6 py-3 text-gold-200 hover:bg-gold-400/15 transition">
            تصفح الأسماء
            <ArrowLeft className="h-4 w-4" />
          </Link>
        </div>
      </BlurFade>
    );
  }

  return (
    <div>
      <div className="text-sm text-white/50 mb-5">لديك <span className="text-gold-300 font-semibold">{favNames.length}</span> اسم محفوظ</div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-5">
        {favNames.map((name, i) => (
          <BlurFade key={name.number} delay={0.04 + i * 0.03}>
            <NameCard name={name} />
          </BlurFade>
        ))}
      </div>
    </div>
  );
}
