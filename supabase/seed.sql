-- OMAAKA — sample seed data
-- Optional: run this after schema.sql to pre-populate the storefront so the
-- site isn't empty on first launch. All images are placeholders — replace
-- them from the admin portal whenever you have real product photography.

insert into public.products
  (name, slug, category, color, price, compare_at_price, badge, description, details, image_url, image2_url)
values
  ('Adire-Inspired Silk Column Dress', 'silk-column-slip-dress-ivory', 'Dresses', 'Ivory', 185000, null, 'NEW',
   'Cut from pure mulberry silk with a hand-finished, adire-inspired resist-dye hem, this bias-cut column dress skims the body with quiet, unforced elegance.',
   array['100% mulberry silk','Hand-finished adire-inspired hem','Adjustable straps','Dry clean only','Made in our Lagos atelier'],
   'https://picsum.photos/seed/omaaka-01/900/1125', 'https://picsum.photos/seed/omaaka-01b/900/1125'),

  ('Aso-Oke Trim Wool Trench', 'tailored-wool-trench-camel', 'Outerwear', 'Camel', 395000, null, 'NEW',
   'A sculpted double-breasted trench in brushed wool, finished with a hand-woven aso-oke trim at the collar for structure that softens with wear.',
   array['80% wool, 20% cashmere blend','Hand-woven aso-oke collar trim','Belted waist','Fully lined','Made in our Lagos atelier'],
   'https://picsum.photos/seed/omaaka-02/900/1125', 'https://picsum.photos/seed/omaaka-02b/900/1125'),

  ('Ankara-Lined Cowl Midi Dress', 'draped-cowl-midi-dress-espresso', 'Dresses', 'Espresso', 145000, null, null,
   'A fluid cowl neckline falls into a bias midi skirt lined in vibrant ankara cotton — a signature OMAAKA detail that moves with every step.',
   array['Viscose crepe shell, ankara cotton lining','Concealed side zip','Made in our Lagos atelier'],
   'https://picsum.photos/seed/omaaka-03/900/1125', 'https://picsum.photos/seed/omaaka-03b/900/1125'),

  ('Ribbed Knit Bodysuit', 'ribbed-knit-bodysuit-black', 'Tops', 'Black', 48000, 62000, 'SALE',
   'A second-skin rib knit bodysuit with a soft V-neck and snap closure — the quiet layer beneath every aso-ebi-ready look.',
   array['95% cotton, 5% elastane','Snap closure','Machine wash cold'],
   'https://picsum.photos/seed/omaaka-04/900/1125', 'https://picsum.photos/seed/omaaka-04b/900/1125'),

  ('Wide Leg Satin Trouser', 'wide-leg-satin-trouser-champagne', 'Tops', 'Champagne', 95000, null, 'NEW',
   'Fluid satin trousers with a fluttering wide leg, cut for evenings that call for aso-ebi polish without the wrapper.',
   array['100% duchess satin','High rise','Dry clean only'],
   'https://picsum.photos/seed/omaaka-05/900/1125', 'https://picsum.photos/seed/omaaka-05b/900/1125'),

  ('Cropped Cashmere Cardigan', 'cropped-cashmere-cardigan-blush', 'Tops', 'Blush', 125000, null, 'BACK IN STOCK',
   'A cropped cardigan in featherweight cashmere with mother-of-pearl buttons — easy layering for cool Harmattan mornings.',
   array['100% cashmere','Button front','Hand wash cold'],
   'https://picsum.photos/seed/omaaka-06/900/1125', 'https://picsum.photos/seed/omaaka-06b/900/1125'),

  ('Raw Hem Straight Jean', 'raw-hem-straight-jean-mid-blue', 'Denim', 'Mid Blue', 75000, null, null,
   'Rigid straight-leg denim with a raw, undone hem — the off-duty counterpart to your aso-ebi wardrobe.',
   array['100% organic cotton','Raw hem','Machine wash cold'],
   'https://picsum.photos/seed/omaaka-07/900/1125', 'https://picsum.photos/seed/omaaka-07b/900/1125'),

  ('Nigerian Lace Boned Bustier', 'corset-boned-bustier-top-ivory', 'Tops', 'Ivory', 65000, null, null,
   'A structured bustier in Nigerian corded lace with internal boning and a curved sweetheart neckline — statement-ready for owambe season.',
   array['Nigerian corded lace shell','Internal boning','Back zip closure'],
   'https://picsum.photos/seed/omaaka-08/900/1125', 'https://picsum.photos/seed/omaaka-08b/900/1125'),

  ('Agbada-Sleeve Oversized Blazer', 'oversized-wool-blazer-charcoal', 'Outerwear', 'Charcoal', 210000, 260000, 'SALE',
   'An oversized single-button blazer tailored from Italian wool suiting, with a dropped agbada-inspired sleeve for effortless drape.',
   array['100% wool','Single button closure','Dropped agbada-inspired sleeve','Fully lined','Made in our Lagos atelier'],
   'https://picsum.photos/seed/omaaka-09/900/1125', 'https://picsum.photos/seed/omaaka-09b/900/1125'),

  ('Owambe-Ready Satin Mini', 'asymmetric-satin-mini-noir', 'Dresses', 'Noir', 110000, null, 'NEW',
   'A one-shoulder satin mini with a sculpted drape that catches the light — built for the dance floor at any owambe.',
   array['100% silk satin','Concealed side zip','Dry clean only'],
   'https://picsum.photos/seed/omaaka-10/900/1125', 'https://picsum.photos/seed/omaaka-10b/900/1125'),

  ('Leather Wrap Belt', 'leather-wrap-belt-cognac', 'Accessories', 'Cognac', 38000, null, null,
   'A full-grain leather wrap belt finished with a brushed gold buckle — cinched over buba and iro or your favourite trouser suit.',
   array['100% Italian leather','Brushed gold hardware','Made in Italy'],
   'https://picsum.photos/seed/omaaka-11/900/1125', 'https://picsum.photos/seed/omaaka-11b/900/1125'),

  ('Structured Mini Tote', 'structured-mini-tote-black', 'Accessories', 'Black', 135000, null, 'NEW',
   'A structured mini tote in pebbled leather with a detachable shoulder strap.',
   array['100% pebbled leather','Detachable strap','Interior zip pocket'],
   'https://picsum.photos/seed/omaaka-12/900/1125', 'https://picsum.photos/seed/omaaka-12b/900/1125'),

  ('Oversized Tortoise Sunglasses', 'oversized-tortoise-sunglasses', 'Accessories', 'Tortoise', 68000, null, null,
   'Oversized acetate sunglasses with gradient UV400 lenses.',
   array['Acetate frame','UV400 protection','Includes soft case'],
   'https://picsum.photos/seed/omaaka-13/700/700', 'https://picsum.photos/seed/omaaka-13b/700/700'),

  ('Gold Chain Link Necklace', 'gold-chain-link-necklace', 'Accessories', 'Gold', 82000, null, 'NEW',
   'A chunky chain-link necklace in 18k gold vermeil — the finishing note on any aso-ebi or everyday look.',
   array['18k gold vermeil','Lobster clasp','16in length'],
   'https://picsum.photos/seed/omaaka-14/700/700', 'https://picsum.photos/seed/omaaka-14b/700/700'),

  ('Silk Hair Scarf', 'silk-hair-scarf-blush', 'Accessories', 'Blush', 27000, null, null,
   'A hand-rolled silk twill scarf in a hand-painted print, styled as a gele alternative or knotted at the neck.',
   array['100% silk twill','Hand-rolled edges','35x35in'],
   'https://picsum.photos/seed/omaaka-15/700/700', 'https://picsum.photos/seed/omaaka-15b/700/700')
on conflict (slug) do nothing;

-- Sizes/inventory per product
insert into public.product_sizes (product_id, size, stock)
select p.id, s.size, s.stock
from public.products p
join lateral (
  values
    ('silk-column-slip-dress-ivory', 'XS', 6), ('silk-column-slip-dress-ivory', 'S', 10),
    ('silk-column-slip-dress-ivory', 'M', 12), ('silk-column-slip-dress-ivory', 'L', 8),
    ('silk-column-slip-dress-ivory', 'XL', 4),

    ('tailored-wool-trench-camel', 'XS', 4), ('tailored-wool-trench-camel', 'S', 7),
    ('tailored-wool-trench-camel', 'M', 9), ('tailored-wool-trench-camel', 'L', 5),

    ('draped-cowl-midi-dress-espresso', 'XS', 5), ('draped-cowl-midi-dress-espresso', 'S', 8),
    ('draped-cowl-midi-dress-espresso', 'M', 8), ('draped-cowl-midi-dress-espresso', 'L', 6),
    ('draped-cowl-midi-dress-espresso', 'XL', 3),

    ('ribbed-knit-bodysuit-black', 'XS', 10), ('ribbed-knit-bodysuit-black', 'S', 14),
    ('ribbed-knit-bodysuit-black', 'M', 14), ('ribbed-knit-bodysuit-black', 'L', 10),
    ('ribbed-knit-bodysuit-black', 'XL', 6), ('ribbed-knit-bodysuit-black', '2XL', 4),

    ('wide-leg-satin-trouser-champagne', 'XS', 5), ('wide-leg-satin-trouser-champagne', 'S', 8),
    ('wide-leg-satin-trouser-champagne', 'M', 8), ('wide-leg-satin-trouser-champagne', 'L', 4),

    ('cropped-cashmere-cardigan-blush', 'XS', 3), ('cropped-cashmere-cardigan-blush', 'S', 6),
    ('cropped-cashmere-cardigan-blush', 'M', 6), ('cropped-cashmere-cardigan-blush', 'L', 3),

    ('raw-hem-straight-jean-mid-blue', '24', 4), ('raw-hem-straight-jean-mid-blue', '25', 6),
    ('raw-hem-straight-jean-mid-blue', '26', 8), ('raw-hem-straight-jean-mid-blue', '27', 8),
    ('raw-hem-straight-jean-mid-blue', '28', 6), ('raw-hem-straight-jean-mid-blue', '29', 4),
    ('raw-hem-straight-jean-mid-blue', '30', 3),

    ('corset-boned-bustier-top-ivory', 'XS', 0), ('corset-boned-bustier-top-ivory', 'S', 0),
    ('corset-boned-bustier-top-ivory', 'M', 0), ('corset-boned-bustier-top-ivory', 'L', 0),

    ('oversized-wool-blazer-charcoal', 'XS', 3), ('oversized-wool-blazer-charcoal', 'S', 6),
    ('oversized-wool-blazer-charcoal', 'M', 7), ('oversized-wool-blazer-charcoal', 'L', 5),
    ('oversized-wool-blazer-charcoal', 'XL', 2),

    ('asymmetric-satin-mini-noir', 'XS', 5), ('asymmetric-satin-mini-noir', 'S', 7),
    ('asymmetric-satin-mini-noir', 'M', 7), ('asymmetric-satin-mini-noir', 'L', 4),

    ('leather-wrap-belt-cognac', 'ONE SIZE', 20),
    ('structured-mini-tote-black', 'ONE SIZE', 12),
    ('oversized-tortoise-sunglasses', 'ONE SIZE', 15),
    ('gold-chain-link-necklace', 'ONE SIZE', 18),
    ('silk-hair-scarf-blush', 'ONE SIZE', 25)
) as s(slug, size, stock) on s.slug = p.slug
on conflict (product_id, size) do nothing;

-- Sample blog posts
insert into public.blog_posts (title, slug, excerpt, content, cover_image_url, author, published, published_at)
values
  ('Ankara, Reimagined: Wax Print in Modern Tailoring', 'the-case-for-quiet-luxury',
   'How we source West African wax print and cut it into considered, contemporary silhouettes.',
   E'Ankara has always been more than fabric — it\'s a language. Every wax-print bolt carries pattern names, proverbs and stories passed between market and tailor long before it reaches a sewing table.\n\nAt OMAAKA, we work with mills and fabric houses across West Africa to source ankara that holds up to considered, contemporary tailoring — cowl-neck midi dresses, structured linings, panelled trims. The print stays loud. The silhouette stays quiet.\n\nThis is the balance we chase in every collection: heritage cloth, cut forward.',
   'https://picsum.photos/seed/omaaka-blog-1/1200/700', 'OMAAKA Studio', true, now()),

  ('Inside the Atelier: Weaving Aso-Oke Into Ready-to-Wear', 'inside-the-atelier-how-a-trench-is-made',
   'A look at how we collaborate with Yoruba aso-oke weavers on our signature outerwear trims.',
   E'Aso-oke is hand-loomed on narrow strip looms, a craft passed down through generations of Yoruba weavers. Traditionally reserved for agbada and gele on the most significant occasions, it takes patience: a single strip can take days to complete.\n\nFor our Aso-Oke Trim Wool Trench, we worked directly with a family of weavers outside Lagos to produce a run of trim in our signature colourway, then hand-finished it onto Italian wool in our atelier. From loom to collar, the piece takes close to six weeks.\n\nWe sat down with our head pattern cutter to walk through exactly what happens between the first sketch and the final stitch — and why a hand-woven detail changes how a coat is worn.',
   'https://picsum.photos/seed/omaaka-blog-2/1200/700', 'OMAAKA Studio', true, now()),

  ('Owambe Season: Five Ways to Style the Silk Slip', 'five-ways-to-style-the-silk-slip',
   'One dress, five entirely different owambe-ready evenings.',
   E'Owambe season moves fast — sometimes three parties in one weekend — and the silk column slip is one of those rare pieces that keeps up. It moves from an afternoon aso-ebi reception to a late dance floor without missing a step.\n\nHere are five ways our team wears it on repeat: layered under an agbada-sleeve blazer for the reception, belted in leather for the after-party, styled with a gele-alternative silk scarf for something softer, dressed down with sneakers for the Sunday brunch after, or worn exactly as it is — because some pieces don\'t need help.',
   'https://picsum.photos/seed/omaaka-blog-3/1200/700', 'OMAAKA Studio', true, now())
on conflict (slug) do nothing;
