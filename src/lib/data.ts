import { Collection } from "./types";

const img = (seed: string, w = 900, h = 1100) =>
  `https://picsum.photos/seed/${seed}/${w}/${h}`;

export const collections: Collection[] = [
  {
    slug: "the-lagos-atelier-edit",
    title: "The Lagos Atelier Edit",
    subtitle: "Tailored pieces built to last",
    image: img("omaaka-col-lagos-atelier"),
  },
  {
    slug: "owambe-hours",
    title: "Owambe Hours",
    subtitle: "Aso-ebi ready, dance-floor proof",
    image: img("omaaka-col-owambe"),
  },
  {
    slug: "everyday-ankara",
    title: "Everyday Ankara",
    subtitle: "Wax-print classics, easy tailoring",
    image: img("omaaka-col-ankara"),
  },
];

export const categoryBanners = [
  { name: "Dresses", image: img("omaaka-cat-dress-lagos", 900, 1050) },
  { name: "Outerwear", image: img("omaaka-cat-outer-lagos", 900, 1050) },
];

export function formatPrice(value: number) {
  return new Intl.NumberFormat("en-NG", {
    style: "currency",
    currency: "NGN",
    maximumFractionDigits: 0,
  }).format(value);
}
