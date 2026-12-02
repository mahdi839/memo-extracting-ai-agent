import { Suspense } from "react";
import { prisma } from "@/lib/prisma";
import ProductForm from "../product-form";
import { createProduct } from "../actions";

async function NewProductForm() {
  const categories = await prisma.category.findMany({
    orderBy: { name: "asc" },
    select: { name: true },
  });

  return (
    <ProductForm
      action={createProduct}
      categories={categories.map((category) => category.name)}
      submitLabel="Add product"
    />
  );
}

export default function NewProductPage() {
  return (
    <main className="mx-auto w-full max-w-5xl p-8">
      <h1 className="mb-6 text-2xl font-bold">Add product</h1>
      <Suspense fallback={<p className="text-gray-500">Loading form...</p>}>
        <NewProductForm />
      </Suspense>
    </main>
  );
}