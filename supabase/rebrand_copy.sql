-- OMAAKA — Nigerian contemporary fashion copy refresh
-- Run this in your Supabase SQL Editor to update the copy on your EXISTING
-- products and blog posts to the new Nigerian-contemporary-fashion voice.
-- Matches rows by slug, so prices, inventory, images and URLs are untouched —
-- safe to run on a live project.

update public.products set
  name = 'Adire-Inspired Silk Column Dress',
  description = 'Cut from pure mulberry silk with a hand-finished, adire-inspired resist-dye hem, this bias-cut column dress skims the body with quiet, unforced elegance.',
  details = array['100% mulberry silk','Hand-finished adire-inspired hem','Adjustable straps','Dry clean only','Made in our Lagos atelier']
where slug = 'silk-column-slip-dress-ivory';

update public.products set
  name = 'Aso-Oke Trim Wool Trench',
  description = 'A sculpted double-breasted trench in brushed wool, finished with a hand-woven aso-oke trim at the collar for structure that softens with wear.',
  details = array['80% wool, 20% cashmere blend','Hand-woven aso-oke collar trim','Belted waist','Fully lined','Made in our Lagos atelier']
where slug = 'tailored-wool-trench-camel';

update public.products set
  name = 'Ankara-Lined Cowl Midi Dress',
  description = 'A fluid cowl neckline falls into a bias midi skirt lined in vibrant ankara cotton — a signature OMAAKA detail that moves with every step.',
  details = array['Viscose crepe shell, ankara cotton lining','Concealed side zip','Made in our Lagos atelier']
where slug = 'draped-cowl-midi-dress-espresso';

update public.products set
  description = 'A second-skin rib knit bodysuit with a soft V-neck and snap closure — the quiet layer beneath every aso-ebi-ready look.'
where slug = 'ribbed-knit-bodysuit-black';

update public.products set
  description = 'Fluid satin trousers with a fluttering wide leg, cut for evenings that call for aso-ebi polish without the wrapper.'
where slug = 'wide-leg-satin-trouser-champagne';

update public.products set
  description = 'A cropped cardigan in featherweight cashmere with mother-of-pearl buttons — easy layering for cool Harmattan mornings.'
where slug = 'cropped-cashmere-cardigan-blush';

update public.products set
  description = 'Rigid straight-leg denim with a raw, undone hem — the off-duty counterpart to your aso-ebi wardrobe.'
where slug = 'raw-hem-straight-jean-mid-blue';

update public.products set
  name = 'Nigerian Lace Boned Bustier',
  description = 'A structured bustier in Nigerian corded lace with internal boning and a curved sweetheart neckline — statement-ready for owambe season.',
  details = array['Nigerian corded lace shell','Internal boning','Back zip closure']
where slug = 'corset-boned-bustier-top-ivory';

update public.products set
  name = 'Agbada-Sleeve Oversized Blazer',
  description = 'An oversized single-button blazer tailored from Italian wool suiting, with a dropped agbada-inspired sleeve for effortless drape.',
  details = array['100% wool','Single button closure','Dropped agbada-inspired sleeve','Fully lined','Made in our Lagos atelier']
where slug = 'oversized-wool-blazer-charcoal';

update public.products set
  name = 'Owambe-Ready Satin Mini',
  description = 'A one-shoulder satin mini with a sculpted drape that catches the light — built for the dance floor at any owambe.'
where slug = 'asymmetric-satin-mini-noir';

update public.products set
  description = 'A full-grain leather wrap belt finished with a brushed gold buckle — cinched over buba and iro or your favourite trouser suit.'
where slug = 'leather-wrap-belt-cognac';

update public.products set
  description = 'A chunky chain-link necklace in 18k gold vermeil — the finishing note on any aso-ebi or everyday look.'
where slug = 'gold-chain-link-necklace';

update public.products set
  description = 'A hand-rolled silk twill scarf in a hand-painted print, styled as a gele alternative or knotted at the neck.'
where slug = 'silk-hair-scarf-blush';

update public.blog_posts set
  title = 'Ankara, Reimagined: Wax Print in Modern Tailoring',
  excerpt = 'How we source West African wax print and cut it into considered, contemporary silhouettes.',
  content = E'Ankara has always been more than fabric — it''s a language. Every wax-print bolt carries pattern names, proverbs and stories passed between market and tailor long before it reaches a sewing table.\n\nAt OMAAKA, we work with mills and fabric houses across West Africa to source ankara that holds up to considered, contemporary tailoring — cowl-neck midi dresses, structured linings, panelled trims. The print stays loud. The silhouette stays quiet.\n\nThis is the balance we chase in every collection: heritage cloth, cut forward.'
where slug = 'the-case-for-quiet-luxury';

update public.blog_posts set
  title = 'Inside the Atelier: Weaving Aso-Oke Into Ready-to-Wear',
  excerpt = 'A look at how we collaborate with Yoruba aso-oke weavers on our signature outerwear trims.',
  content = E'Aso-oke is hand-loomed on narrow strip looms, a craft passed down through generations of Yoruba weavers. Traditionally reserved for agbada and gele on the most significant occasions, it takes patience: a single strip can take days to complete.\n\nFor our Aso-Oke Trim Wool Trench, we worked directly with a family of weavers outside Lagos to produce a run of trim in our signature colourway, then hand-finished it onto Italian wool in our atelier. From loom to collar, the piece takes close to six weeks.\n\nWe sat down with our head pattern cutter to walk through exactly what happens between the first sketch and the final stitch — and why a hand-woven detail changes how a coat is worn.'
where slug = 'inside-the-atelier-how-a-trench-is-made';

update public.blog_posts set
  title = 'Owambe Season: Five Ways to Style the Silk Slip',
  excerpt = 'One dress, five entirely different owambe-ready evenings.',
  content = E'Owambe season moves fast — sometimes three parties in one weekend — and the silk column slip is one of those rare pieces that keeps up. It moves from an afternoon aso-ebi reception to a late dance floor without missing a step.\n\nHere are five ways our team wears it on repeat: layered under an agbada-sleeve blazer for the reception, belted in leather for the after-party, styled with a gele-alternative silk scarf for something softer, dressed down with sneakers for the Sunday brunch after, or worn exactly as it is — because some pieces don''t need help.'
where slug = 'five-ways-to-style-the-silk-slip';
