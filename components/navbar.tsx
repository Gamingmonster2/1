"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, X, Heart, BookOpen, Home, Info, Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";

const links = [
  { href: "/", label: "الرئيسية", icon: Home },
  { href: "/names", label: "الأسماء الحسنى", icon: BookOpen },
  { href: "/favorites", label: "المفضلة", icon: Heart },
  { href: "/about", label: "عن المشروع", icon: Info },
];

export function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed top-0 inset-x-0 z-50">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-4">
        <nav className="glass rounded-2xl px-4 sm:px-6 py-3 flex items-center justify-between gap-4">
          <Link href="/" className="flex items-center gap-3 group">
            <div className="relative flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-gold-400/30 to-brand-500/30 border border-gold-400/30 text-gold-300 shadow-glow">
              <Sparkles className="h-5 w-5" />
              <span className="absolute inset-0 rounded-xl bg-gold-400/10 blur-md group-hover:bg-gold-400/20 transition" />
            </div>
            <div className="leading-tight">
              <div className="font-kufi text-base sm:text-lg font-semibold text-white">أسماء الله الحسنى</div>
              <div className="text-[10px] sm:text-xs text-brand-200/80 tracking-wide font-tajawal">1.com.ly</div>
            </div>
          </Link>

          <div className="hidden md:flex items-center gap-1">
            {links.map((l) => {
              const active = pathname === l.href || (l.href !== "/" && pathname.startsWith(l.href));
              const Icon = l.icon;
              return (
                <Link
                  key={l.href}
                  href={l.href}
                  className={cn(
                    "relative px-4 py-2 rounded-xl text-sm font-medium transition-all duration-200 flex items-center gap-2",
                    active
                      ? "text-gold-300 bg-white/10"
                      : "text-white/75 hover:text-white hover:bg-white/5"
                  )}
                >
                  <Icon className="h-4 w-4" />
                  {l.label}
                  {active && <span className="absolute bottom-1 left-3 right-3 h-px bg-gradient-to-r from-transparent via-gold-400 to-transparent" />}
                </Link>
              );
            })}
          </div>

          <div className="flex items-center gap-2">
            <Link
              href="/names/1"
              className="hidden sm:inline-flex items-center gap-2 rounded-xl border border-gold-400/30 bg-gold-400/10 px-4 py-2 text-sm text-gold-200 hover:bg-gold-400/20 transition"
            >
              ابدأ الرحلة
            </Link>
            <button
              onClick={() => setOpen((v) => !v)}
              className="md:hidden inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-white hover:bg-white/10 transition"
              aria-label="فتح القائمة"
            >
              {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </nav>

        {open && (
          <div className="md:hidden mt-2 glass rounded-2xl p-3 space-y-1">
            {links.map((l) => {
              const active = pathname === l.href || (l.href !== "/" && pathname.startsWith(l.href));
              const Icon = l.icon;
              return (
                <Link
                  key={l.href}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className={cn(
                    "flex items-center gap-3 px-4 py-3 rounded-xl text-sm transition",
                    active ? "bg-white/10 text-gold-300" : "text-white/80 hover:bg-white/5 hover:text-white"
                  )}
                >
                  <Icon className="h-4 w-4" />
                  {l.label}
                </Link>
              );
            })}
          </div>
        )}
      </div>
    </header>
  );
}
