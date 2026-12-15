function esc(text) {
  return String(text).replace(/[&<>]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;" }[c] || c));
}

function clean(value, max = 1200) {
  return String(value ?? "").trim().slice(0, max);
}

export async function onRequestPost(context) {
  try {
    const { request, env } = context;
    const contentType = request.headers.get("content-type") || "";
    let body = {};
    if (contentType.includes("application/json")) {
      body = await request.json();
    } else {
      const form = await request.formData();
      body = Object.fromEntries(form.entries());
    }

    // honeypot
    const hp = clean(body.company, 100);
    if (hp) {
      return Response.json({ ok: true });
    }

    const type = clean(body.type, 40) || "feedback";
    const name = clean(body.name, 120);
    const email = clean(body.email, 160);
    const contact = clean(body.contact, 160);
    const message = clean(body.message, 4000);
    const page = clean(body.page, 300);
    const website = clean(body.website, 120) || "أسماء الله الحسنى (1.com.ly)";

    if (!message || message.length < 3) {
      return Response.json({ ok: false, error: "الرسالة مطلوبة" }, { status: 400 });
    }

    const token = env.TELEGRAM_BOT_TOKEN;
    const chatId = env.TELEGRAM_CHAT_ID;
    if (!token || !chatId) {
      return Response.json({ ok: false, error: "إعدادات البوت غير مكتملة على الخادم" }, { status: 500 });
    }

    const kindLabel =
      type === "contact" ? "تواصل" :
      type === "bug" ? "بلاغ عن خطأ" :
      "ملاحظة / فيدباك";

    const lines = [
      `📩 <b>رسالة جديدة من الموقع</b>`,
      `🌐 <b>الموقع:</b> ${esc(website)}`,
      `🏷️ <b>النوع:</b> ${esc(kindLabel)}`,
      name ? `👤 <b>الاسم:</b> ${esc(name)}` : null,
      email ? `📧 <b>البريد:</b> ${esc(email)}` : null,
      contact ? `📱 <b>وسيلة تواصل:</b> ${esc(contact)}` : null,
      page ? `🔗 <b>الصفحة:</b> ${esc(page)}` : null,
      "",
      `💬 <b>الرسالة:</b>`,
      esc(message),
    ].filter(Boolean);

    const text = lines.join("\n");
    const tgRes = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({
        chat_id: chatId,
        text,
        parse_mode: "HTML",
        disable_web_page_preview: true,
      }),
    });

    const tgData = await tgRes.json().catch(() => ({}));
    if (!tgRes.ok || !tgData.ok) {
      return Response.json(
        { ok: false, error: "تعذر إرسال الرسالة حاليًا" },
        { status: 502 }
      );
    }

    return Response.json({ ok: true });
  } catch (err) {
    return Response.json({ ok: false, error: "حدث خطأ غير متوقع" }, { status: 500 });
  }
}

export async function onRequestOptions() {
  return new Response(null, {
    status: 204,
    headers: {
      "Access-Control-Allow-Methods": "POST, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type",
    },
  });
}
