"use client";
import Link from "next/link";
import { ArrowLeft, Star } from "lucide-react";
import { getDailyName, getNameSlug } from "@/lib/names";
import { BorderBeam } from "@/components/magicui/border-beam";
import { useEffect, useState } from "react";
import type { NameOfAllah } from "@/lib/names";
import { namesOfAllah } from "@/lib/names";

export function DailyNameCard() {
  const [daily, setDaily] = useState<NameOfAllah>(namesOfAllah[0]);
  useEffect(() => {
    setDaily(getDailyName(new Date()));
  }, []);

  return (
    <div className="relative mx-auto max-w-xl">
      <div className="absolute -inset-4 rounded-[2rem] bg-gradient-to-b from-gold-400/15 to-transparent blur-2xl" />
      <div className="relative glass rounded-[2rem] p-6 sm:p-8 overflow-hidden">
        <BorderBeam size={280} duration={16} colorFrom="#f0d77a" colorTo="#38a36f" />
        <div className="absolute inset-0 pattern-islamic opacity-20" />
        <div className="relative">
          <div className="flex items-center justify-between mb-6">
            <span className="text-xs rounded-full border border-gold-400/25 bg-gold-400/10 px-3 py-1.5 text-gold-200">
              اسم اليوم
            </span>
            <span className="text-xs text-white/40">#{daily.number} / 99</span>
          </div>
          <div className="text-center py-6">
            <p className="text-white/45 text-sm mb-3 tracking-wider">{daily.transliteration}</p>
            <h2 className="font-amiri text-7xl sm:text-8xl md:text-9xl gold-text leading-[1.2] mb-4">
              {daily.arabic}
            </h2>
            <p className="text-xl text-white/85 mb-4">{daily.english}</p>
            <p className="text-white/60 leading-8 max-w-md mx-auto">{daily.meaningAr}</p>
          </div>
          <div className="mt-6 flex items-center justify-center">
            <Link
              href={`/names/${getNameSlug(daily)}/`}
              className="inline-flex items-center gap-2 text-gold-300 hover:text-gold-200 transition text-sm"
            >
              اقرأ صفحة الاسم كاملة (المعنى والدليل)
              <ArrowLeft className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export function DailyNameLink() {
  const [daily, setDaily] = useState<NameOfAllah>(namesOfAllah[0]);
  useEffect(() => { setDaily(getDailyName(new Date())); }, []);
  return (
    <Link
      href={`/names/${getNameSlug(daily)}/`}
      className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-6 py-3.5 text-white/85 hover:bg-white/10 hover:text-white transition backdrop-blur"
    >
      <Star className="h-4 w-4 text-gold-300" />
      اسم اليوم: <span className="font-amiri text-xl text-gold-200">{daily.arabic}</span>
    </Link>
  );
}
