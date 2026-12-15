import type { Metadata } from "next";
import { ContactForm } from "@/components/contact-form";
import { BlurFade } from "@/components/magicui/blur-fade";
import { DotPattern } from "@/components/magicui/dot-pattern";
import { MessageSquareHeart, ShieldCheck } from "lucide-react";

export const metadata: Metadata = {
  title: "التواصل والملاحظات",
  description: "أرسل ملاحظة أو بلاغًا عن خطأ أو تواصل مع إدارة موقع أسماء الله الحسنى (1.com.ly).",
  alternates: { canonical: "/contact/" },
};

export default function ContactPage() {
  return (
    <div className="relative pt-28 pb-16 sm:pb-24 overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_70%_40%_at_50%_0%,rgba(56,163,111,0.18),transparent_70%)]" />
      <DotPattern className="opacity-25 [mask-image:radial-gradient(ellipse_70%_70%_at_center,black,transparent)]" />

      <div className="container-max section-padding relative">
        <BlurFade delay={0.05}>
          <div className="text-center max-w-3xl mx-auto mb-10">
            <span className="inline-flex rounded-full border border-gold-400/25 bg-gold-400/10 px-4 py-2 text-sm text-gold-200 mb-5">
              تواصل معنا
            </span>
            <h1 className="font-kufi text-4xl sm:text-5xl md:text-6xl text-white mb-4">
              الملاحظات <span className="gold-text">والتواصل</span>
            </h1>
            <p className="text-white/60 leading-8">
              إذا وجدت خطأ، أو لديك اقتراح، أو تريد التواصل، أرسل رسالتك من هنا. تصل الرسالة مباشرة.
            </p>
          </div>
        </BlurFade>

        <div className="grid lg:grid-cols-3 gap-6 items-start">
          <BlurFade delay={0.1} className="lg:col-span-2">
            <ContactForm />
          </BlurFade>

          <BlurFade delay={0.15}>
            <div className="space-y-4">
              <div className="glass rounded-3xl p-6 border border-white/10">
                <div className="w-11 h-11 rounded-xl bg-gold-400/10 border border-gold-400/20 flex items-center justify-center text-gold-300 mb-4">
                  <MessageSquareHeart className="h-5 w-5" />
                </div>
                <h2 className="font-kufi text-xl text-white mb-3">ماذا يمكنك إرسال؟</h2>
                <ul className="space-y-2 text-sm text-white/65 leading-7">
                  <li>• ملاحظة على معنى أو تدبر اسم</li>
                  <li>• بلاغ عن خطأ في صفحة أو رابط</li>
                  <li>• اقتراح تحسين للموقع</li>
                  <li>• رسالة تواصل عامة</li>
                </ul>
              </div>

              <div className="glass rounded-3xl p-6 border border-white/10">
                <div className="w-11 h-11 rounded-xl bg-brand-400/10 border border-brand-400/20 flex items-center justify-center text-brand-200 mb-4">
                  <ShieldCheck className="h-5 w-5" />
                </div>
                <h2 className="font-kufi text-xl text-white mb-3">خصوصية بسيطة</h2>
                <p className="text-sm text-white/65 leading-7">
                  تُستخدم البيانات التي ترسلها فقط للرد على رسالتك أو مراجعة الملاحظة. لا نطلب معلومات حساسة.
                </p>
              </div>
            </div>
          </BlurFade>
        </div>
      </div>
    </div>
  );
}
