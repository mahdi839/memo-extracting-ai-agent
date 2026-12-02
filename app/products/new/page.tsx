import type { Metadata } from "next";
import { Suspense } from "react";
import { PackagePlus } from "lucide-react";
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
    <div className="mx-auto w-full max-w-3xl px-4 py-8 md:px-6">
      <PageHeader
        icon={PackagePlus}
        title="Add product"
        description="Fill in the details below to add a product to your catalog."
        backHref="/products"
        backLabel="Back to products"
      />
      <Suspense fallback={<FormSkeleton />}>
        <NewProductForm />
      </Suspense>
    </div>
  );
}
