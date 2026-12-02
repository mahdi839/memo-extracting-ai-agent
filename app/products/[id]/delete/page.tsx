import type { Metadata } from "next";
import { Suspense } from "react";
import PageHeader from "@/components/page-header";
import { Skeleton } from "@/components/ui/skeleton";
import DeleteProductConfirm from "./delete-product-confirm";

export const metadata: Metadata = {
  title: "Delete product",
};

export default function DeleteProductPage({
  params,
}: PageProps<"/products/[id]/delete">) {
  return (
    <div className="w-full max-w-5xl px-4 py-6 md:px-6 lg:px-8">
      <PageHeader title="Delete product" backHref="/products" backLabel="Products" />
      <Suspense
        fallback={<Skeleton className="h-48 max-w-lg rounded-xl" />}
      >
        <DeleteProductConfirm params={params} />
      </Suspense>
    </div>
  );
}
