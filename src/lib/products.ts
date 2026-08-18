import { createClient } from "@/lib/supabase/server";
import type { ProductRow, ProductSizeRow } from "@/lib/supabase/types";

export type { StoreProduct } from "@/lib/product-helpers";
export { totalStock, isSoldOut, displayBadge } from "@/lib/product-helpers";
import type { StoreProduct } from "@/lib/product-helpers";

type ProductWithSizesRow = ProductRow & { product_sizes: ProductSizeRow[] };

function toStoreProduct(row: ProductWithSizesRow): StoreProduct {
  const { product_sizes, ...product } = row;
  return {
    ...product,
    sizes: product_sizes.map((s) => ({ size: s.size, stock: s.stock })),
  };
}

const PRODUCT_WITH_SIZES_SELECT = "*, product_sizes(*)";

export async function getAllProducts(category?: string): Promise<StoreProduct[]> {
  const supabase = await createClient();
  let query = supabase
    .from("products")
    .select(PRODUCT_WITH_SIZES_SELECT)
    .order("created_at", { ascending: false });

  if (category === "New") {
    query = query.eq("badge", "NEW");
  } else if (category && category !== "All") {
    query = query.eq("category", category);
  }

  const { data, error } = await query;
  if (error || !data) return [];
  return (data as unknown as ProductWithSizesRow[]).map(toStoreProduct);
}

export async function getProductBySlug(slug: string): Promise<StoreProduct | null> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("products")
    .select(PRODUCT_WITH_SIZES_SELECT)
    .eq("slug", slug)
    .single();
  if (error || !data) return null;
  return toStoreProduct(data as unknown as ProductWithSizesRow);
}

export async function getProductById(id: string): Promise<StoreProduct | null> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("products")
    .select(PRODUCT_WITH_SIZES_SELECT)
    .eq("id", id)
    .single();
  if (error || !data) return null;
  return toStoreProduct(data as unknown as ProductWithSizesRow);
}

export async function getRelatedProducts(
  category: string,
  excludeId: string,
  limit = 4
): Promise<StoreProduct[]> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("products")
    .select(PRODUCT_WITH_SIZES_SELECT)
    .eq("category", category)
    .neq("id", excludeId)
    .limit(limit);
  if (error || !data) return [];
  return (data as unknown as ProductWithSizesRow[]).map(toStoreProduct);
}

export async function getNewArrivals(limit = 8): Promise<StoreProduct[]> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("products")
    .select(PRODUCT_WITH_SIZES_SELECT)
    .eq("badge", "NEW")
    .order("created_at", { ascending: false })
    .limit(limit);
  if (error || !data) return [];
  return (data as unknown as ProductWithSizesRow[]).map(toStoreProduct);
}

export async function getBackInStock(limit = 8): Promise<StoreProduct[]> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("products")
    .select(PRODUCT_WITH_SIZES_SELECT)
    .in("badge", ["BACK IN STOCK", "SALE"])
    .order("created_at", { ascending: false })
    .limit(limit);
  if (error || !data) return [];
  return (data as unknown as ProductWithSizesRow[]).map(toStoreProduct);
}

export async function getAccessories(limit = 6): Promise<StoreProduct[]> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("products")
    .select(PRODUCT_WITH_SIZES_SELECT)
    .eq("category", "Accessories")
    .order("created_at", { ascending: false })
    .limit(limit);
  if (error || !data) return [];
  return (data as unknown as ProductWithSizesRow[]).map(toStoreProduct);
}
