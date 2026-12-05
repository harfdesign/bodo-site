-- ============================================================
-- BODO Illustration — Supabase schema
-- شغّله مرة واحدة من Supabase → SQL Editor
-- ============================================================

create extension if not exists "pgcrypto";

-- ---------- الأعمال ----------
create table if not exists public.projects (
  id          uuid primary key default gen_random_uuid(),
  slug        text unique not null,
  title       text not null,
  type        text default 'أصول',          -- أصول / طبعات / ميرش / بطاقات
  cat         text default 'originals',     -- originals | prints | merch | cards
  year        text,
  medium      text,
  size        text,
  price       text,
  img         text,                          -- مسار الصورة أو رابط
  gallery     text[] default '{}',
  summary     text,
  story       text[] default '{}',
  quote       text,
  buy_url     text,
  featured    boolean default false,
  published   boolean default true,
  sort        int default 100,
  created_at  timestamptz default now()
);

-- ---------- الخدمات ----------
create table if not exists public.services (
  id        uuid primary key default gen_random_uuid(),
  slug      text unique not null,
  n         text,
  title     text not null,
  short     text,
  items     text[] default '{}',
  published boolean default true,
  sort      int default 100
);

-- ---------- رسايل الفورم ----------
create table if not exists public.messages (
  id           uuid primary key default gen_random_uuid(),
  name         text not null,
  contact      text not null,
  project_type text,
  budget       text,
  message      text,
  read         boolean default false,
  created_at   timestamptz default now()
);

-- ---------- الإعدادات ----------
create table if not exists public.settings (
  key   text primary key,
  value jsonb
);

-- ============================================================
-- Row Level Security
-- ============================================================
alter table public.projects enable row level security;
alter table public.services enable row level security;
alter table public.messages enable row level security;
alter table public.settings enable row level security;

-- الزوار: يقرأوا المنشور بس
drop policy if exists "public read projects" on public.projects;
create policy "public read projects" on public.projects
  for select using (published = true);

drop policy if exists "public read services" on public.services;
create policy "public read services" on public.services
  for select using (published = true);

-- الزوار: يبعتوا رسالة بس، ومش يقرأوها
drop policy if exists "public insert messages" on public.messages;
create policy "public insert messages" on public.messages
  for insert with check (true);

-- صاحب الحساب (المسجل دخول): كل حاجة
drop policy if exists "owner all projects" on public.projects;
create policy "owner all projects" on public.projects
  for all to authenticated using (true) with check (true);

drop policy if exists "owner all services" on public.services;
create policy "owner all services" on public.services
  for all to authenticated using (true) with check (true);

drop policy if exists "owner read messages" on public.messages;
create policy "owner read messages" on public.messages
  for select to authenticated using (true);

drop policy if exists "owner update messages" on public.messages;
create policy "owner update messages" on public.messages
  for update to authenticated using (true) with check (true);

drop policy if exists "owner all settings" on public.settings;
create policy "owner all settings" on public.settings
  for all to authenticated using (true) with check (true);

-- ============================================================
-- بيانات أولية (نفس اللي في الموقع)
-- ============================================================
insert into public.projects (slug,title,type,cat,year,medium,size,price,img,summary,buy_url,featured,published,sort)
values
 ('seven-souls','Seven Souls','أصول','originals','2025','أكريليك على كانفاس','100 × 70 سم','60,000 ج.م','assets/img/seven-souls.jpg','سبع أرواح بتقف حوالين رجل واحد.','https://bodoillustration.com/products/artwork-intitled-chains-copy',true,true,1),
 ('friends','Friends','أصول','originals','2025','أكريليك على كانفاس','90 × 70 سم','30,000 ج.م','assets/img/friends.jpg','مجموعة وشوش في مساحة واحدة.','https://bodoillustration.com/products/seven-souls-copy-1',true,true,2),
 ('obsissive','Obsissive','أصول','originals','2024','أكريليك على كانفاس','80 × 60 سم','20,000 ج.م','assets/img/obsissive.jpg','تكرار وش واحد لحد ما يبقى مش وش.','https://bodoillustration.com/products/seven-souls-copy',true,true,3),
 ('salty','Salty','أصول','originals','2024','أكريليك على كانفاس','70 × 50 سم','15,000 ج.م','assets/img/salty.jpg','وش مضايق مرسوم بضربة واحدة.','https://bodoillustration.com/products/obsissive-copy',false,true,4),
 ('prints','طبعات فنية','طبعات','prints','2024–2025','طباعة أرشيفية على ورق 250 جم','مقاسات متعددة','من 150 ج.م','assets/img/print-angel.jpg','أكثر من 100 رسمة اتحولت لطبعات أرشيفية.','https://bodoillustration.com/collections/illustration-printings',true,true,5),
 ('inktober','Inktober','طبعات','prints','2023–2025','حبر على ورق','21 × 29.7 سم','من 150 ج.م','assets/img/print-moon.jpg','تحدي الحبر السنوي.','https://bodoillustration.com/collections/inktober-prints',false,true,6),
 ('merch','كبسولة ملابس','ميرش','merch','2025','قطن ثقيل + طباعة','M–XXL','من 600 ج.م','assets/img/hoodie.jpg','هودي وتيشيرت برسومات من اللوحات.','https://bodoillustration.com/collections/clothes',false,true,7),
 ('cards','بطاقات مفاجأة','بطاقات','cards','2025','6 بطاقات في علبة','10 × 7 سم','200 ج.م','assets/img/cards.jpg','الإصدار الأول: 6 بطاقات.','https://bodoillustration.com/products/mystery-card-pack-bodo-illustration-1st-edition-6-cards',false,true,8)
on conflict (slug) do nothing;

insert into public.services (slug,n,title,short,published,sort) values
 ('brand','01','رسم للبراندات','شخصيات وأيقونات ورسومات للحملات.',true,1),
 ('editorial','02','أغلفة وكتب','أغلفة كتب ومجلات ورسومات داخلية.',true,2),
 ('portrait','03','بورتريه مخصص','بورتريه بالحبر أو الأكريليك.',true,3),
 ('mural','04','جداريات','رسم على حيطة من الموك أب للتنفيذ.',true,4),
 ('merch','05','كبسولات ميرش','رسومات تتحول لتيشيرت وهودي.',true,5),
 ('identity','06','هوية مرسومة','هوية أساسها الرسم.',true,6)
on conflict (slug) do nothing;
