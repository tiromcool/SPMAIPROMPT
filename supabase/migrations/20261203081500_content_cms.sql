create table if not exists public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  display_name text,
  role text not null default 'author'
    check (role in ('owner', 'admin', 'editor', 'author', 'contributor', 'moderator', 'advertising_manager')),
  created_at timestamptz not null default now()
);

create table if not exists public.content_items (
  id uuid primary key default gen_random_uuid(),
  type text not null
    check (type in ('prompts', 'tools', 'agents', 'news', 'discoveries', 'articles')),
  slug text not null check (slug ~ '^[a-z0-9]+(?:-[a-z0-9]+)*$'),
  title text not null check (length(title) between 1 and 180),
  summary text not null default '' check (length(summary) <= 500),
  category text not null default '',
  body text not null default '',
  status text not null default 'draft' check (status in ('draft', 'published')),
  featured boolean not null default false,
  tags text[] not null default '{}',
  created_by uuid references auth.users (id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  published_at timestamptz,
  unique (type, slug)
);

create index if not exists content_items_public_listing
  on public.content_items (type, status, published_at desc);

create or replace function public.is_content_admin()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1
    from public.profiles
    where id = (select auth.uid())
      and role in ('owner', 'admin')
  );
$$;

create or replace function public.is_content_owner()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1
    from public.profiles
    where id = (select auth.uid())
      and role = 'owner'
  );
$$;

create or replace function public.set_content_updated_at()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  new.updated_at = now();
  if new.status = 'published' and old.status <> 'published' then
    new.published_at = now();
  end if;
  return new;
end;
$$;

drop trigger if exists content_items_updated_at on public.content_items;
create trigger content_items_updated_at
before update on public.content_items
for each row execute function public.set_content_updated_at();

alter table public.profiles enable row level security;
alter table public.content_items enable row level security;

drop policy if exists "Profiles visible to owner or self" on public.profiles;
create policy "Profiles visible to owner or self"
  on public.profiles for select to authenticated
  using (id = (select auth.uid()) or (select public.is_content_owner()));

drop policy if exists "Owner manages profiles" on public.profiles;
create policy "Owner manages profiles"
  on public.profiles for all to authenticated
  using ((select public.is_content_owner()))
  with check ((select public.is_content_owner()));

drop policy if exists "Published content is public" on public.content_items;
create policy "Published content is public"
  on public.content_items for select to anon, authenticated
  using (status = 'published');

drop policy if exists "Admins manage content" on public.content_items;
create policy "Admins manage content"
  on public.content_items for all to authenticated
  using ((select public.is_content_admin()))
  with check ((select public.is_content_admin()));

grant select on public.content_items to anon, authenticated;
grant insert, update, delete on public.content_items to authenticated;
grant select on public.profiles to authenticated;
grant update on public.profiles to authenticated;
grant execute on function public.is_content_admin() to anon, authenticated;
grant execute on function public.is_content_owner() to authenticated;
