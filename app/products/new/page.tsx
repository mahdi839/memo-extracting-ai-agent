import type { Metadata } from "next";
import { Suspense } from "react";
import { prisma } from "@/lib/prisma";
import PageHeader from "@/components/page-header";
import ProductForm from "../product-form";
import FormSkeleton from "../form-skeleton";
import { createProduct } from "../actions";

export const metadata: Metadata = {
  title: "Add product",
};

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
    <div className="mx-auto w-full max-w-4xl px-4 py-8 sm:px-6 lg:px-8">
      <PageHeader
        title="Add product"
        description="Create a new product in your catalog."
        backHref="/products"
        backLabel="Products"
      />
      <Suspense fallback={<FormSkeleton />}>
        <NewProductForm />
      </Suspense>
    </div>
  );
}
