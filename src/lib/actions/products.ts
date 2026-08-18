"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import type { SupabaseClient } from "@supabase/supabase-js";
import type { Database } from "@/lib/supabase/types";
import { assertValidImageFile } from "./upload-validation";

function slugify(input: string) {
  return input
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

function parseSizeRows(formData: FormData) {
  const names = formData.getAll("sizeName") as string[];
  const stocks = formData.getAll("sizeStock") as string[];
  return names
    .map((name, i) => ({ size: name.trim(), stock: Math.max(0, Number(stocks[i]) || 0) }))
    .filter((s) => s.size.length > 0);
}

async function uploadImageIfProvided(
  supabase: SupabaseClient<Database>,
  file: FormDataEntryValue | null,
  fallbackUrl: string
): Promise<string | null> {
  if (file instanceof File && file.size > 0) {
    assertValidImageFile(file);
    const ext = file.name.split(".").pop() || "jpg";
    const path = `${crypto.randomUUID()}.${ext}`;
    const { error } = await supabase.storage.from("product-images").upload(path, file);
    if (error) throw new Error(error.message);
    const { data } = supabase.storage.from("product-images").getPublicUrl(path);
    return data.publicUrl;
  }
  return fallbackUrl || null;
}

function readProductFields(formData: FormData) {
  const name = String(formData.get("name") ?? "").trim();
  const slugInput = String(formData.get("slug") ?? "").trim();
  const category = String(formData.get("category") ?? "");
  const color = String(formData.get("color") ?? "").trim();
  const price = Number(formData.get("price") ?? 0);
  const compareAtRaw = String(formData.get("compareAtPrice") ?? "").trim();
  const compareAtPrice = compareAtRaw ? Number(compareAtRaw) : null;
  const badgeRaw = String(formData.get("badge") ?? "");
  const badge = badgeRaw || null;
  const description = String(formData.get("description") ?? "").trim();
  const details = String(formData.get("details") ?? "")
    .split("\n")
    .map((d) => d.trim())
    .filter(Boolean);

  return {
    name,
    slug: slugify(slugInput || name),
    category,
    color,
    price,
    compareAtPrice,
    badge,
    description,
    details,
  };
}

export async function createProduct(_prevState: { error: string | null }, formData: FormData) {
  const supabase = await createClient();
  const fields = readProductFields(formData);

  if (!fields.name || !fields.category || !fields.price) {
    return { error: "Name, category and price are required." };
  }

  try {
    const image1Url = await uploadImageIfProvided(
      supabase,
      formData.get("image1File"),
      String(formData.get("image1Url") ?? "")
    );
    const image2Url = await uploadImageIfProvided(
      supabase,
      formData.get("image2File"),
      String(formData.get("image2Url") ?? "")
    );

    const { data: product, error } = await supabase
      .from("products")
      .insert({
        name: fields.name,
        slug: fields.slug,
        category: fields.category,
        color: fields.color,
        price: fields.price,
        compare_at_price: fields.compareAtPrice,
        badge: fields.badge,
        description: fields.description,
        details: fields.details,
        image_url: image1Url,
        image2_url: image2Url,
      })
      .select()
      .single();

    if (error || !product) return { error: error?.message ?? "Failed to create product." };

    const sizes = parseSizeRows(formData);
    if (sizes.length > 0) {
      const { error: sizesError } = await supabase
        .from("product_sizes")
        .insert(sizes.map((s) => ({ product_id: product.id, size: s.size, stock: s.stock })));
      if (sizesError) return { error: sizesError.message };
    }
  } catch (err) {
    return { error: err instanceof Error ? err.message : "Failed to create product." };
  }

  revalidatePath("/admin/products");
  revalidatePath("/shop");
  revalidatePath("/");
  redirect(`/admin/products?success=${encodeURIComponent(`"${fields.name}" was created.`)}`);
}

export async function updateProduct(
  id: string,
  _prevState: { error: string | null },
  formData: FormData
) {
  const supabase = await createClient();
  const fields = readProductFields(formData);

  if (!fields.name || !fields.category || !fields.price) {
    return { error: "Name, category and price are required." };
  }

  try {
    const { data: existing } = await supabase
      .from("products")
      .select("image_url, image2_url, slug")
      .eq("id", id)
      .single();

    const image1Url = await uploadImageIfProvided(
      supabase,
      formData.get("image1File"),
      String(formData.get("image1Url") ?? existing?.image_url ?? "")
    );
    const image2Url = await uploadImageIfProvided(
      supabase,
      formData.get("image2File"),
      String(formData.get("image2Url") ?? existing?.image2_url ?? "")
    );

    const { error } = await supabase
      .from("products")
      .update({
        name: fields.name,
        slug: fields.slug,
        category: fields.category,
        color: fields.color,
        price: fields.price,
        compare_at_price: fields.compareAtPrice,
        badge: fields.badge,
        description: fields.description,
        details: fields.details,
        image_url: image1Url,
        image2_url: image2Url,
      })
      .eq("id", id);

    if (error) return { error: error.message };

    await supabase.from("product_sizes").delete().eq("product_id", id);
    const sizes = parseSizeRows(formData);
    if (sizes.length > 0) {
      const { error: sizesError } = await supabase
        .from("product_sizes")
        .insert(sizes.map((s) => ({ product_id: id, size: s.size, stock: s.stock })));
      if (sizesError) return { error: sizesError.message };
    }

    revalidatePath(`/product/${existing?.slug}`);
    revalidatePath(`/product/${fields.slug}`);
  } catch (err) {
    return { error: err instanceof Error ? err.message : "Failed to update product." };
  }

  revalidatePath("/admin/products");
  revalidatePath("/shop");
  revalidatePath("/");
  redirect(`/admin/products?success=${encodeURIComponent(`"${fields.name}" was updated.`)}`);
}

export async function deleteProduct(id: string) {
  const supabase = await createClient();
  await supabase.from("products").delete().eq("id", id);
  revalidatePath("/admin/products");
  revalidatePath("/shop");
  revalidatePath("/");
}
