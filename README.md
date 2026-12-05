# BODO Illustration — موقع الشركة

موقع تعريفي (Company profile) لـ BODO Illustration، عربي RTL، ثابت (static)، وجاهز للنشر على أي هوست، ومتوصل بـ Supabase للفورم والأعمال.

## الملفات

```
index.html, work.html, services.html, about.html, contact.html   ← الصفحات
project-*.html                                                    ← صفحة لكل عمل
admin.html                                                        ← لوحة التحكم (noindex)
assets/css/site.css        ← التصميم كله (متغيرات الألوان فوق)
assets/js/config.js        ← الإعدادات (سوبابيز، الإيميل، الواتساب، السوشيال)
assets/js/data.js          ← محتوى الموقع (Seed) — الأعمال والخدمات
assets/js/api.js           ← التكامل مع Supabase
assets/img/                ← الصور واللوجو
assets/fonts/              ← الخطوط (Rubik + Inter) مستضافة محليًا
supabase/schema.sql        ← جداول + صلاحيات + بيانات أولية
build.mjs                  ← اللي بيولّد صفحات HTML من data.js
```

## 1) التشغيل محليًا

```bash
cd bodo-site
python3 -m http.server 8080
# افتح http://localhost:8080
```

## 2) النشر (جاهز للاطلاق)

أي هوست للـ static بيعمل، والموقع كله ملفات — مفيش build مطلوب للهوست:

- **Netlify / Vercel:** اسحب فولدر `bodo-site` في لوحة الموقع، أو اربطه بـ Git. مفيش أمر build، وOutput directory = الجذر.
- **Cloudflare Pages / GitHub Pages:** ارفع الملفات زي ما هي.
- **دومين:** اربط `bodoillustration.com` أو `www` من إعدادات الهوست، وحدّث الـ DNS عند مسجل الدومين.

ملاحظة: صفحات المشاريع ملفات ثابتة (`project-*.html`). لو ضفت أعمال جديدة من لوحة التحكم، الأعمال دي بتظهر في الجريد بس، ومحتاجة `node build.mjs` لو عايز لها صفحة ثابتة — أو نخليها صفحة ديناميكية لاحقًا.

## 3) ربط Supabase

1. اعمل مشروع على [supabase.com](https://supabase.com) (الباقة المجانية كافية).
2. افتح **SQL Editor** وشغّل `supabase/schema.sql` كله مرة واحدة.
3. من **Project Settings → API** خد:
   - `Project URL`
   - `anon public key`
4. حطهم في `assets/js/config.js`:
   ```js
   supabaseUrl: "https://xxxx.supabase.co",
   supabaseAnonKey: "eyJhbGciOi..."
   ```
5. اعمل مستخدم للوحة التحكم من **Authentication → Users → Add user** (إيميلك وباسورد).
6. افتح `/admin.html` وسجّل دخول: هتشوف رسايل الفورم وتقدر تضيف أعمال.

### الصلاحيات (RLS)
- الزائر: يقرأ الأعمال المنشورة بس، ويبعت رسالة من الفورم.
- صاحب الحساب (Authenticated): يقرأ الرسايل، ويضيف/يعدل الأعمال.

المفتاح `anon` آمن للنشر في المتصفح، طول ما الـ RLS شغال زي ما هو في `schema.sql`. **متحطش** `service_role key` في الموقع أبدًا.

## 4) اللي محتاج تعديل قبل الإطلاق

كل دي في `assets/js/config.js` و `assets/js/data.js`:

- [ ] **الإيميل** — حاليًا `hello@bodoillustration.com` (مؤقت).
- [ ] **رقم الواتساب** — حاليًا `201000000000` (مؤقت).
- [ ] **إنستجرام** — حاليًا `instagram.com/bodoillustration` (اتأكد من الهاندل).
- [ ] **نسخة الاحتياط** — الفورم لو سوبابيز مش متوصل بيفتح واتساب/إيميل برسالة جاهزة.

## 5) تعديل التصميم

كل الألوان والخطوط في أول `assets/css/site.css` تحت `:root`:

```css
--black:#0A0909;  /* الخلفية */
--paper:#F6F3ED;  /* النص */
--red:#E8271D;    /* الأكسنت */
```
