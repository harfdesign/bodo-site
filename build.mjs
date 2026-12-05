import { DATA } from './assets/js/data.js';
import { CONFIG } from './assets/js/config.js';
import { writeFileSync } from 'node:fs';

const head = (title, desc) => `<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${title}</title>
<meta name="description" content="${desc}">
<meta property="og:title" content="${title}">
<meta property="og:description" content="${desc}">
<meta property="og:type" content="website">
<meta property="og:image" content="assets/img/seven-souls.jpg">
<link rel="icon" href="assets/img/logo.jpg">
<link rel="stylesheet" href="assets/css/site.css">
<script>document.documentElement.classList.add("js");</script>
</head>
<body>`;

const nav = (active) => {
  const items = [['index.html','الرئيسية'],['work.html','الأعمال'],['services.html','الخدمات'],['about.html','الوكالة'],['contact.html','تواصل']];
  return `<header class="site-header">
  <div class="wrap site-header__in">
    <a class="brand" href="index.html"><img src="assets/img/logo.jpg" alt="BODO"><b>BODO®</b><span>وكالة تصميم وميديا</span></a>
    <nav class="nav">${items.map(([h,t]) => `<a href="${h}"${h===active?' aria-current="page"':''}>${t}</a>`).join('')}</nav>
    <a class="header-cta" href="contact.html">ابدأ مشروع</a>
    <button class="burger" aria-label="القائمة"><span></span><span></span></button>
  </div>
</header>
<div class="mobile-menu">
  <button aria-label="اقفل">×</button>
  ${items.map(([h,t]) => `<a href="${h}">${t}</a>`).join('')}
</div>`;
};

const footer = () => `<footer class="site-footer">
  <div class="wrap">
    <div class="footer-grid">
      <div>
        <div class="mono" style="margin-bottom:14px">BODO® — وكالة تصميم وميديا</div>
        <p style="font-size:14px;color:var(--muted);max-width:32ch">بنعمل هويات ومحتوى وفيديو لبراندات عندها حاجة تقولها. القاهرة، ومبنشتغلش بحجم كبير — بنشتغل بعدد قليل وبنخلص بسرعة.</p>
      </div>
      <div class="footer-col"><h4>الموقع</h4><ul>
        <li><a href="work.html">الأعمال</a></li><li><a href="services.html">الخدمات</a></li>
        <li><a href="about.html">الوكالة</a></li><li><a href="contact.html">تواصل</a></li>
      </ul></div>
      <div class="footer-col"><h4>الخدمات</h4><ul>
        ${DATA.services.slice(0,4).map(s => `<li><a href="services.html#${s.slug}">${s.title}</a></li>`).join('')}
      </ul></div>
      <div class="footer-col"><h4>تواصل</h4><ul>
        <li><a href="mailto:${CONFIG.email}" dir="ltr">${CONFIG.email}</a></li>
        ${CONFIG.whatsapp ? `<li><a href="https://wa.me/${CONFIG.whatsapp}" target="_blank" rel="noopener">واتساب</a></li>` : ''}
        ${CONFIG.social.instagram ? `<li><a href="${CONFIG.social.instagram}" target="_blank" rel="noopener">إنستجرام</a></li>` : ''}
        <li><a href="${CONFIG.store}" target="_blank" rel="noopener">المتجر ↗</a></li>
      </ul></div>
    </div>
    <div class="footer-word" dir="ltr">BODO</div>
    <div class="footer-bottom"><span>© <span data-year>2026</span> BODO® — كل الحقوق محفوظة</span><span>Cairo, EG</span></div>
  </div>
</footer>
<script type="module" src="assets/js/app.js"></script>
</body>
</html>`;

const strip = () => `<div class="strip"><div class="strip__track">
${Array(5).fill('<span>هوية وبراندنج <b>✳</b> محتوى سوشيال <b>✳</b> فيديو وموشن <b>✳</b> تصوير <b>✳</b> حملات <b>✳</b> تصميم ويب <b>✳</b></span>').join('')}
</div></div>`;

const wrow = (w, i) => `<a class="wrow reveal" data-cat="${w.cat}" href="project-${w.slug}.html">
  <span class="wrow__n">${String(i+1).padStart(2,'0')}</span>
  <h3>${w.title}</h3>
  <span class="wrow__tags">${w.scope}</span>
  <span class="wrow__arrow">↗</span>
  <span class="wrow__thumb"><img src="assets/img/${w.img}" alt="${w.title}"></span>
</a>`;

const index = `${head('BODO® — وكالة تصميم وميديا', 'وكالة تصميم وميديا في القاهرة: هوية، محتوى سوشيال، فيديو وموشن، تصوير، وحملات.')}
${nav('index.html')}
<main>
<section class="hero">
  <div class="wrap hero__top">
    <span class="mono">وكالة تصميم وميديا</span>
    <span class="mono">القاهرة، مصر</span>
    <span class="mono"><span class="red">●</span> متاحين لمشاريع 2026</span>
  </div>
  <div class="wrap hero__center">
    <h1>دنيا مليانة ضجة.<br>إحنا بنعمل حاجة <span class="red">تستاهل تتوقف عندها</span>.</h1>
    <div class="hero__cta">
      <a class="btn btn--solid" href="work.html">شوف الأعمال</a>
      <a class="btn btn--ghost" href="contact.html">ابدأ مشروع</a>
    </div>
  </div>
  <div class="hero__word" dir="ltr">BODO<i>®</i></div>
</section>
${strip()}
<section class="section">
  <div class="wrap">
    <div class="section-head"><h2>أعمال مختارة</h2><a class="more" href="work.html">كل الأعمال</a></div>
    <div class="worklist">${DATA.works.slice(0,4).map(wrow).join('')}</div>
  </div>
</section>
<section class="section" style="border-top:1px solid var(--line)">
  <div class="wrap">
    <div class="section-head"><h2>اللي بنعمله</h2><span class="mono">6 تخصصات</span></div>
    <div class="caps">${DATA.caps.map(c => `<div class="cap"><span class="cap__n">${c.n}</span><div><h3>${c.title}</h3><p>${c.text}</p></div></div>`).join('')}</div>
  </div>
</section>
<section class="statement">
  <div class="wrap statement__grid">
    <p>بنشتغل مع براندات صغيرة ومتوسطة، بعدد قليل في نفس الوقت، عشان كل مشروع ياخد حقه — <span class="red">ومفيش حاجة بتخرج من غير ما تتشاف بالإيد</span>.</p>
    <div class="statement__meta">
      <div><b>131</b><span>عمل منشور</span></div>
      <div><b>6</b><span>تخصصات</span></div>
      <div><b>48h</b><span>رد على أي طلب</span></div>
    </div>
  </div>
</section>
<section class="section" style="border-top:1px solid var(--line)">
  <div class="wrap band">
    <figure><img src="assets/img/friends.jpg" alt="شغل من الوكالة"></figure>
    <figure><img src="assets/img/hoodie.jpg" alt="تصميم ملابس"></figure>
  </div>
</section>
<section class="cta">
  <div class="wrap"><h2>عندك مشروع؟<br>خلّينا نبدأ.</h2><a class="btn" href="contact.html">ابعت البريف</a></div>
</section>
</main>
${footer()}`;
writeFileSync('index.html', index);

const work = `${head('الأعمال — BODO®', 'أعمال وكالة BODO®: هوية، أرت دايركشن، باكدجينج، ملابس، حملات، ومحتوى.')}
${nav('work.html')}
<main>
<section class="page-head"><div class="wrap">
  <span class="mono">الأعمال</span>
  <h1>الشغل<br>اللي خرج</h1>
  <p>كل مشروع هنا اتنفذ بالكامل: الاتجاه، التصميم، والملفات اللي اتسلمت.</p>
</div></section>
<section class="section" style="padding-top:0"><div class="wrap">
  <div class="filters" data-filters>
    <button class="chip" data-filter="all" aria-pressed="true">الكل</button>
    <button class="chip" data-filter="brand" aria-pressed="false">هوية</button>
    <button class="chip" data-filter="social" aria-pressed="false">سوشيال</button>
    <button class="chip" data-filter="campaign" aria-pressed="false">حملات</button>
    <button class="chip" data-filter="packaging" aria-pressed="false">باكدجينج</button>
    <button class="chip" data-filter="art" aria-pressed="false">أرت</button>
    <button class="chip" data-filter="merch" aria-pressed="false">ملابس</button>
  </div>
  <div class="worklist">${DATA.works.map(wrow).join('')}</div>
</div></section>
<section class="cta"><div class="wrap"><h2>مشروعك<br>يبقى هنا</h2><a class="btn" href="contact.html">ابدأ مشروع</a></div></section>
</main>
${footer()}`;
writeFileSync('work.html', work);

const nextOf = (slug) => { const i = DATA.works.findIndex(w => w.slug === slug); return DATA.works[(i+1) % DATA.works.length]; };
for (const w of DATA.works) {
  const nx = nextOf(w.slug);
  writeFileSync(`project-${w.slug}.html`, `${head(`${w.title} — BODO®`, w.summary)}
${nav('work.html')}
<main>
<section class="proj-head"><div class="wrap">
  <span class="mono">${w.client} · ${w.year}</span>
  <h1>${w.title}</h1>
  <p style="max-width:52ch;color:var(--muted)">${w.summary}</p>
  <div class="proj-meta">
    <div><span>العميل</span><b>${w.client}</b></div>
    <div><span>النطاق</span><b>${w.scope}</b></div>
    <div><span>السنة</span><b>${w.year}</b></div>
    <div><span>الحالة</span><b>اتسلّم</b></div>
  </div>
</div></section>
<div class="wrap"><div class="proj-cover"><img src="assets/img/${w.img}" alt="${w.title}"></div></div>
<section class="proj-body wrap">
  <div><h2>الفكرة</h2><p style="color:var(--muted);font-size:14px">${w.scope}</p></div>
  <div>
    ${w.story.map(p => `<p style="font-size:clamp(16px,1.5vw,19px);line-height:1.85">${p}</p>`).join('')}
    ${w.quote ? `<div class="pull">${w.quote}</div>` : ''}
    ${w.blocks.map(b => `<div class="block"><h2>${b.h}</h2>${b.p.map(p => `<p style="color:var(--muted)">${p}</p>`).join('')}</div>`).join('')}
  </div>
</section>
${w.gallery.length > 1 ? `<section class="wrap" style="padding-bottom:40px"><div class="gallery">${w.gallery.map(g => `<img src="assets/img/${g}" alt="${w.title}">`).join('')}</div></section>` : ''}
<div class="wrap"><a class="next" href="project-${nx.slug}.html"><span>المشروع اللي بعده</span><h3>${nx.title}</h3></a></div>
</main>
${footer()}`);
}

writeFileSync('services.html', `${head('الخدمات — BODO®', 'هوية وبراندنج، محتوى سوشيال، فيديو وموشن، تصوير، حملات، وتصميم ويب.')}
${nav('services.html')}
<main>
<section class="page-head"><div class="wrap">
  <span class="mono">الخدمات</span>
  <h1>اللي بنعمله<br>بالظبط</h1>
  <p>بنشتغل بنظام ثابت: اتجاه واحد، تنفيذ كامل، وتسليم بملفات مفتوحة. مفيش مفاجآت في الفاتورة ولا في المواعيد.</p>
</div></section>
<section class="section" style="padding-top:0"><div class="wrap">
  ${DATA.services.map(s => `<div class="svc-block" id="${s.slug}">
    <div><span class="svc-block__n">${s.n}</span><h2>${s.title}</h2><p>${s.short}</p></div>
    <div><ul>${s.items.map(i => `<li>${i}</li>`).join('')}</ul><a class="btn btn--ghost" href="contact.html?service=${s.slug}">اطلب عرض سعر</a></div>
  </div>`).join('')}
</div></section>
<section class="section" style="border-top:1px solid var(--line)"><div class="wrap">
  <div class="section-head"><h2>طريقة الشغل</h2><span class="mono">4 خطوات</span></div>
  <div class="caps">${DATA.process.map(p => `<div class="cap"><span class="cap__n">${p.n}</span><div><h3>${p.title}</h3><p>${p.text}</p></div></div>`).join('')}</div>
</div></section>
<section class="cta"><div class="wrap"><h2>قولنا على<br>المشروع</h2><a class="btn" href="contact.html">ابعت البريف</a></div></section>
</main>
${footer()}`);

writeFileSync('about.html', `${head('الوكالة — BODO®', 'BODO® وكالة تصميم وميديا في القاهرة: هوية، محتوى، فيديو، وتصوير.')}
${nav('about.html')}
<main>
<section class="page-head"><div class="wrap">
  <span class="mono">الوكالة</span>
  <h1>صغيرة<br>عن قصد</h1>
  <p>BODO® وكالة تصميم وميديا في القاهرة. شغلها بيبدأ من فكرة واحدة واضحة، وبيخلص بملفات حد تاني يقدر يكمل بيها.</p>
</div></section>
<section class="statement" style="border-top:0">
  <div class="wrap statement__grid">
    <p>بنشتغل مع عدد قليل من العملاء في نفس الوقت. <span class="red">ده مش شعار تسويقي</span> — ده اللي بيخلينا نسلم في الميعاد.</p>
    <div class="statement__meta">
      <div><b>131</b><span>عمل منشور</span></div>
      <div><b>6</b><span>تخصصات</span></div>
      <div><b>2</b><span>مراجعات لكل مشروع</span></div>
    </div>
  </div>
</section>
<section class="section" style="border-top:1px solid var(--line)"><div class="wrap">
  <div class="section-head"><h2>إزاي بنشتغل</h2><span class="mono">Process</span></div>
  <div class="caps">${DATA.process.map(p => `<div class="cap"><span class="cap__n">${p.n}</span><div><h3>${p.title}</h3><p>${p.text}</p></div></div>`).join('')}</div>
</div></section>
<section class="section" style="border-top:1px solid var(--line)"><div class="wrap band">
  <figure><img src="assets/img/obsissive.jpg" alt="شغل الوكالة"></figure>
  <figure><img src="assets/img/print-beast.jpg" alt="طبعة"></figure>
</div></section>
<section class="cta"><div class="wrap"><h2>تحب تشتغل<br>معانا؟</h2><a class="btn" href="contact.html">كلمنا</a></div></section>
</main>
${footer()}`);

writeFileSync('contact.html', `${head('تواصل — BODO®', 'ابدأ مشروع مع BODO®. بنرد في خلال 48 ساعة.')}
${nav('contact.html')}
<main>
<section class="page-head"><div class="wrap">
  <span class="mono">تواصل</span>
  <h1>ابعت<br>البريف</h1>
  <p>اكتب فكرة المشروع في سطرين، والميزانية التقريبية، والميعاد. هنرد في خلال 48 ساعة.</p>
</div></section>
<section class="section" style="padding-top:0"><div class="wrap contact-grid">
  <form class="form" id="contact-form" novalidate>
    <div class="form-row">
      <div class="field"><label for="name">الاسم</label><input id="name" name="name" type="text" required></div>
      <div class="field"><label for="contact">إيميل أو موبايل</label><input id="contact" name="contact" type="text" required></div>
    </div>
    <div class="form-row">
      <div class="field"><label for="type">نوع الشغل</label><select id="type" name="type">
        ${DATA.services.map(s => `<option value="${s.slug}">${s.title}</option>`).join('')}
        <option value="other">حاجة تانية</option>
      </select></div>
      <div class="field"><label for="budget">الميزانية</label><select id="budget" name="budget">
        <option value="under10">أقل من 10,000 ج.م</option><option value="10-25">10,000 – 25,000 ج.م</option>
        <option value="25-50">25,000 – 50,000 ج.م</option><option value="50plus">أكثر من 50,000 ج.م</option>
        <option value="unknown">لسه مش محدد</option>
      </select></div>
    </div>
    <div class="field"><label for="message">عن المشروع</label><textarea id="message" name="message" required placeholder="الفكرة، المقاس، والميعاد."></textarea></div>
    <button class="btn btn--solid" type="submit" style="justify-content:center">ابعت الطلب</button>
    <div class="form-status" role="status" aria-live="polite"></div>
  </form>
  <div>
    <div class="info-line"><span>إيميل</span><a href="mailto:${CONFIG.email}" dir="ltr">${CONFIG.email}</a></div>
    ${CONFIG.whatsapp ? `<div class="info-line"><span>واتساب</span><a href="https://wa.me/${CONFIG.whatsapp}" target="_blank" rel="noopener" dir="ltr">+${CONFIG.whatsapp}</a></div>` : ''}
    <div class="info-line"><span>المكان</span><b>${CONFIG.location}</b></div>
    ${CONFIG.social.instagram ? `<div class="info-line"><span>إنستجرام</span><a href="${CONFIG.social.instagram}" target="_blank" rel="noopener" dir="ltr">@bodoillustration</a></div>` : ''}
    <div class="info-line"><span>المتجر</span><a href="${CONFIG.store}" target="_blank" rel="noopener" dir="ltr">bodoillustration.com ↗</a></div>
    <div class="info-line"><span>الرد</span><b>48 ساعة</b></div>
  </div>
</div></section>
</main>
${footer()}`);

console.log('built pages:', 5 + DATA.works.length);
