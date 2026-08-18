"use client";

import { useActionState, useState } from "react";
import { CATEGORIES } from "@/lib/types";
import ImageUploadField from "./ImageUploadField";
import { SpinnerIcon } from "@/components/icons";

type SizeRow = { size: string; stock: number };

type InitialProduct = {
  name: string;
  slug: string;
  category: string;
  color: string;
  price: number;
  compare_at_price: number | null;
  badge: string | null;
  description: string;
  details: string[];
  image_url: string | null;
  image2_url: string | null;
  sizes: SizeRow[];
};

type FormAction = (
  prevState: { error: string | null },
  formData: FormData
) => Promise<{ error: string | null }>;

export default function ProductForm({
  action,
  initial,
  submitLabel,
}: {
  action: FormAction;
  initial?: InitialProduct;
  submitLabel: string;
}) {
  const [state, formAction, pending] = useActionState(action, { error: null });
  const [sizes, setSizes] = useState<SizeRow[]>(
    initial?.sizes && initial.sizes.length > 0 ? initial.sizes : [{ size: "", stock: 0 }]
  );

  const updateSize = (i: number, patch: Partial<SizeRow>) => {
    setSizes((rows) => rows.map((r, idx) => (idx === i ? { ...r, ...patch } : r)));
  };
  const addSize = () => setSizes((rows) => [...rows, { size: "", stock: 0 }]);
  const removeSize = (i: number) => setSizes((rows) => rows.filter((_, idx) => idx !== i));

  return (
    <form action={formAction} className="max-w-3xl space-y-10">
      {state.error && (
        <p className="text-sm bg-red-50 border border-red-200 text-red-700 px-4 py-3">
          {state.error}
        </p>
      )}

      <section className="space-y-4">
        <h2 className="text-xs tracking-[0.2em] uppercase font-medium">Basics</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="text-xs text-ink/60 block mb-1.5">Name</label>
            <input
              required
              name="name"
              defaultValue={initial?.name}
              className="w-full border border-line px-3 py-2.5 text-sm focus:outline-none focus:border-ink"
            />
          </div>
          <div>
            <label className="text-xs text-ink/60 block mb-1.5">
              Slug <span className="text-ink/30">(auto-generated if blank)</span>
            </label>
            <input
              name="slug"
              defaultValue={initial?.slug}
              placeholder="e.g. silk-column-slip-dress"
              className="w-full border border-line px-3 py-2.5 text-sm focus:outline-none focus:border-ink"
            />
          </div>
          <div>
            <label className="text-xs text-ink/60 block mb-1.5">Category</label>
            <select
              required
              name="category"
              defaultValue={initial?.category ?? ""}
              className="w-full border border-line px-3 py-2.5 text-sm bg-white focus:outline-none focus:border-ink"
            >
              <option value="" disabled>
                Select a category
              </option>
              {CATEGORIES.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="text-xs text-ink/60 block mb-1.5">Color</label>
            <input
              name="color"
              defaultValue={initial?.color}
              className="w-full border border-line px-3 py-2.5 text-sm focus:outline-none focus:border-ink"
            />
          </div>
          <div>
            <label className="text-xs text-ink/60 block mb-1.5">Price (USD)</label>
            <input
              required
              type="number"
              step="0.01"
              min="0"
              name="price"
              defaultValue={initial?.price}
              className="w-full border border-line px-3 py-2.5 text-sm focus:outline-none focus:border-ink"
            />
          </div>
          <div>
            <label className="text-xs text-ink/60 block mb-1.5">
              Compare-at Price <span className="text-ink/30">(optional, for sale pricing)</span>
            </label>
            <input
              type="number"
              step="0.01"
              min="0"
              name="compareAtPrice"
              defaultValue={initial?.compare_at_price ?? ""}
              className="w-full border border-line px-3 py-2.5 text-sm focus:outline-none focus:border-ink"
            />
          </div>
          <div>
            <label className="text-xs text-ink/60 block mb-1.5">
              Badge <span className="text-ink/30">(SOLD OUT is automatic when stock is 0)</span>
            </label>
            <select
              name="badge"
              defaultValue={initial?.badge ?? ""}
              className="w-full border border-line px-3 py-2.5 text-sm bg-white focus:outline-none focus:border-ink"
            >
              <option value="">None</option>
              <option value="NEW">NEW</option>
              <option value="SALE">SALE</option>
              <option value="BACK IN STOCK">BACK IN STOCK</option>
            </select>
          </div>
        </div>
      </section>

      <section className="space-y-4">
        <h2 className="text-xs tracking-[0.2em] uppercase font-medium">Description</h2>
        <div>
          <label className="text-xs text-ink/60 block mb-1.5">Description</label>
          <textarea
            name="description"
            rows={3}
            defaultValue={initial?.description}
            className="w-full border border-line px-3 py-2.5 text-sm focus:outline-none focus:border-ink"
          />
        </div>
        <div>
          <label className="text-xs text-ink/60 block mb-1.5">
            Details <span className="text-ink/30">(one per line)</span>
          </label>
          <textarea
            name="details"
            rows={4}
            defaultValue={initial?.details.join("\n")}
            placeholder={"100% mulberry silk\nAdjustable straps\nDry clean only"}
            className="w-full border border-line px-3 py-2.5 text-sm focus:outline-none focus:border-ink"
          />
        </div>
      </section>

      <section className="space-y-4">
        <h2 className="text-xs tracking-[0.2em] uppercase font-medium">Images</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <ImageUploadField
            label="Image 1"
            fileFieldName="image1File"
            urlFieldName="image1Url"
            initialUrl={initial?.image_url}
          />
          <ImageUploadField
            label="Image 2"
            fileFieldName="image2File"
            urlFieldName="image2Url"
            initialUrl={initial?.image2_url}
          />
        </div>
      </section>

      <section className="space-y-4">
        <h2 className="text-xs tracking-[0.2em] uppercase font-medium">Sizes &amp; Inventory</h2>
        <div className="space-y-2">
          {sizes.map((row, i) => (
            <div key={i} className="flex gap-2 items-center">
              <input
                name="sizeName"
                value={row.size}
                onChange={(e) => updateSize(i, { size: e.target.value })}
                placeholder="Size (e.g. M, ONE SIZE)"
                className="flex-1 border border-line px-3 py-2 text-sm focus:outline-none focus:border-ink"
              />
              <input
                name="sizeStock"
                type="number"
                min="0"
                value={row.stock}
                onChange={(e) => updateSize(i, { stock: Number(e.target.value) })}
                placeholder="Stock"
                className="w-28 border border-line px-3 py-2 text-sm focus:outline-none focus:border-ink"
              />
              <button
                type="button"
                onClick={() => removeSize(i)}
                className="text-xs text-ink/40 hover:text-ink px-2"
                aria-label="Remove size"
              >
                &times;
              </button>
            </div>
          ))}
        </div>
        <button
          type="button"
          onClick={addSize}
          className="text-xs tracking-[0.15em] uppercase font-medium border border-line px-4 py-2 hover:border-ink"
        >
          + Add Size
        </button>
      </section>

      <button
        type="submit"
        disabled={pending}
        className="inline-flex items-center gap-2 bg-ink text-cream px-8 py-4 text-xs tracking-[0.2em] uppercase font-medium hover:bg-ink-soft transition-colors disabled:opacity-50"
      >
        {pending && <SpinnerIcon className="w-4 h-4" />}
        {pending ? "Saving…" : submitLabel}
      </button>
    </form>
  );
}
