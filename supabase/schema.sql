-- Ready, Set, Grow! database schema for Supabase.
-- Run this once in the Supabase dashboard: SQL Editor > New query > paste > Run.
--
-- Plants are shared: each plant is stored once in `plants`, and `forest_plants`
-- links it to every forest it appears in.
--
-- SECURITY: by design, anyone with the project URL and public (anon) key can read,
-- add, change and delete all data, with no login. Take backups (Database > Backups,
-- or export the tables) because any visitor can delete everything.
--
-- If you ran an earlier version of this file, also run:
--   alter table public.plants add column if not exists image_checked boolean not null default false;

create table public.forests (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  location text not null default '',
  description text not null default '',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.plants (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  scientific_name text not null default '',
  family text not null default '',
  description text not null default '',
  image_url text not null default '',
  image_checked boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- The same scientific name can only exist once, so a plant is never duplicated across forests.
create unique index plants_scientific_name_key
  on public.plants (lower(scientific_name))
  where scientific_name <> '';

create table public.forest_plants (
  forest_id uuid not null references public.forests (id) on delete cascade,
  plant_id uuid not null references public.plants (id) on delete cascade,
  primary key (forest_id, plant_id)
);

create index forest_plants_plant_id_idx on public.forest_plants (plant_id);

-- Keep updated_at current.
create function public.set_updated_at() returns trigger
language plpgsql as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

create trigger forests_set_updated_at before update on public.forests
  for each row execute function public.set_updated_at();
create trigger plants_set_updated_at before update on public.plants
  for each row execute function public.set_updated_at();

-- A plant that no forest uses any more is deleted (matches the app's behavior).
create function public.delete_unused_plant() returns trigger
language plpgsql as $$
begin
  delete from public.plants p
  where p.id = old.plant_id
    and not exists (select 1 from public.forest_plants fp where fp.plant_id = p.id);
  return null;
end;
$$;

create trigger forest_plants_delete_unused after delete on public.forest_plants
  for each row execute function public.delete_unused_plant();

-- Open access: anyone can read and edit, no login required.
alter table public.forests enable row level security;
alter table public.plants enable row level security;
alter table public.forest_plants enable row level security;

grant select, insert, update, delete on public.forests, public.plants, public.forest_plants
  to anon, authenticated;

create policy "Anyone can read forests" on public.forests for select to anon, authenticated using (true);
create policy "Anyone can add forests" on public.forests for insert to anon, authenticated with check (true);
create policy "Anyone can edit forests" on public.forests for update to anon, authenticated using (true) with check (true);
create policy "Anyone can delete forests" on public.forests for delete to anon, authenticated using (true);

create policy "Anyone can read plants" on public.plants for select to anon, authenticated using (true);
create policy "Anyone can add plants" on public.plants for insert to anon, authenticated with check (true);
create policy "Anyone can edit plants" on public.plants for update to anon, authenticated using (true) with check (true);
create policy "Anyone can delete plants" on public.plants for delete to anon, authenticated using (true);

create policy "Anyone can read forest plants" on public.forest_plants for select to anon, authenticated using (true);
create policy "Anyone can add forest plants" on public.forest_plants for insert to anon, authenticated with check (true);
create policy "Anyone can edit forest plants" on public.forest_plants for update to anon, authenticated using (true) with check (true);
create policy "Anyone can delete forest plants" on public.forest_plants for delete to anon, authenticated using (true);

-- Public image bucket for uploaded plant photos (images only, up to 1 MB each).
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('plant-images', 'plant-images', true, 1048576, array['image/jpeg', 'image/png', 'image/webp'])
on conflict (id) do nothing;

create policy "Anyone can view plant images" on storage.objects
  for select to anon, authenticated using (bucket_id = 'plant-images');
create policy "Anyone can upload plant images" on storage.objects
  for insert to anon, authenticated with check (bucket_id = 'plant-images');
create policy "Anyone can replace plant images" on storage.objects
  for update to anon, authenticated using (bucket_id = 'plant-images') with check (bucket_id = 'plant-images');
create policy "Anyone can delete plant images" on storage.objects
  for delete to anon, authenticated using (bucket_id = 'plant-images');
