import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import ProductForm from "@/app/products/product-form";
import { updateProduct } from "./actions";

export default async function EditProductForm({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const productId = Number(id);

  if (!Number.isInteger(productId)) {
    notFound();
  }

  const [product, categories] = await Promise.all([
    prisma.product.findUnique({
      where: { id: productId },
      include: { category: true },
    }),
    prisma.category.findMany({
      orderBy: { name: "asc" },
      select: { name: true },
    }),
  ]);

  if (!product) {
    notFound();
  }

  return (
    <ProductForm
      action={updateProduct.bind(null, product.id)}
      categories={categories.map((category) => category.name)}
      submitLabel="Save changes"
      defaultValues={{
        name: product.name,
        sku: product.sku ?? "",
        categoryName: product.category?.name ?? "",
        price: String(product.price),
        quantity: String(product.quantity),
        unit: product.unit ?? "",
        description: product.description ?? "",
      }}
    />
  );
}