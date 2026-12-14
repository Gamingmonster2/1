import Link from "next/link";

export default function NotFound() {
  return (
    <div className="pt-32 pb-20 section-padding">
      <div className="container-max max-w-2xl mx-auto glass rounded-3xl p-10 text-center">
        <div className="font-amiri text-7xl gold-text mb-4">404</div>
        <h1 className="font-kufi text-2xl mb-3">الصفحة غير موجودة</h1>
        <p className="text-white/60 mb-6">عذراً، الصفحة التي تبحث عنها غير موجودة.</p>
        <Link href="/" className="inline-flex rounded-full border border-gold-400/25 bg-gold-400/10 px-6 py-3 text-gold-200 hover:bg-gold-400/15 transition">
          العودة للرئيسية
        </Link>
      </div>
    </div>
  );
}
