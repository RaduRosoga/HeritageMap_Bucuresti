-- HeritageMap Bucuresti - Supabase schema and seed data

create extension if not exists pgcrypto;

do $$
begin
  if not exists (select 1 from pg_type where typname = 'objective_status') then
    create type public.objective_status as enum ('approved', 'pending', 'rejected');
  end if;

  if not exists (select 1 from pg_type where typname = 'user_role') then
    create type public.user_role as enum ('user', 'admin');
  end if;
end $$;

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  email text not null,
  full_name text,
  role public.user_role not null default 'user',
  created_at timestamptz not null default now()
);

create table if not exists public.heritage_objectives (
  id uuid primary key default gen_random_uuid(),
  title text not null check (char_length(title) between 3 and 140),
  description text not null check (char_length(description) between 20 and 1600),
  recommendations text,
  category text not null,
  address text not null,
  latitude double precision not null check (latitude between -90 and 90),
  longitude double precision not null check (longitude between -180 and 180),
  status public.objective_status not null default 'pending',
  created_by uuid references public.profiles(id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.objective_media (
  id uuid primary key default gen_random_uuid(),
  objective_id uuid not null references public.heritage_objectives(id) on delete cascade,
  type text not null check (type in ('image', 'video')),
  url text not null,
  caption text,
  created_by uuid references public.profiles(id) on delete set null,
  created_at timestamptz not null default now()
);

create table if not exists public.objective_contributions (
  id uuid primary key default gen_random_uuid(),
  objective_id uuid not null references public.heritage_objectives(id) on delete cascade,
  user_id uuid references public.profiles(id) on delete set null,
  action text not null default 'submitted',
  note text,
  created_at timestamptz not null default now()
);

create table if not exists public.donations (
  id uuid primary key default gen_random_uuid(),
  donor_name text not null check (char_length(donor_name) between 2 and 120),
  donor_email text,
  amount numeric(10, 2) not null check (amount >= 5),
  currency text not null default 'RON' check (currency = 'RON'),
  purpose text not null,
  message text,
  status text not null default 'simulated' check (status = 'simulated'),
  created_by uuid references public.profiles(id) on delete set null,
  created_at timestamptz not null default now()
);

create or replace function public.touch_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists touch_heritage_objectives_updated_at on public.heritage_objectives;
create trigger touch_heritage_objectives_updated_at
before update on public.heritage_objectives
for each row execute function public.touch_updated_at();

create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.profiles (id, email, full_name, role)
  values (new.id, new.email, new.raw_user_meta_data->>'full_name', 'user')
  on conflict (id) do nothing;
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
after insert on auth.users
for each row execute function public.handle_new_user();

create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1
    from public.profiles
    where id = auth.uid()
      and role = 'admin'
  );
$$;

alter table public.profiles enable row level security;
alter table public.heritage_objectives enable row level security;
alter table public.objective_media enable row level security;
alter table public.objective_contributions enable row level security;
alter table public.donations enable row level security;

drop policy if exists "profiles_select_own_or_admin" on public.profiles;
create policy "profiles_select_own_or_admin"
on public.profiles for select
using (id = auth.uid() or public.is_admin());

drop policy if exists "profiles_insert_own" on public.profiles;
create policy "profiles_insert_own"
on public.profiles for insert
with check (id = auth.uid());

drop policy if exists "profiles_update_admin" on public.profiles;
create policy "profiles_update_admin"
on public.profiles for update
using (public.is_admin())
with check (public.is_admin());

drop policy if exists "objectives_select_public_own_admin" on public.heritage_objectives;
create policy "objectives_select_public_own_admin"
on public.heritage_objectives for select
using (status = 'approved' or created_by = auth.uid() or public.is_admin());

drop policy if exists "objectives_insert_authenticated" on public.heritage_objectives;
create policy "objectives_insert_authenticated"
on public.heritage_objectives for insert
to authenticated
with check (created_by = auth.uid() and status = 'pending');

drop policy if exists "objectives_update_owner_pending_or_admin" on public.heritage_objectives;
create policy "objectives_update_owner_pending_or_admin"
on public.heritage_objectives for update
using ((created_by = auth.uid() and status = 'pending') or public.is_admin())
with check ((created_by = auth.uid() and status = 'pending') or public.is_admin());

drop policy if exists "objectives_delete_admin" on public.heritage_objectives;
create policy "objectives_delete_admin"
on public.heritage_objectives for delete
using (public.is_admin());

drop policy if exists "media_select_public_own_admin" on public.objective_media;
create policy "media_select_public_own_admin"
on public.objective_media for select
using (
  exists (
    select 1 from public.heritage_objectives ho
    where ho.id = objective_id
      and (ho.status = 'approved' or ho.created_by = auth.uid() or public.is_admin())
  )
);

drop policy if exists "media_insert_owner" on public.objective_media;
create policy "media_insert_owner"
on public.objective_media for insert
to authenticated
with check (created_by = auth.uid());

drop policy if exists "media_delete_admin" on public.objective_media;
create policy "media_delete_admin"
on public.objective_media for delete
using (public.is_admin());

drop policy if exists "contributions_select_own_admin" on public.objective_contributions;
create policy "contributions_select_own_admin"
on public.objective_contributions for select
using (user_id = auth.uid() or public.is_admin());

drop policy if exists "contributions_insert_own" on public.objective_contributions;
create policy "contributions_insert_own"
on public.objective_contributions for insert
to authenticated
with check (user_id = auth.uid());

drop policy if exists "donations_insert_public" on public.donations;
create policy "donations_insert_public"
on public.donations for insert
with check (status = 'simulated' and currency = 'RON');

drop policy if exists "donations_select_admin" on public.donations;
create policy "donations_select_admin"
on public.donations for select
using (public.is_admin());

insert into storage.buckets (id, name, public)
values ('objective-media', 'objective-media', true)
on conflict (id) do nothing;

drop policy if exists "objective_media_public_read" on storage.objects;
create policy "objective_media_public_read"
on storage.objects for select
using (bucket_id = 'objective-media');

drop policy if exists "objective_media_authenticated_upload" on storage.objects;
create policy "objective_media_authenticated_upload"
on storage.objects for insert
to authenticated
with check (bucket_id = 'objective-media');

drop policy if exists "objective_media_owner_delete" on storage.objects;
create policy "objective_media_owner_delete"
on storage.objects for delete
to authenticated
using (bucket_id = 'objective-media' and (owner = auth.uid() or public.is_admin()));

insert into public.heritage_objectives
  (id, title, description, recommendations, category, address, latitude, longitude, status)
values
  ('11111111-1111-1111-1111-111111111111', 'Ateneul Roman', 'Sala de concerte emblematica a Bucurestiului, construita in stil neoclasic si asociata vietii culturale romanesti moderne.', 'Viziteaza zona pietonala din jur si consulta programul de concerte.', 'Monument istoric', 'Strada Benjamin Franklin 1-3', 44.441300, 26.097200, 'approved'),
  ('22222222-2222-2222-2222-222222222222', 'Palatul CEC', 'Cladire reprezentativa de patrimoniu de pe Calea Victoriei, cu arhitectura eclectica si cupole spectaculoase.', 'Observa fatada dinspre Calea Victoriei si coreleaza vizita cu traseul Centrului Vechi.', 'Arhitectura urbana', 'Calea Victoriei 13', 44.432400, 26.097900, 'approved'),
  ('33333333-3333-3333-3333-333333333333', 'Manastirea Stavropoleos', 'Ansamblu religios din secolul al XVIII-lea, cunoscut pentru sculptura in piatra, pictura murala si atmosfera de patrimoniu viu.', 'Pastreaza linistea si observa detaliile coloanelor si ale pridvorului.', 'Patrimoniu religios', 'Strada Stavropoleos 4', 44.431800, 26.098500, 'approved'),
  ('44444444-4444-4444-4444-444444444444', 'Curtea Veche', 'Situl arheologic al fostei curti domnesti, unul dintre reperele istorice fundamentale ale Bucurestiului medieval.', 'Consulta programul santierului muzeal si parcurge zona impreuna cu Strada Franceza.', 'Situr arheologic', 'Strada Franceza 25-31', 44.430400, 26.101300, 'approved'),
  ('55555555-5555-5555-5555-555555555555', 'Muzeul National de Istorie a Romaniei', 'Institutie muzeala majora gazduita in fostul Palat al Postelor, cu colectii istorice si arheologice de interes national.', 'Verifica expozitiile temporare si include in traseu Calea Victoriei.', 'Muzeu', 'Calea Victoriei 12', 44.431600, 26.097300, 'approved'),
  ('66666666-6666-6666-6666-666666666666', 'Piata Universitatii', 'Nod urban cu valoare istorica si civica, inconjurat de cladiri reprezentative pentru modernizarea Bucurestiului.', 'Priveste ansamblul urban ca spatiu public, nu doar obiectivele izolate.', 'Zona istorica', 'Piata Universitatii', 44.435500, 26.102400, 'approved')
on conflict (id) do nothing;
