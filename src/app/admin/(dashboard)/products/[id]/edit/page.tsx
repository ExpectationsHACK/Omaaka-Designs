import { notFound } from "next/navigation";
import ProductForm from "@/components/admin/ProductForm";
import { getProductById } from "@/lib/products";
import { updateProduct } from "@/lib/actions/products";

export default async function EditProductPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const product = await getProductById(id);
  if (!product) notFound();

  return (
    <div>
      <h1 className="font-display text-3xl mb-8">Edit Product</h1>
      <ProductForm
        action={updateProduct.bind(null, id)}
        initial={{
          name: product.name,
          slug: product.slug,
          category: product.category,
          color: product.color,
          price: product.price,
          compare_at_price: product.compare_at_price,
          badge: product.badge,
          description: product.description,
          details: product.details,
          image_url: product.image_url,
          image2_url: product.image2_url,
          sizes: product.sizes,
        }}
        submitLabel="Save Changes"
      />
    </div>
  );
}
