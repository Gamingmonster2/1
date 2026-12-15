"use client";
import { useMemo, useState } from "react";
import Link from "next/link";
import { Search, Grid3X3, List, X } from "lucide-react";
import { namesOfAllah, getNameSlug } from "@/lib/names";
import { NameCard } from "@/components/name-card";
import { cn } from "@/lib/utils";

export function NamesExplorer() {
  const [q, setQ] = useState("");
  const [view, setView] = useState<"grid" | "list">("grid");

  const filtered = useMemo(() => {
    const s = q.trim().toLowerCase();
    if (!s) return namesOfAllah;
    return namesOfAllah.filter((n) => {
      const hay = `${n.arabic} ${n.transliteration} ${n.english} ${n.meaningAr} ${n.meaningEn} ${n.number}`.toLowerCase();
      return hay.includes(s);
    });
  }, [q]);

  return (
    <div>
      <div className="glass rounded-2xl p-3 sm:p-4 mb-6 flex flex-col md:flex-row gap-3 items-stretch md:items-center">
        <div className="relative flex-1">
          <Search className="absolute right-4 top-1/2 -translate-y-1/2 h-4 w-4 text-white/40" />
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="ابحث باسم الله أو المعنى أو الرقم..."
            className="w-full rounded-xl bg-white/5 border border-white/10 pr-11 pl-10 py-3 text-sm text-white placeholder:text-white/35 outline-none focus:border-gold-400/40 focus:bg-white/[0.07] transition"
          />
          {q && (
            <button
              onClick={() => setQ("")}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-white/40 hover:text-white"
              aria-label="مسح البحث"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>
        <div className="flex items-center gap-2 justify-between md:justify-end">
          <div className="text-xs text-white/50 px-2">
            <span className="text-gold-300 font-semibold">{filtered.length}</span> اسم
          </div>
          <div className="flex items-center rounded-xl border border-white/10 bg-white/5 p-1">
            <button
              onClick={() => setView("grid")}
              className={cn("rounded-lg px-3 py-2 text-sm transition", view === "grid" ? "bg-white/10 text-gold-300" : "text-white/55 hover:text-white")}
              aria-label="عرض شبكي"
            >
              <Grid3X3 className="h-4 w-4" />
            </button>
            <button
              onClick={() => setView("list")}
              className={cn("rounded-lg px-3 py-2 text-sm transition", view === "list" ? "bg-white/10 text-gold-300" : "text-white/55 hover:text-white")}
              aria-label="عرض قائمة"
            >
              <List className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="glass rounded-2xl p-10 text-center">
          <p className="text-white/70 mb-2">لم يتم العثور على نتائج</p>
          <p className="text-white/40 text-sm">جرّب كلمة أخرى أو ابحث برقم الاسم</p>
        </div>
      ) : view === "grid" ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-5">
          {filtered.map((name) => (
            <NameCard key={name.number} name={name} />
          ))}
        </div>
      ) : (
        <div className="space-y-3">
          {filtered.map((name) => (
            <Link key={name.number} href={`/names/${getNameSlug(name)}/`} className="block">
              <div className="glass-soft rounded-2xl p-4 sm:p-5 flex items-center gap-4 hover:bg-white/[0.07] transition border border-white/10">
                <div className="h-11 w-11 shrink-0 rounded-xl bg-gold-400/10 border border-gold-400/20 flex items-center justify-center text-gold-300 font-semibold text-sm">
                  {name.number}
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                    <h3 className="font-amiri text-3xl text-white">{name.arabic}</h3>
                    <span className="text-xs text-white/40">{name.transliteration}</span>
                    <span className="text-sm text-gold-300/90">{name.english}</span>
                  </div>
                  <p className="text-white/60 text-sm mt-1 line-clamp-1">{name.meaningAr}</p>
                </div>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
