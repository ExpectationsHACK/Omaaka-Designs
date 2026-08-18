-- OMAAKA — Supabase schema
-- Run this once in your Supabase project's SQL Editor (Project > SQL Editor > New query).
-- Safe to re-run: uses "if not exists" / "on conflict do nothing" where practical.

-- =========================================================
-- PROFILES (extends auth.users)
-- =========================================================
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  email text,
  full_name text,
  is_admin boolean not null default false,
  created_at timestamptz not null default now()
);

-- Auto-create a profile row whenever someone signs up
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer set search_path = public
as $$
begin
  insert into public.profiles (id, email, full_name)
  values (new.id, new.email, new.raw_user_meta_data->>'full_name')
  on conflict (id) do nothing;
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- security-definer helper so RLS policies can check admin status
-- without recursing into profiles' own RLS
create or replace function public.is_admin(uid uuid)
returns boolean
language sql
security definer set search_path = public
stable
as $$
  select coalesce((select is_admin from public.profiles where id = uid), false);
$$;

-- prevent non-admins from granting themselves admin via a profile update.
-- auth.uid() is null when the statement isn't running through PostgREST with
-- a user JWT (e.g. the Supabase SQL Editor, or a service-role/migration
-- context) — that's already the highest trust level, so only block the case
-- where an authenticated, non-admin app user is doing the update.
create or replace function public.protect_is_admin()
returns trigger
language plpgsql
security definer set search_path = public
as $$
begin
  if auth.uid() is not null and not public.is_admin(auth.uid()) then
    new.is_admin := old.is_admin;
  end if;
  return new;
end;
$$;

drop trigger if exists protect_is_admin_trigger on public.profiles;
create trigger protect_is_admin_trigger
  before update on public.profiles
  for each row execute function public.protect_is_admin();

-- =========================================================
-- PRODUCTS + INVENTORY
-- =========================================================
create table if not exists public.products (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  slug text not null unique,
  category text not null,
  color text not null default '',
  price numeric(10,2) not null,
  compare_at_price numeric(10,2),
  badge text,
  description text not null default '',
  details text[] not null default '{}',
  image_url text,
  image2_url text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.product_sizes (
  id uuid primary key default gen_random_uuid(),
  product_id uuid not null references public.products(id) on delete cascade,
  size text not null,
  stock integer not null default 0,
  unique (product_id, size)
);

create or replace function public.set_updated_at()
returns trigger language plpgsql as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists products_set_updated_at on public.products;
create trigger products_set_updated_at
  before update on public.products
  for each row execute function public.set_updated_at();

-- =========================================================
-- BLOG
-- =========================================================
create table if not exists public.blog_posts (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  slug text not null unique,
  excerpt text not null default '',
  content text not null default '',
  cover_image_url text,
  author text not null default 'OMAAKA Studio',
  published boolean not null default false,
  published_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

drop trigger if exists blog_posts_set_updated_at on public.blog_posts;
create trigger blog_posts_set_updated_at
  before update on public.blog_posts
  for each row execute function public.set_updated_at();

-- =========================================================
-- ORDERS
-- =========================================================
create table if not exists public.orders (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  status text not null default 'pending',
  contact_email text not null,
  shipping_address jsonb not null,
  subtotal numeric(10,2) not null,
  shipping numeric(10,2) not null default 0,
  total numeric(10,2) not null,
  created_at timestamptz not null default now()
);

create table if not exists public.order_items (
  id uuid primary key default gen_random_uuid(),
  order_id uuid not null references public.orders(id) on delete cascade,
  product_id uuid references public.products(id) on delete set null,
  product_name text not null,
  size text not null,
  price numeric(10,2) not null,
  qty integer not null
);

-- =========================================================
-- ROW LEVEL SECURITY
-- =========================================================
alter table public.profiles enable row level security;
alter table public.products enable row level security;
alter table public.product_sizes enable row level security;
alter table public.blog_posts enable row level security;
alter table public.orders enable row level security;
alter table public.order_items enable row level security;

-- profiles
drop policy if exists "profiles_select" on public.profiles;
create policy "profiles_select" on public.profiles
  for select using (auth.uid() = id or public.is_admin(auth.uid()));

drop policy if exists "profiles_update" on public.profiles;
create policy "profiles_update" on public.profiles
  for update using (auth.uid() = id or public.is_admin(auth.uid()));

-- products: public read, admin write
drop policy if exists "products_select" on public.products;
create policy "products_select" on public.products for select using (true);
drop policy if exists "products_insert" on public.products;
create policy "products_insert" on public.products for insert with check (public.is_admin(auth.uid()));
drop policy if exists "products_update" on public.products;
create policy "products_update" on public.products for update using (public.is_admin(auth.uid()));
drop policy if exists "products_delete" on public.products;
create policy "products_delete" on public.products for delete using (public.is_admin(auth.uid()));

-- product_sizes: public read, admin write
drop policy if exists "product_sizes_select" on public.product_sizes;
create policy "product_sizes_select" on public.product_sizes for select using (true);
drop policy if exists "product_sizes_insert" on public.product_sizes;
create policy "product_sizes_insert" on public.product_sizes for insert with check (public.is_admin(auth.uid()));
drop policy if exists "product_sizes_update" on public.product_sizes;
create policy "product_sizes_update" on public.product_sizes for update using (public.is_admin(auth.uid()));
drop policy if exists "product_sizes_delete" on public.product_sizes;
create policy "product_sizes_delete" on public.product_sizes for delete using (public.is_admin(auth.uid()));

-- blog_posts: public read of published, admin sees/writes everything
drop policy if exists "blog_posts_select" on public.blog_posts;
create policy "blog_posts_select" on public.blog_posts
  for select using (published = true or public.is_admin(auth.uid()));
drop policy if exists "blog_posts_insert" on public.blog_posts;
create policy "blog_posts_insert" on public.blog_posts for insert with check (public.is_admin(auth.uid()));
drop policy if exists "blog_posts_update" on public.blog_posts;
create policy "blog_posts_update" on public.blog_posts for update using (public.is_admin(auth.uid()));
drop policy if exists "blog_posts_delete" on public.blog_posts;
create policy "blog_posts_delete" on public.blog_posts for delete using (public.is_admin(auth.uid()));

-- orders: owner + admin read, owner creates, admin updates (status)
drop policy if exists "orders_select" on public.orders;
create policy "orders_select" on public.orders
  for select using (auth.uid() = user_id or public.is_admin(auth.uid()));
drop policy if exists "orders_insert" on public.orders;
create policy "orders_insert" on public.orders
  for insert with check (auth.uid() = user_id);
drop policy if exists "orders_update" on public.orders;
create policy "orders_update" on public.orders
  for update using (public.is_admin(auth.uid()));

-- order_items: visibility/insert follows the parent order
drop policy if exists "order_items_select" on public.order_items;
create policy "order_items_select" on public.order_items
  for select using (
    exists (
      select 1 from public.orders o
      where o.id = order_items.order_id
        and (o.user_id = auth.uid() or public.is_admin(auth.uid()))
    )
  );
drop policy if exists "order_items_insert" on public.order_items;
create policy "order_items_insert" on public.order_items
  for insert with check (
    exists (
      select 1 from public.orders o
      where o.id = order_items.order_id
        and o.user_id = auth.uid()
    )
  );

-- =========================================================
-- STORAGE (product + blog images)
-- =========================================================
insert into storage.buckets (id, name, public)
  values ('product-images', 'product-images', true)
  on conflict (id) do nothing;

insert into storage.buckets (id, name, public)
  values ('blog-images', 'blog-images', true)
  on conflict (id) do nothing;

drop policy if exists "product_images_public_read" on storage.objects;
create policy "product_images_public_read" on storage.objects
  for select using (bucket_id = 'product-images');
drop policy if exists "product_images_admin_write" on storage.objects;
create policy "product_images_admin_write" on storage.objects
  for insert with check (bucket_id = 'product-images' and public.is_admin(auth.uid()));
drop policy if exists "product_images_admin_update" on storage.objects;
create policy "product_images_admin_update" on storage.objects
  for update using (bucket_id = 'product-images' and public.is_admin(auth.uid()));
drop policy if exists "product_images_admin_delete" on storage.objects;
create policy "product_images_admin_delete" on storage.objects
  for delete using (bucket_id = 'product-images' and public.is_admin(auth.uid()));

drop policy if exists "blog_images_public_read" on storage.objects;
create policy "blog_images_public_read" on storage.objects
  for select using (bucket_id = 'blog-images');
drop policy if exists "blog_images_admin_write" on storage.objects;
create policy "blog_images_admin_write" on storage.objects
  for insert with check (bucket_id = 'blog-images' and public.is_admin(auth.uid()));
drop policy if exists "blog_images_admin_update" on storage.objects;
create policy "blog_images_admin_update" on storage.objects
  for update using (bucket_id = 'blog-images' and public.is_admin(auth.uid()));
drop policy if exists "blog_images_admin_delete" on storage.objects;
create policy "blog_images_admin_delete" on storage.objects
  for delete using (bucket_id = 'blog-images' and public.is_admin(auth.uid()));
