import type { Metadata } from "next";
import { Suspense } from "react";
import { PackagePlus } from "lucide-react";
import { prisma } from "@/lib/prisma";
import BackButton from "@/components/back-button";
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
    <div className="w-full px-4 py-6 md:px-6 lg:px-8">
      <BackButton href="/products" label="Back to products" />
      <div className="mx-auto mt-4 w-full max-w-5xl">
        <PageHeader icon={PackagePlus} title="Add product" centered />
        <Suspense fallback={<FormSkeleton />}>
          <NewProductForm />
        </Suspense>
      </div>
    </div>
  );
}
