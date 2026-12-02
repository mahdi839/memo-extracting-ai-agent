import type { Metadata } from "next";
import { Suspense } from "react";
import { PackageCheck } from "lucide-react";
import BackButton from "@/components/back-button";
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
    <div className="w-full px-4 py-6 md:px-6 lg:px-8">
      <BackButton href="/products" label="Back to products" />
      <div className="mx-auto mt-4 w-full max-w-5xl">
        <PageHeader icon={PackageCheck} title="Edit product" centered />
        <Suspense fallback={<FormSkeleton />}>
          <EditProductForm params={params} />
        </Suspense>
      </div>
    </div>
  );
}
