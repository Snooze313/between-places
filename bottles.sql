begin;
create table public.travel_bottles (
 id uuid primary key default gen_random_uuid(),
 created_at timestamptz not null default now(),
 trip text not null check (trip in ('general','2012','2015.08','2017.07','2017.08','2019.08','2020.04','2020.10','2021.07','2023.01','2023.04','2023.09','2024.06','2024.07','2025.01','2025.03','2025.08','2025.10','2025.10.29','2025.12','2026.01','2026.07','2026.08','2026.10')),
 nickname text not null check (char_length(trim(nickname)) between 1 and 24),
 body text not null check (char_length(trim(body)) between 1 and 600),
 visibility text not null default 'private' check (visibility in ('private','public'))
);
alter table public.travel_bottles enable row level security;
revoke all on public.travel_bottles from public, anon, authenticated;
grant select,insert(trip,nickname,body,visibility) on public.travel_bottles to anon;
create policy read_public on public.travel_bottles for select to anon using (visibility='public');
create policy leave_message on public.travel_bottles for insert to anon with check (visibility in ('private','public'));
create index travel_bottles_recent on public.travel_bottles(trip,created_at desc) where visibility='public';
commit;
