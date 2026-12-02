import type { Metadata } from "next";
import { Suspense } from "react";
import PageHeader from "@/components/page-header";
import FormSkeleton from "@/app/products/form-skeleton";
import EditProductForm from "./edit-product-form";

export const metadata: Metadata = {
  title: "Edit product",
};

export default function EditProductPage({
  params,
}: PageProps<"/products/[id]/edit">) {
  return (
    <div className="mx-auto w-full max-w-4xl px-4 py-8 sm:px-6 lg:px-8">
      <PageHeader
        title="Edit product"
        description="Update the details of this product."
        backHref="/products"
        backLabel="Products"
      />
      <Suspense fallback={<FormSkeleton />}>
        <EditProductForm params={params} />
      </Suspense>
    </div>
  );
}
