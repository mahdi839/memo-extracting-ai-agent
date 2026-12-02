import type { Metadata } from "next";
import { Suspense } from "react";
import { PackageCheck } from "lucide-react";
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
    <div className="mx-auto w-full max-w-3xl px-4 py-8 md:px-6">
      <PageHeader
        icon={PackageCheck}
        title="Edit product"
        description="Update the details below and save your changes."
        backHref="/products"
        backLabel="Back to products"
      />
      <Suspense fallback={<FormSkeleton />}>
        <EditProductForm params={params} />
      </Suspense>
    </div>
  );
}
