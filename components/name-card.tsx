import Link from "next/link";
import { ArrowUpLeft, Bookmark } from "lucide-react";
import type { NameOfAllah } from "@/lib/names";
import { getNameSlug } from "@/lib/names";
import { MagicCard } from "@/components/magicui/magic-card";
import { cn } from "@/lib/utils";

export function NameCard({ name, compact = false }: { name: NameOfAllah; compact?: boolean }) {
  return (
    <Link href={`/names/${getNameSlug(name)}/`} className="block h-full">
      <MagicCard className={cn("h-full transition duration-300 hover:-translate-y-1 hover:border-gold-400/25", compact ? "p-4" : "p-5 sm:p-6")}>
        <div className="flex items-start justify-between gap-3 mb-4">
          <span className="inline-flex h-9 min-w-9 items-center justify-center rounded-full border border-gold-400/25 bg-gold-400/10 px-2 text-xs font-semibold text-gold-300">
            {name.number}
          </span>
          <span className="text-[11px] text-white/35 font-medium tracking-wider uppercase">{name.transliteration}</span>
        </div>

        <div className="text-center py-2">
          <h3 className={cn("font-amiri font-bold text-white leading-tight mb-3", compact ? "text-3xl" : "text-4xl sm:text-5xl")}>
            {name.arabic}
          </h3>
          <p className="text-gold-300/90 text-sm font-medium mb-2">{name.english}</p>
          {!compact && (
            <p className="text-white/60 text-sm leading-7 line-clamp-2">{name.meaningAr}</p>
          )}
        </div>

        <div className="mt-4 flex items-center justify-between text-xs text-white/45">
          <span className="flex items-center gap-1">
            <Bookmark className="h-3.5 w-3.5" />
            <span>تدبّر</span>
          </span>
          <span className="flex items-center gap-1 text-gold-300/80 group-hover:text-gold-300">
            اقرأ المزيد
            <ArrowUpLeft className="h-3.5 w-3.5" />
          </span>
        </div>
      </MagicCard>
    </Link>
  );
}
