import type { ProductRow } from "@/lib/supabase/types";

export type StoreProduct = ProductRow & {
  sizes: { size: string; stock: number }[];
};

export function totalStock(sizes: { stock: number }[]) {
  return sizes.reduce((sum, s) => sum + s.stock, 0);
}

export function isSoldOut(product: StoreProduct) {
  return totalStock(product.sizes) <= 0;
}

export function displayBadge(product: StoreProduct): string | null {
  if (isSoldOut(product)) return "SOLD OUT";
  return product.badge;
}
