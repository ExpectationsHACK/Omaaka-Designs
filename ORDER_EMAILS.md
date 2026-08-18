# Order Email Notifications

When a customer completes checkout, the app can email the admin a summary of
the new order. This is optional — checkout works fine without it.

## Setup (5 minutes)

1. Go to [resend.com](https://resend.com) and create a free account (100
   emails/day, 3,000/month free — plenty for a launch).
2. In the Resend dashboard, go to **API Keys** and create a new key.
3. Add it to `.env.local`:
   ```
   RESEND_API_KEY=re_your_key_here
   ADMIN_NOTIFICATION_EMAIL=chestervonwest@gmail.com
   ```
4. Restart the dev server (`npm run dev`) or redeploy.

That's it — `ADMIN_NOTIFICATION_EMAIL` is already set to your admin email in
`.env.local`. Once `RESEND_API_KEY` is filled in, the next completed checkout
will send a notification.

## About the "from" address

By default, emails send from `onboarding@resend.dev` — a shared Resend test
address. **This only delivers to the email you signed up to Resend with.**
To send to any admin email reliably, verify your own domain:

1. Resend dashboard → **Domains** → **Add Domain**.
2. Add the DNS records it gives you (at your domain registrar).
3. Once verified, update `.env.local`:
   ```
   RESEND_FROM_EMAIL=OMAAKA <orders@yourdomain.com>
   ```

## How it works

- `src/app/api/notify-order/route.ts` — a Next.js route handler that calls
  Resend's REST API directly (no extra dependency).
- Called from `CheckoutForm.tsx` right after an order is successfully saved
  to the database — fire-and-forget, so a failed or unconfigured email never
  blocks or breaks checkout.
- If `RESEND_API_KEY` or `ADMIN_NOTIFICATION_EMAIL` isn't set, the route
  silently no-ops.

## Production

Set `NEXT_PUBLIC_SITE_URL` to your real deployed URL (e.g.
`https://omaaka.com`) so the "View in admin portal" link in the email points
somewhere real instead of `localhost`.
