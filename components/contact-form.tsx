"use client";

import { useState } from "react";
import { Send, MessageSquareHeart, Mail, AlertCircle, CheckCircle2, Loader2 } from "lucide-react";

type FormType = "feedback" | "contact" | "bug";

const initial = {
  name: "",
  email: "",
  contact: "",
  message: "",
  company: "", // honeypot
};

export function ContactForm() {
  const [type, setType] = useState<FormType>("feedback");
  const [form, setForm] = useState(initial);
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [error, setError] = useState("");

  const onChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setForm((p) => ({ ...p, [name]: value }));
  };

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    if (!form.message.trim() || form.message.trim().length < 3) {
      setStatus("error");
      setError("اكتب الرسالة أولاً.");
      return;
    }
    if (type === "contact" && !form.name.trim() && !form.email.trim() && !form.contact.trim()) {
      setStatus("error");
      setError("للتواصل، اكتب اسمك أو بريدك أو وسيلة تواصل واحدة على الأقل.");
      return;
    }

    setStatus("loading");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type,
          name: form.name,
          email: form.email,
          contact: form.contact,
          message: form.message,
          company: form.company, // honeypot
          page: typeof window !== "undefined" ? window.location.href : "",
          website: "أسماء الله الحسنى (1.com.ly)",
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data?.ok) {
        throw new Error(data?.error || "تعذر إرسال الرسالة.");
      }
      setStatus("success");
      setForm(initial);
    } catch (err: any) {
      setStatus("error");
      setError(err?.message || "حدث خطأ أثناء الإرسال.");
    }
  };

  return (
    <div className="glass rounded-3xl p-5 sm:p-7 md:p-8 border border-white/10">
      <div className="flex flex-wrap gap-2 mb-6">
        <button
          type="button"
          onClick={() => { setType("feedback"); setStatus("idle"); setError(""); }}
          className={`inline-flex items-center gap-2 rounded-full px-4 py-2.5 text-sm border transition ${type === "feedback" ? "bg-gold-400/15 border-gold-400/30 text-gold-200" : "bg-white/5 border-white/10 text-white/75 hover:bg-white/10"}`}
        >
          <MessageSquareHeart className="h-4 w-4" />
          ملاحظة / فيدباك
        </button>
        <button
          type="button"
          onClick={() => { setType("contact"); setStatus("idle"); setError(""); }}
          className={`inline-flex items-center gap-2 rounded-full px-4 py-2.5 text-sm border transition ${type === "contact" ? "bg-gold-400/15 border-gold-400/30 text-gold-200" : "bg-white/5 border-white/10 text-white/75 hover:bg-white/10"}`}
        >
          <Mail className="h-4 w-4" />
          تواصل
        </button>
        <button
          type="button"
          onClick={() => { setType("bug"); setStatus("idle"); setError(""); }}
          className={`inline-flex items-center gap-2 rounded-full px-4 py-2.5 text-sm border transition ${type === "bug" ? "bg-gold-400/15 border-gold-400/30 text-gold-200" : "bg-white/5 border-white/10 text-white/75 hover:bg-white/10"}`}
        >
          <AlertCircle className="h-4 w-4" />
          بلاغ عن خطأ
        </button>
      </div>

      <div className="mb-6 rounded-2xl bg-white/[0.04] border border-white/10 p-4 text-sm text-white/70 leading-7">
        {type === "feedback" && "اكتب ملاحظتك أو اقتراحك بشكل بسيط. تصل الرسالة مباشرة."}
        {type === "contact" && "إذا تريد التواصل، اكتب اسمك ووسيلة التواصل (إيميل أو تيليجرام/واتساب/رقم) مع رسالتك."}
        {type === "bug" && "إذا وجدت خطأ في صفحة أو اسم أو معنى، اكتب مكان الخطأ وما الذي لاحظته وسنراجعه."}
      </div>

      <form onSubmit={submit} className="space-y-4">
        {/* honeypot */}
        <input
          type="text"
          name="company"
          value={form.company}
          onChange={onChange}
          tabIndex={-1}
          autoComplete="off"
          className="hidden"
          aria-hidden="true"
        />

        <div className={`grid gap-4 ${type === "contact" ? "sm:grid-cols-2" : "sm:grid-cols-2"}`}>
          <label className="block">
            <span className="block text-sm text-white/75 mb-2">الاسم {type === "contact" ? <span className="text-white/35">(اختياري)</span> : <span className="text-white/35">(اختياري)</span>}</span>
            <input
              name="name"
              value={form.name}
              onChange={onChange}
              placeholder="اسمك"
              className="w-full rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3 text-white placeholder:text-white/30 outline-none focus:border-gold-400/40 focus:bg-white/[0.06] transition"
              maxLength={120}
            />
          </label>

          <label className="block">
            <span className="block text-sm text-white/75 mb-2">البريد الإلكتروني <span className="text-white/35">(اختياري)</span></span>
            <input
              name="email"
              type="email"
              value={form.email}
              onChange={onChange}
              placeholder="example@email.com"
              className="w-full rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3 text-white placeholder:text-white/30 outline-none focus:border-gold-400/40 focus:bg-white/[0.06] transition"
              maxLength={160}
              dir="ltr"
            />
          </label>
        </div>

        {type === "contact" && (
          <label className="block">
            <span className="block text-sm text-white/75 mb-2">وسيلة تواصل أخرى <span className="text-white/35">(اختياري)</span></span>
            <input
              name="contact"
              value={form.contact}
              onChange={onChange}
              placeholder="تيليجرام / واتساب / رقم / رابط..."
              className="w-full rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3 text-white placeholder:text-white/30 outline-none focus:border-gold-400/40 focus:bg-white/[0.06] transition"
              maxLength={160}
            />
          </label>
        )}

        <label className="block">
          <span className="block text-sm text-white/75 mb-2">
            الرسالة <span className="text-gold-300">*</span>
          </span>
          <textarea
            name="message"
            value={form.message}
            onChange={onChange}
            required
            rows={6}
            placeholder={type === "contact" ? "اكتب رسالتك هنا..." : type === "bug" ? "اكتب وصف الخطأ ومكانه..." : "اكتب ملاحظتك أو اقتراحك هنا..."}
            className="w-full rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3 text-white placeholder:text-white/30 outline-none focus:border-gold-400/40 focus:bg-white/[0.06] transition resize-y min-h-[140px]"
            maxLength={4000}
          />
          <div className="mt-2 text-[11px] text-white/35 text-left" dir="ltr">{form.message.length}/4000</div>
        </label>

        {status === "error" && (
          <div className="rounded-xl border border-red-400/20 bg-red-400/10 px-4 py-3 text-sm text-red-200">
            {error}
          </div>
        )}

        {status === "success" && (
          <div className="rounded-xl border border-emerald-400/20 bg-emerald-400/10 px-4 py-3 text-sm text-emerald-200 flex items-start gap-2">
            <CheckCircle2 className="h-5 w-5 mt-0.5 shrink-0" />
            <span>تم إرسال رسالتك بنجاح. شكرًا لك.</span>
          </div>
        )}

        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3 justify-between pt-2">
          <p className="text-xs text-white/40 leading-6">
            سيتم إرسال الرسالة مع اسم الموقع تلقائيًا (أسماء الله الحسنى - 1.com.ly).
          </p>
          <button
            type="submit"
            disabled={status === "loading"}
            className="inline-flex items-center gap-2 rounded-xl border border-gold-400/30 bg-gold-400/15 px-5 py-3 text-sm text-gold-100 hover:bg-gold-400/25 transition disabled:opacity-60 disabled:cursor-not-allowed"
          >
            {status === "loading" ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />}
            <span>{status === "loading" ? "جارٍ الإرسال..." : "إرسال الرسالة"}</span>
          </button>
        </div>
      </form>
    </div>
  );
}
