import { CONFIG } from './config.js';
import { DATA } from './data.js';
import { sendMessage, isLive } from './api.js';

/* ---------- تنقّل ---------- */
function initNav() {
  const here = location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav a, .mobile-menu a').forEach(a => {
    const href = a.getAttribute('href') || '';
    if (href === here) a.setAttribute('aria-current', 'page');
  });
  const burger = document.querySelector('.burger');
  const menu = document.querySelector('.mobile-menu');
  if (burger && menu) {
    burger.addEventListener('click', () => menu.classList.add('is-open'));
    menu.querySelector('button')?.addEventListener('click', () => menu.classList.remove('is-open'));
    menu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => menu.classList.remove('is-open')));
  }
}

/* ---------- ظهور مع الاسكرول ---------- */
function initReveal() {
  const els = document.querySelectorAll('.reveal');
  if (!('IntersectionObserver' in window)) { els.forEach(e => e.classList.add('is-in')); return; }
  const io = new IntersectionObserver((entries) => {
    entries.forEach(en => { if (en.isIntersecting) { en.target.classList.add('is-in'); io.unobserve(en.target); } });
  }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
  els.forEach(e => io.observe(e));
  setTimeout(() => { els.forEach(e => e.classList.add('is-in')); }, 2500);
  // احتياطي: أي عنصر ظاهر في الشاشة دلوقتي يظهر حتى لو الـ observer اتأخر
  setTimeout(() => {
    els.forEach(e => {
      const r = e.getBoundingClientRect();
      if (r.top < window.innerHeight && r.bottom > 0) e.classList.add('is-in');
    });
  }, 900);
}

/* ---------- فلاتر صفحة الأعمال ---------- */
function initFilters() {
  const bar = document.querySelector('[data-filters]');
  if (!bar) return;
  const cards = [...document.querySelectorAll('[data-cat]')];
  bar.addEventListener('click', (e) => {
    const btn = e.target.closest('button[data-filter]');
    if (!btn) return;
    const f = btn.dataset.filter;
    bar.querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', String(b === btn)));
    cards.forEach(c => { c.style.display = (f === 'all' || c.dataset.cat === f) ? '' : 'none'; });
  });
}

/* ---------- الماركي ---------- */
function initMarquee() {
  const track = document.querySelector('.marquee__track');
  if (!track) return;
  track.innerHTML = track.innerHTML + track.innerHTML;
}

/* ---------- فورم التواصل ---------- */
function initForm() {
  const form = document.querySelector('#contact-form');
  if (!form) return;
  const status = form.querySelector('.form-status');
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const fd = new FormData(form);
    const payload = {
      name: (fd.get('name') || '').toString().trim(),
      contact: (fd.get('contact') || '').toString().trim(),
      project_type: (fd.get('type') || '').toString(),
      budget: (fd.get('budget') || '').toString(),
      message: (fd.get('message') || '').toString().trim()
    };
    if (!payload.name || !payload.contact || !payload.message) {
      status.dataset.state = 'err';
      status.textContent = 'محتاج الاسم ووسيلة تواصل والرسالة.';
      return;
    }
    const btn = form.querySelector('button[type=submit]');
    btn.disabled = true; btn.dataset.label = btn.textContent; btn.textContent = 'بتبعت…';
    try {
      if (!isLive()) {
        const body = encodeURIComponent(`الاسم: ${payload.name}\nالتواصل: ${payload.contact}\nنوع الشغل: ${payload.project_type}\nالميزانية: ${payload.budget}\n\n${payload.message}`);
        const wa = CONFIG.whatsapp ? `https://wa.me/${CONFIG.whatsapp}?text=${body}` : `mailto:${CONFIG.email}?subject=${encodeURIComponent('طلب شغل — بودو')}&body=${body}`;
        window.open(wa, '_blank', 'noopener');
        status.dataset.state = 'ok';
        status.textContent = 'فتحنا لك واتساب برسالتك جاهزة. لو مفتحش، ابعت على ' + (CONFIG.email || 'الإيميل اللي في الفوتر') + '.';
      } else {
        await sendMessage(payload);
        status.dataset.state = 'ok';
        status.textContent = 'وصلتنا. هنرد عليك في خلال 48 ساعة.';
        form.reset();
      }
    } catch (err) {
      status.dataset.state = 'err';
      status.textContent = 'حصلت مشكلة في الإرسال. جرب تاني أو ابعت على ' + CONFIG.email + '.';
    } finally {
      btn.disabled = false; btn.textContent = btn.dataset.label || 'ابعت';
    }
  });
}

/* ---------- السنة في الفوتر ---------- */
function initYear() {
  document.querySelectorAll('[data-year]').forEach(el => { el.textContent = new Date().getFullYear(); });
}

/* ---------- لو المشروع متوصل بـ Supabase، حدّث كروت الأعمال ---------- */
async function syncProjects() {
  if (!isLive()) return;
  try {
    const { fetchProjects } = await import('./api.js');
    const rows = await fetchProjects();
    if (!rows || !rows.length) return;
    window.dispatchEvent(new CustomEvent('harf:projects', { detail: rows }));
  } catch (e) { /* fallback للمحتوى المحلي */ }
}

function boot(){
  try { initNav(); initReveal(); initFilters(); initMarquee(); initForm(); initYear(); syncProjects(); }
  catch (e) { console.error('boot failed', e); document.querySelectorAll('.reveal').forEach(el => el.classList.add('is-in')); }
}
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
else boot();
