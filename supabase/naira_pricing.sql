-- OMAAKA — switch pricing to Naira (NGN)
-- Run this in your Supabase SQL Editor to reprice your EXISTING live catalog.
-- These are illustrative Naira price points (not a literal FX conversion) —
-- adjust to your real costs/margins any time from the admin portal.

update public.products set price = 185000, compare_at_price = null where slug = 'silk-column-slip-dress-ivory';
update public.products set price = 395000, compare_at_price = null where slug = 'tailored-wool-trench-camel';
update public.products set price = 145000, compare_at_price = null where slug = 'draped-cowl-midi-dress-espresso';
update public.products set price = 48000, compare_at_price = 62000 where slug = 'ribbed-knit-bodysuit-black';
update public.products set price = 95000, compare_at_price = null where slug = 'wide-leg-satin-trouser-champagne';
update public.products set price = 125000, compare_at_price = null where slug = 'cropped-cashmere-cardigan-blush';
update public.products set price = 75000, compare_at_price = null where slug = 'raw-hem-straight-jean-mid-blue';
update public.products set price = 65000, compare_at_price = null where slug = 'corset-boned-bustier-top-ivory';
update public.products set price = 210000, compare_at_price = 260000 where slug = 'oversized-wool-blazer-charcoal';
update public.products set price = 110000, compare_at_price = null where slug = 'asymmetric-satin-mini-noir';
update public.products set price = 38000, compare_at_price = null where slug = 'leather-wrap-belt-cognac';
update public.products set price = 135000, compare_at_price = null where slug = 'structured-mini-tote-black';
update public.products set price = 68000, compare_at_price = null where slug = 'oversized-tortoise-sunglasses';
update public.products set price = 82000, compare_at_price = null where slug = 'gold-chain-link-necklace';
update public.products set price = 27000, compare_at_price = null where slug = 'silk-hair-scarf-blush';

-- Note: existing orders keep their original recorded totals (order_items.price
-- is a historical snapshot at time of purchase) — this migration only affects
-- current catalog prices going forward, which is correct.
