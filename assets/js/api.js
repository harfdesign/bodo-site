import { CONFIG } from './config.js';

export const isLive = () => Boolean(CONFIG.supabaseUrl && CONFIG.supabaseAnonKey);

const base = () => CONFIG.supabaseUrl.replace(/\/$/, '');
const headers = (token) => ({
  'apikey': CONFIG.supabaseAnonKey,
  'Authorization': `Bearer ${token || CONFIG.supabaseAnonKey}`,
  'Content-Type': 'application/json'
});

/* ---------- عام: قراءة الأعمال المنشورة ---------- */
export async function fetchProjects() {
  if (!isLive()) return null;
  const r = await fetch(`${base()}/rest/v1/projects?select=*&published=eq.true&order=sort.asc`, { headers: headers() });
  if (!r.ok) throw new Error('fetch failed ' + r.status);
  return r.json();
}

/* ---------- عام: إرسال رسالة من الفورم ---------- */
export async function sendMessage(payload) {
  if (!isLive()) return { offline: true };
  const r = await fetch(`${base()}/rest/v1/messages`, {
    method: 'POST',
    headers: { ...headers(), 'Prefer': 'return=minimal' },
    body: JSON.stringify(payload)
  });
  if (!r.ok) throw new Error('send failed ' + r.status);
  return { ok: true };
}

/* ---------- لوحة التحكم ---------- */
export async function signIn(email, password) {
  const r = await fetch(`${base()}/auth/v1/token?grant_type=password`, {
    method: 'POST',
    headers: { 'apikey': CONFIG.supabaseAnonKey, 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password })
  });
  const j = await r.json();
  if (!r.ok) throw new Error(j.error_description || j.msg || 'login failed');
  return j; // { access_token, user, ... }
}

export async function listMessages(token) {
  const r = await fetch(`${base()}/rest/v1/messages?select=*&order=created_at.desc&limit=100`, { headers: headers(token) });
  if (!r.ok) throw new Error('load failed ' + r.status);
  return r.json();
}

export async function saveProject(token, project) {
  const r = await fetch(`${base()}/rest/v1/projects`, {
    method: 'POST',
    headers: { ...headers(token), 'Prefer': 'resolution=merge-duplicates,return=minimal' },
    body: JSON.stringify(project)
  });
  if (!r.ok) throw new Error('save failed ' + r.status);
  return true;
}
