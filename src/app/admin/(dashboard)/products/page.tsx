import Link from "next/link";
import { getAllProducts, totalStock } from "@/lib/products";
import { formatPrice } from "@/lib/data";
import { deleteProduct } from "@/lib/actions/products";
import ConfirmDeleteButton from "@/components/admin/ConfirmDeleteButton";
import ToastOnMount from "@/components/admin/ToastOnMount";
import { PlusIcon, PencilIcon } from "@/components/icons";

export default async function AdminProductsPage({
  searchParams,
}: {
  searchParams: Promise<{ success?: string }>;
}) {
  const { success } = await searchParams;
  const products = await getAllProducts();

  return (
    <div>
      <ToastOnMount message={success} />
      <div className="flex items-center justify-between mb-8">
        <h1 className="font-display text-3xl">Products</h1>
        <Link
          href="/admin/products/new"
          className="flex items-center gap-2 bg-ink text-cream px-5 py-3 text-xs tracking-[0.15em] uppercase font-medium hover:bg-ink-soft transition-colors"
        >
          <PlusIcon className="w-4 h-4" />
          New Product
        </Link>
      </div>

      <div className="bg-white border border-line overflow-x-auto">
        <table className="w-full text-sm min-w-[720px]">
          <thead>
            <tr className="border-b border-line text-left text-xs tracking-[0.15em] uppercase text-ink/50">
              <th className="px-4 py-3">Name</th>
              <th className="px-4 py-3">Category</th>
              <th className="px-4 py-3">Price</th>
              <th className="px-4 py-3">Stock</th>
              <th className="px-4 py-3">Badge</th>
              <th className="px-4 py-3"></th>
            </tr>
          </thead>
          <tbody>
            {products.map((p) => {
              const stock = totalStock(p.sizes);
              return (
                <tr key={p.id} className="border-b border-line last:border-0">
                  <td className="px-4 py-3 font-medium">{p.name}</td>
                  <td className="px-4 py-3 text-ink/60">{p.category}</td>
                  <td className="px-4 py-3">{formatPrice(p.price)}</td>
                  <td className="px-4 py-3">
                    <span className={stock === 0 ? "text-red-600" : stock <= 5 ? "text-amber-600" : ""}>
                      {stock}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-ink/60">{p.badge ?? "—"}</td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-4 justify-end">
                      <Link
                        href={`/admin/products/${p.id}/edit`}
                        className="text-xs hover:underline inline-flex items-center gap-1"
                      >
                        <PencilIcon className="w-3.5 h-3.5" />
                        Edit
                      </Link>
                      <ConfirmDeleteButton action={deleteProduct.bind(null, p.id)} itemLabel={p.name} />
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
        {products.length === 0 && (
          <p className="text-sm text-ink/50 text-center py-12">No products yet.</p>
        )}
      </div>
    </div>
  );
}
