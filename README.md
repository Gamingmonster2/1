# أسماء الله الحسنى (Asma Al-Husna)

مشروع Next.js حديث يعرض أسماء الله الحسنى الـ 99 مع صفحة مستقلة لكل اسم.

## المميزات
- تصميم عصري داكن مع لمسات زجاجية (Glassmorphism)
- 99 صفحة ثابتة (Static) لكل اسم (SEO-friendly)
- بحث وفلترة فورية
- حفظ المفضلة محلياً (localStorage)
- اسم اليوم
- جاهز للنشر على Cloudflare Pages كـ static export

## التقنية
- Next.js 14 (App Router) + TypeScript
- Tailwind CSS
- Framer Motion
- مكونات بأسلوب Magic UI (Shimmer Button, BlurFade, BorderBeam, MagicCard, Particles, DotPattern, NumberTicker)

## التشغيل محلياً
```bash
npm install
npm run dev
```

## بناء نسخة ثابتة
```bash
npm run build
```
سينتج مجلد `out/` جاهز للرفع.

## النشر على Cloudflare Pages (أفضل خيار لك)
### خيار A: عبر لوحة Cloudflare (من GitHub)
1. ادفع المشروع إلى مستودع GitHub.
2. Cloudflare Dashboard > Pages > Create project > Connect to Git.
3. إعدادات البناء:
   - Framework preset: `Next.js (Static HTML Export)`
   - Build command: `npm run build`
   - Build output directory: `out`
4. اربط الدومين `1.com.ly`.

### خيار B: رفع مباشر (بدون Git)
```bash
npm run build
npx wrangler pages deploy out --project-name asmaa-alhusna
```

## ملاحظة مهمة عن 1.com.ly الحالي
الموقع الحالي يعمل على Blogger (حسب الفحص). إعادة البناء هنا تعطيك مشروعاً حديثاً مستقلاً:
- إما تنشره على نطاق فرعي/نطاق جديد ثم توجه الدومين.
- أو تنقله بالكامل إلى Cloudflare Pages (موصى به) عبر توجيه DNS إلى Pages.

## تخصيص المحتوى
عدّل بيانات الأسماء في:
- `lib/names.ts`
