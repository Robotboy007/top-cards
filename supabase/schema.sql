-- ============================================================
-- Top's Cards — ตารางโปรไฟล์ผู้ใช้
-- วิธีใช้: Supabase Dashboard → SQL Editor → New query → วางทั้งไฟล์ → Run
-- ============================================================

-- 1) ตาราง profiles (1 แถวต่อผู้ใช้ 1 คน เชื่อมกับ auth.users)
create table if not exists public.profiles (
  id         uuid primary key references auth.users (id) on delete cascade,
  username   text unique check (char_length(username) between 3 and 30),
  created_at timestamptz not null default now()
);

-- 2) เปิด Row Level Security: แต่ละคนดู/แก้ได้เฉพาะโปรไฟล์ตัวเอง
alter table public.profiles enable row level security;

drop policy if exists "profiles: read own" on public.profiles;
create policy "profiles: read own" on public.profiles
  for select using (auth.uid() = id);

drop policy if exists "profiles: update own" on public.profiles;
create policy "profiles: update own" on public.profiles
  for update using (auth.uid() = id) with check (auth.uid() = id);

-- 3) สร้างโปรไฟล์อัตโนมัติเมื่อมีคนสมัครสมาชิก
--    (ดึง username จากข้อมูลที่หน้า register.html ส่งมา)
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer set search_path = ''
as $$
begin
  insert into public.profiles (id, username)
  values (new.id, new.raw_user_meta_data ->> 'username')
  on conflict (username) do nothing;  -- ชื่อซ้ำ: ไม่ทำให้การสมัครล้มเหลว
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();
