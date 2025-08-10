-- AdSpaces owned by users
create table if not exists public.adspaces (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null references auth.users(id) on delete cascade,
  name text not null,
  url text,
  description text,
  created_at timestamptz not null default now()
);

alter table public.adspaces enable row level security;

-- Anyone authenticated can read adspaces (for discovery)
drop policy if exists "Adspaces are readable by all authenticated" on public.adspaces;
create policy "Adspaces are readable by all authenticated"
on public.adspaces for select
to authenticated
using (true);

-- Owners can insert their own adspaces
drop policy if exists "Users can insert their own adspaces" on public.adspaces;
create policy "Users can insert their own adspaces"
on public.adspaces for insert
to authenticated
with check (auth.uid() = owner_id);

-- Owners can update/delete their own adspaces
drop policy if exists "Owners can modify their adspaces" on public.adspaces;
create policy "Owners can modify their adspaces"
on public.adspaces for update using (auth.uid() = owner_id)
with check (auth.uid() = owner_id);

drop policy if exists "Owners can delete their adspaces" on public.adspaces;
create policy "Owners can delete their adspaces"
on public.adspaces for delete
to authenticated
using (auth.uid() = owner_id);


