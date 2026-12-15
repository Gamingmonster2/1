"use client";

import { useEffect, useMemo, useState } from "react";
import { Bell, BellRing, Download, Smartphone } from "lucide-react";
import { getDailyName, getNameSlug } from "@/lib/names";

type BeforeInstallPromptEvent = Event & {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: "accepted" | "dismissed"; platform: string }>;
};

const NOTIFY_KEY = "asmaa-notify-enabled";
const LAST_NOTIFIED_KEY = "asmaa-last-notified-date";

function todayKey(d = new Date()) {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}

export function PwaControls() {
  const [installEvent, setInstallEvent] = useState<BeforeInstallPromptEvent | null>(null);
  const [installed, setInstalled] = useState(false);
  const [notifyEnabled, setNotifyEnabled] = useState(false);
  const [notifySupported, setNotifySupported] = useState(false);
  const [message, setMessage] = useState("");

  useEffect(() => {
    setNotifySupported(typeof window !== "undefined" && "Notification" in window && "serviceWorker" in navigator);
    setNotifyEnabled(localStorage.getItem(NOTIFY_KEY) === "1");
    const mql = window.matchMedia?.("(display-mode: standalone)");
    const updateInstalled = () => setInstalled(Boolean(mql?.matches) || (navigator as any).standalone === true);
    updateInstalled();
    mql?.addEventListener?.("change", updateInstalled);

    // Register service worker for PWA/offline/notifications
    if ("serviceWorker" in navigator) {
      navigator.serviceWorker.register("/sw.js").catch(() => {});
    }

    const onBeforeInstall = (e: Event) => {
      e.preventDefault();
      setInstallEvent(e as BeforeInstallPromptEvent);
    };
    const onInstalled = () => {
      setInstalled(true);
      setInstallEvent(null);
      setMessage("تم تثبيت التطبيق بنجاح.");
      setTimeout(() => setMessage(""), 3000);
    };
    window.addEventListener("beforeinstallprompt", onBeforeInstall);
    window.addEventListener("appinstalled", onInstalled);
    return () => {
      window.removeEventListener("beforeinstallprompt", onBeforeInstall);
      window.removeEventListener("appinstalled", onInstalled);
      mql?.removeEventListener?.("change", updateInstalled);
    };
  }, []);

  const daily = useMemo(() => getDailyName(new Date()), []);

  // Daily notification when user opens site/app (once per day)
  useEffect(() => {
    if (!notifySupported) return;
    if (localStorage.getItem(NOTIFY_KEY) !== "1") return;
    if (Notification.permission !== "granted") return;
    const key = todayKey();
    if (localStorage.getItem(LAST_NOTIFIED_KEY) === key) return;

    const send = async () => {
      try {
        const reg = await navigator.serviceWorker.ready;
        await reg.showNotification(`اسم اليوم: ${daily.arabic}`, {
          body: `${daily.meaningAr.slice(0, 90)}${daily.meaningAr.length > 90 ? "…" : ""}`,
          icon: "/favicon.svg",
          badge: "/favicon.svg",
          tag: "asmaa-daily-name",
          dir: "rtl",
          lang: "ar",
          data: { url: `/names/${getNameSlug(daily)}/` },
        });
        localStorage.setItem(LAST_NOTIFIED_KEY, key);
      } catch {
        // ignore
      }
    };
    send();
  }, [notifySupported, daily]);

  const install = async () => {
    if (!installEvent) {
      setMessage("للتثبيت: من قائمة المتصفح اختر «إضافة إلى الشاشة الرئيسية» (Add to Home Screen).");
      setTimeout(() => setMessage(""), 4500);
      return;
    }
    await installEvent.prompt();
    const choice = await installEvent.userChoice;
    if (choice.outcome === "accepted") {
      setInstallEvent(null);
    }
  };

  const enableNotifications = async () => {
    if (!notifySupported) {
      setMessage("المتصفح لا يدعم الإشعارات على هذا الجهاز.");
      setTimeout(() => setMessage(""), 3500);
      return;
    }
    if (Notification.permission === "denied") {
      setMessage("تم رفض الإشعارات سابقًا. فعّلها من إعدادات المتصفح.");
      setTimeout(() => setMessage(""), 4500);
      return;
    }
    const perm = Notification.permission === "granted" ? "granted" : await Notification.requestPermission();
    if (perm !== "granted") {
      setMessage("لم يتم تفعيل الإشعارات.");
      setTimeout(() => setMessage(""), 3000);
      return;
    }
    localStorage.setItem(NOTIFY_KEY, "1");
    setNotifyEnabled(true);
    localStorage.setItem(LAST_NOTIFIED_KEY, ""); // allow today's notification

    try {
      const reg = await navigator.serviceWorker.ready;
      await reg.showNotification("تم تفعيل إشعار اسم اليوم", {
        body: `سيصلك تذكير يومي باسم اليوم عند فتح التطبيق/الموقع. اسم اليوم: ${daily.arabic}`,
        icon: "/favicon.svg",
        badge: "/favicon.svg",
        tag: "asmaa-daily-enabled",
        dir: "rtl",
        lang: "ar",
        data: { url: `/names/${getNameSlug(daily)}/` },
      });
      localStorage.setItem(LAST_NOTIFIED_KEY, todayKey());
    } catch {
      // permission granted but notification failed
    }
    setMessage("تم تفعيل تذكير اسم اليوم (مرة يوميًا).");
    setTimeout(() => setMessage(""), 3500);
  };

  const disableNotifications = () => {
    localStorage.setItem(NOTIFY_KEY, "0");
    setNotifyEnabled(false);
    setMessage("تم إيقاف تذكير اسم اليوم.");
    setTimeout(() => setMessage(""), 2500);
  };

  return (
    <div className="mt-6 flex flex-col items-center lg:items-start gap-3">
      <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3">
        {!installed && (
          <button
            onClick={install}
            className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2.5 text-sm text-white/85 hover:bg-white/10 transition"
          >
            <Download className="h-4 w-4 text-gold-300" />
            <span>تثبيت التطبيق</span>
          </button>
        )}
        {installed && (
          <div className="inline-flex items-center gap-2 rounded-full border border-emerald-400/20 bg-emerald-400/10 px-4 py-2.5 text-sm text-emerald-200">
            <Smartphone className="h-4 w-4" />
            <span>التطبيق مثبت</span>
          </div>
        )}

        {notifyEnabled ? (
          <button
            onClick={disableNotifications}
            className="inline-flex items-center gap-2 rounded-full border border-gold-400/25 bg-gold-400/10 px-4 py-2.5 text-sm text-gold-200 hover:bg-gold-400/15 transition"
          >
            <BellRing className="h-4 w-4" />
            <span>إشعار اسم اليوم: مفعّل</span>
          </button>
        ) : (
          <button
            onClick={enableNotifications}
            className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2.5 text-sm text-white/85 hover:bg-white/10 transition"
          >
            <Bell className="h-4 w-4 text-gold-300" />
            <span>تفعيل تذكير يومي</span>
          </button>
        )}
      </div>
      <p className="text-[11px] text-white/40 leading-6 text-center lg:text-right max-w-xl">
        التذكير اليومي يظهر مرة واحدة يوميًا عند فتح الموقع/التطبيق (حسب دعم المتصفح للإشعارات).
      </p>
      {message && <p className="text-xs text-gold-200/90">{message}</p>}
    </div>
  );
}
