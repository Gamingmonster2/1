# أسماء الله الحسنى (Asma Al-Husna)

موقع حديث يعرض **أسماء الله الحسنى (99 اسمًا)** بصفحات مستقلة لكل اسم، مع معنى الاسم، تدبر وفهم المعنى، وذكر الدليل من القرآن أو السنة (عند توفره) مع المصدر.

- الموقع: https://www.1.com.ly
- المستودع: https://github.com/Gamingmonster2/1

## المزايا
- صفحة مستقلة لكل اسم (روابط واضحة باسم الاسم): مثل `/names/1-ar-rahman/` (مع توافق للروابط الرقمية القديمة)
- فهرس بحث/تصفية للأسماء
- تصميم عربي RTL حديث بأسلوب Glass + لمسات Magic UI
- روابط خارجية مفيدة (YouTube / Wikipedia / Google) لكل اسم
- صفحة مشاريعنا (`/projects`) للربط بمشاريع com.ly الأخرى
- PWA: إمكانية تثبيت الموقع كتطبيق + تذكير يومي باسم اليوم (عند فتح الموقع/التطبيق)
- SEO: `sitemap.xml`, `robots.txt`, OpenGraph, JSON-LD, وملفات `llms.txt` / `ai.txt`
- تصدير ثابت مناسب لـ Cloudflare Pages

## خريطة الموقع (للأرشفة)
- `https://www.1.com.ly/sitemap.xml`
- عدد URLs في الخريطة: **104** (5 صفحات رئيسية + 99 صفحة أسماء)

## التطوير
```bash
npm install
npm run dev
```

## البناء (Static Export)
```bash
npm run build
```
الناتج: `out/`

## النشر على Cloudflare Pages
- Build command: `npm run build`
- Build output directory: `out`
- Deploy command: (فارغ)

### إعداد نموذج التواصل (Telegram)
أضف متغيرات البيئة في Cloudflare Pages (Production/Preview):
- `TELEGRAM_BOT_TOKEN`
- `TELEGRAM_CHAT_ID`

النموذج يرسل الرسائل إلى `/api/contact` (Cloudflare Pages Function) ويضيف اسم الموقع تلقائيًا داخل الرسالة.

## ملاحظة محتوى
يتم عرض الأحاديث/الأدلة فقط مع مصدر واضح. المحتوى قابل للمراجعة والتحديث.
