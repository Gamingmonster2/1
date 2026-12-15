"use client";
import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, ArrowLeft, Copy, Check, Heart, Share2, BookOpen, Sparkles, ExternalLink, BadgeCheck, ScrollText } from "lucide-react";
import type { NameOfAllah } from "@/lib/names";
import { namesOfAllah, getNameSlug } from "@/lib/names";
import { BlurFade } from "@/components/magicui/blur-fade";
import { BorderBeam } from "@/components/magicui/border-beam";
import { cn } from "@/lib/utils";

const FAV_KEY = "asmaa-favorites";

function readFavs(): number[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(FAV_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function evidenceLabel(type: NameOfAllah["evidences"][number]["type"]) {
  if (type === "quran") return "من القرآن الكريم";
  if (type === "hadith_qudsi") return "من الحديث القدسي";
  return "من السنة النبوية";
}

export function NameDetail({ name }: { name: NameOfAllah }) {
  const [copied, setCopied] = useState(false);
  const [fav, setFav] = useState(false);
  const [shareMsg, setShareMsg] = useState("");

  useEffect(() => {
    setFav(readFavs().includes(name.number));
  }, [name.number]);

  const prev = namesOfAllah.find((n) => n.number === name.number - 1);
  const next = namesOfAllah.find((n) => n.number === name.number + 1);
  const related = useMemo(() => {
    const arr: NameOfAllah[] = [];
    for (let i = 1; i <= 4; i++) {
      const idx = (name.number - 1 + i) % 99;
      arr.push(namesOfAllah[idx]);
    }
    return arr;
  }, [name.number]);

  const copyText = async () => {
    const evidence = name.evidences[0];
    const evidenceLine = evidence ? `\nالدليل: ${evidence.textAr}\nالمصدر: ${evidence.source}` : "";
    const text = `${name.arabic} (${name.transliteration})\nالمعنى: ${name.meaningAr}${evidenceLine}\n${typeof window !== "undefined" ? window.location.href : ""}`;
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {}
  };

  const toggleFav = () => {
    const favs = readFavs();
    let nextFavs: number[];
    if (favs.includes(name.number)) {
      nextFavs = favs.filter((n) => n !== name.number);
      setFav(false);
    } else {
      nextFavs = [...favs, name.number].sort((a, b) => a - b);
      setFav(true);
    }
    localStorage.setItem(FAV_KEY, JSON.stringify(nextFavs));
  };

  const share = async () => {
    const url = typeof window !== "undefined" ? window.location.href : "";
    const data = { title: `${name.arabic} | أسماء الله الحسنى`, text: `${name.arabic} - ${name.meaningAr}`, url };
    try {
      if (navigator.share) {
        await navigator.share(data);
      } else {
        await navigator.clipboard.writeText(url);
        setShareMsg("تم نسخ الرابط");
        setTimeout(() => setShareMsg(""), 1500);
      }
    } catch {}
  };

  const quranEvidences = name.evidences.filter((e) => e.type === "quran");
  const hadithEvidences = name.evidences.filter((e) => e.type === "hadith" || e.type === "hadith_qudsi");
  const wikiAr = `https://ar.wikipedia.org/wiki/${encodeURIComponent(name.arabic.replace(/^ال/, ""))}`;
  const wikiSearch = `https://ar.wikipedia.org/w/index.php?search=${encodeURIComponent("اسم الله " + name.arabic)}`;
  const youtube = `https://www.youtube.com/results?search_query=${encodeURIComponent("معنى اسم الله " + name.arabic + " " + name.transliteration)}`;
  const google = `https://www.google.com/search?q=${encodeURIComponent("معنى اسم الله " + name.arabic + " في القرآن والسنة")}`;

  return (
    <div className="space-y-6">
      <BlurFade delay={0.05}>
        <div className="relative glass rounded-3xl overflow-hidden p-6 sm:p-10 md:p-12">
          <BorderBeam size={260} duration={14} colorFrom="#f0d77a" colorTo="#5dbf8d" />
          <div className="absolute inset-0 pattern-islamic opacity-30" />
          <div className="absolute -top-24 -left-24 h-64 w-64 rounded-full bg-gold-400/10 blur-3xl" />
          <div className="absolute -bottom-24 -right-24 h-64 w-64 rounded-full bg-brand-400/10 blur-3xl" />

          <div className="relative">
            <div className="flex items-center justify-between gap-4 mb-8 flex-wrap">
              <div className="inline-flex items-center gap-2 rounded-full border border-gold-400/25 bg-gold-400/10 px-4 py-2 text-sm text-gold-200">
                <Sparkles className="h-4 w-4" />
                الاسم رقم <span className="font-semibold text-gold-300">{name.number}</span> من 99
              </div>
              <div className="flex items-center gap-2">
                <button onClick={toggleFav} className={cn("inline-flex h-10 w-10 items-center justify-center rounded-xl border transition", fav ? "border-rose-400/30 bg-rose-400/15 text-rose-300" : "border-white/10 bg-white/5 text-white/70 hover:bg-white/10 hover:text-white")} aria-label="إضافة للمفضلة">
                  <Heart className={cn("h-4 w-4", fav && "fill-current")} />
                </button>
                <button onClick={copyText} className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-white/70 hover:bg-white/10 hover:text-white transition" aria-label="نسخ">
                  {copied ? <Check className="h-4 w-4 text-emerald-300" /> : <Copy className="h-4 w-4" />}
                </button>
                <button onClick={share} className="inline-flex h-10 items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/5 px-4 text-white/80 hover:bg-white/10 hover:text-white transition text-sm" aria-label="مشاركة">
                  <Share2 className="h-4 w-4" />
                  <span>{shareMsg || "مشاركة"}</span>
                </button>
              </div>
            </div>

            <div className="text-center max-w-3xl mx-auto">
              <p className="text-gold-300/80 font-tajawal tracking-wide mb-4 text-lg">{name.transliteration}</p>
              <h1 className="font-amiri text-6xl sm:text-7xl md:text-8xl font-bold leading-[1.15] gold-text mb-6 py-2">
                {name.arabic}
              </h1>
              <p className="text-2xl sm:text-3xl text-white/90 font-medium mb-6">{name.english}</p>
              <div className="mx-auto h-px w-40 bg-gradient-to-r from-transparent via-gold-400/70 to-transparent mb-6" />
              <p className="text-lg sm:text-xl text-white/75 leading-10 font-tajawal">
                {name.meaningAr}
              </p>
            </div>
          </div>
        </div>
      </BlurFade>

      <div className="grid gap-6 md:grid-cols-2">
        <BlurFade delay={0.12}>
          <div className="glass-soft rounded-2xl p-6 sm:p-7 h-full">
            <div className="flex items-center gap-2 text-gold-300 mb-4">
              <BookOpen className="h-5 w-5" />
              <h2 className="font-kufi text-xl">المعنى</h2>
            </div>
            <p className="text-white/75 leading-9 mb-5">{name.meaningAr}</p>
            <p className="text-white/55 leading-8 text-sm border-t border-white/10 pt-4" dir="ltr">
              {name.meaningEn}
            </p>
          </div>
        </BlurFade>

        <BlurFade delay={0.18}>
          <div className="glass-soft rounded-2xl p-6 sm:p-7 h-full">
            <div className="flex items-center gap-2 text-gold-300 mb-4">
              <Sparkles className="h-5 w-5" />
              <h2 className="font-kufi text-xl">تدبّر الاسم وفهم معناه</h2>
            </div>
            <p className="text-white/80 leading-9 text-lg">
              {name.tadabbur}
            </p>
            <div className="mt-6 rounded-xl bg-white/[0.03] border border-white/10 p-4 text-sm text-white/55 leading-7">
              المقصود بالتدبر: فهم معنى الاسم، وإثبات ما يليق بالله من صفاته، ثم العمل بمقتضاه في الدعاء والسلوك.
            </div>
          </div>
        </BlurFade>
      </div>

      {/* Evidences */}
      <div className="grid gap-6 lg:grid-cols-2">
        <BlurFade delay={0.2}>
          <div className="glass-soft rounded-2xl p-6 sm:p-7 h-full">
            <div className="flex items-center gap-2 text-gold-300 mb-5">
              <ScrollText className="h-5 w-5" />
              <h2 className="font-kufi text-xl">ورود في القرآن الكريم</h2>
            </div>
            {quranEvidences.length > 0 ? (
              <div className="space-y-4">
                {quranEvidences.map((ev, i) => (
                  <div key={i} className="rounded-xl bg-black/20 border border-white/10 p-5">
                    <p className="font-amiri text-2xl leading-10 text-white/92 mb-4 text-center">
                      ﴿{ev.textAr}﴾
                    </p>
                    <div className="flex items-center justify-center gap-2 text-xs text-gold-300/85">
                      <span className="inline-block h-px w-6 bg-gold-400/30" />
                      <span>{ev.source}</span>
                      <span className="inline-block h-px w-6 bg-gold-400/30" />
                    </div>
                    {ev.note && <p className="mt-3 text-xs text-white/45 text-center">{ev.note}</p>}
                  </div>
                ))}
              </div>
            ) : (
              <div className="rounded-xl bg-white/[0.03] border border-white/10 p-5 text-white/60 leading-8 text-sm">
                لم يُضاف بعد نص آية محدد لهذا الاسم ضمن بيانات الصفحة الحالية. يمكن الرجوع لمراجع التفسير والتحقق من المواضع بدقة.
                <div className="mt-3 text-xs text-white/40">ملاحظة: نلتزم بعرض الآيات مع مصدرها (السورة والآية).</div>
              </div>
            )}
          </div>
        </BlurFade>

        <BlurFade delay={0.24}>
          <div className="glass-soft rounded-2xl p-6 sm:p-7 h-full">
            <div className="flex items-center gap-2 text-gold-300 mb-5">
              <BadgeCheck className="h-5 w-5" />
              <h2 className="font-kufi text-xl">ورود في السنة (إن وُجد)</h2>
            </div>
            {hadithEvidences.length > 0 ? (
              <div className="space-y-4">
                {hadithEvidences.map((ev, i) => (
                  <div key={i} className="rounded-xl bg-black/20 border border-white/10 p-5">
                    <p className="text-base leading-9 text-white/85 mb-4 text-center">
                      {ev.textAr}
                    </p>
                    <div className="text-center space-y-1">
                      <p className="text-xs text-gold-300/85">{ev.source}</p>
                      {ev.grade && <p className="text-[11px] text-emerald-300/80">{ev.grade}</p>}
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="rounded-xl bg-white/[0.03] border border-white/10 p-5 text-white/60 leading-8 text-sm">
                لم يُدرج حديث في هذه الصفحة إلا عند توفر نص صحيح/موثوق مع مصدره. يمكنك التحقق عبر الروابط المرجعية أدناه.
                <div className="mt-3 text-xs text-white/40">قاعدة المحتوى: لا نُدرج حديثًا بدون مصدر وحكم/تحقق.</div>
              </div>
            )}
          </div>
        </BlurFade>
      </div>

      {/* External beneficial links */}
      <BlurFade delay={0.26}>
        <div className="glass-soft rounded-2xl p-6 sm:p-7">
          <div className="flex items-center gap-2 text-gold-300 mb-4">
            <ExternalLink className="h-5 w-5" />
            <h2 className="font-kufi text-xl">استكشف أكثر (مصادر خارجية مفيدة)</h2>
          </div>
          <p className="text-white/55 text-sm leading-7 mb-4">روابط خارجية للتعلّم والتحقق والبحث الإضافي حول الاسم.</p>
          <div className="flex flex-wrap gap-3">
            <a href={youtube} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-4 py-2.5 text-sm text-white/80 hover:bg-white/10 hover:text-white transition">
              <span className="text-red-300">YouTube</span>
              <span>بحث مرئي</span>
            </a>
            <a href={wikiSearch} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-4 py-2.5 text-sm text-white/80 hover:bg-white/10 hover:text-white transition">
              <span className="text-sky-300">Wikipedia</span>
              <span>بحث موسوعي</span>
            </a>
            <a href={google} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-4 py-2.5 text-sm text-white/80 hover:bg-white/10 hover:text-white transition">
              <span className="text-emerald-300">Google</span>
              <span>بحث عام</span>
            </a>
          </div>
        </div>
      </BlurFade>

      {/* Sources */}
      <BlurFade delay={0.28}>
        <div className="glass-soft rounded-2xl p-6 sm:p-7">
          <h2 className="font-kufi text-xl text-gold-300 mb-4">المصادر والمراجع</h2>
          <ul className="space-y-3 text-sm text-white/65">
            {name.sources.map((s, i) => (
              <li key={i} className="flex items-start gap-2">
                <span className="mt-2 h-1.5 w-1.5 rounded-full bg-gold-400/70 shrink-0" />
                {s.url ? (
                  <a href={s.url} target="_blank" rel="noopener noreferrer" className="hover:text-gold-200 underline decoration-white/15 underline-offset-4">
                    {s.label}
                  </a>
                ) : (
                  <span>{s.label}</span>
                )}
              </li>
            ))}
          </ul>
          <p className="mt-4 text-xs text-white/35 leading-6">التذكير: للتحقق النهائي من أي حديث يُرجى الرجوع إلى مصدر التخريج المعتمد (مثل الدرر السنية أو Sunnah.com) وكتب التحقيق.</p>
        </div>
      </BlurFade>

      <BlurFade delay={0.3}>
        <div className="flex items-center justify-between gap-3 flex-wrap">
          {prev ? (
            <Link href={`/names/${getNameSlug(prev)}/`} className="glass-soft rounded-xl px-5 py-3 flex items-center gap-3 hover:bg-white/[0.08] transition min-w-[180px]">
              <ArrowRight className="h-4 w-4 text-gold-300" />
              <div>
                <div className="text-[11px] text-white/45">الاسم السابق</div>
                <div className="font-amiri text-2xl text-white">{prev.arabic}</div>
              </div>
            </Link>
          ) : <div />}

          <Link href="/names" className="rounded-xl border border-gold-400/25 bg-gold-400/10 px-5 py-3 text-gold-200 hover:bg-gold-400/15 transition text-sm">
            كل الأسماء
          </Link>

          {next ? (
            <Link href={`/names/${getNameSlug(next)}/`} className="glass-soft rounded-xl px-5 py-3 flex items-center gap-3 hover:bg-white/[0.08] transition min-w-[180px] justify-end text-left">
              <div className="text-right">
                <div className="text-[11px] text-white/45">الاسم التالي</div>
                <div className="font-amiri text-2xl text-white">{next.arabic}</div>
              </div>
              <ArrowLeft className="h-4 w-4 text-gold-300" />
            </Link>
          ) : <div />}
        </div>
      </BlurFade>

      <BlurFade delay={0.32}>
        <div className="pt-4">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-kufi text-2xl text-white">أسماء أخرى للتدبر</h2>
            <Link href="/names" className="text-sm text-gold-300/80 hover:text-gold-300">عرض الكل</Link>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {related.map((n) => (
              <Link key={n.number} href={`/names/${getNameSlug(n)}/`} className="glass-soft rounded-2xl p-4 hover:bg-white/[0.07] transition text-center group">
                <div className="text-xs text-white/35 mb-2">{n.number}</div>
                <div className="font-amiri text-3xl sm:text-4xl text-white group-hover:text-gold-200 transition">{n.arabic}</div>
                <div className="text-xs text-white/45 mt-2 line-clamp-1">{n.meaningAr}</div>
              </Link>
            ))}
          </div>
        </div>
      </BlurFade>
    </div>
  );
}
