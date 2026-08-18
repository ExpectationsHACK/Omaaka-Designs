export type Badge = "NEW" | "SALE" | "BACK IN STOCK" | null;

export type Collection = {
  slug: string;
  title: string;
  subtitle: string;
  image: string;
};

export const CATEGORIES = ["Dresses", "Tops", "Outerwear", "Denim", "Accessories"] as const;
export type Category = (typeof CATEGORIES)[number];
