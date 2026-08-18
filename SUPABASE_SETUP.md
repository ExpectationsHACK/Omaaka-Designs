# OMAAKA — Supabase Setup

Follow these steps in order. Steps 1–5 take about 10 minutes.

## 1. Create a Supabase project

1. Go to [supabase.com](https://supabase.com) and sign in (or create a free account).
2. Click **New Project**.
3. Pick an organization, name the project (e.g. `omaaka`), set a database password (save it somewhere safe), choose the region closest to you, and click **Create new project**. Wait ~2 minutes for provisioning.

## 2. Run the database schema

1. In your project, open **SQL Editor** in the left sidebar.
2. Click **New query**, paste the entire contents of [`supabase/schema.sql`](supabase/schema.sql) from this repo, and click **Run**.
3. (Optional but recommended for a non-empty storefront) Open another **New query**, paste the entire contents of [`supabase/seed.sql`](supabase/seed.sql), and click **Run**. This adds 15 sample products (priced in Naira) with real inventory numbers and 3 sample blog posts — all easy to edit or delete later from the admin portal.
4. If you seeded data on an older copy of this repo, [`supabase/rebrand_copy.sql`](supabase/rebrand_copy.sql) and [`supabase/naira_pricing.sql`](supabase/naira_pricing.sql) update your existing rows to the current copy/pricing without touching images, stock, or URLs — safe to run any time.

## 3. Get your API keys

1. In your project, go to **Project Settings > API**.
2. Copy the **Project URL**.
3. Copy the **anon public** key.

## 4. Add them to the app

Create a file named `.env.local` in the project root (`C:\Users\User\cloth\.env.local`) — copy `.env.local.example` and fill in your values:

```
NEXT_PUBLIC_SUPABASE_URL=https://your-project-ref.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-public-key
```

Restart the dev server after adding this file (`npm run dev`).

## 5. Create your account and make yourself an admin

1. Run the app and sign up for a normal account at `/signup` using your own email.
2. Back in the Supabase **SQL Editor**, run:
   ```sql
   update public.profiles set is_admin = true where email = 'you@example.com';
   ```
   (replace with the email you signed up with)
3. You can now log in at `/admin/login` with that same account. From there, use **Admin > Users** to promote any other teammate to admin — you won't need to touch SQL again after this one-time bootstrap.

## What's already wired up

- **Auth**: email/password sign up + login via Supabase Auth. Session cookies are refreshed by `proxy.ts` on every request.
- **Storefront**: products, sizes/inventory, and blog posts are read live from the `products`, `product_sizes`, and `blog_posts` tables.
- **Checkout**: requires login; submitting an order writes a row to `orders` + `order_items`. No real payment processor is connected — it's a demo checkout that records real order data.
- **Admin portal** (`/admin`, gated by `is_admin` on your profile):
  - **Products** — create/edit/delete, manage per-size stock.
  - **Blog** — create/edit/delete/publish posts, with image upload.
  - **Orders** — view submitted orders.
  - **Users** — promote/demote admins.
- **Storage**: two public buckets, `product-images` and `blog-images`, with admin-only write access, used by the admin portal's image upload fields.

## Notes on Row Level Security

Every table has RLS enabled. The important guarantees:

- Anyone can read products, in-stock counts, and published blog posts — no login needed.
- Only accounts with `profiles.is_admin = true` can create/edit/delete products, sizes, or blog posts, or view unpublished posts.
- A signed-in user can only see and create their own orders; admins can see all orders.
- A regular user cannot grant themselves admin by editing their own profile — a database trigger silently blocks that column change unless the request is already coming from an admin.
