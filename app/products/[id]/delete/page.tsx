import type { Metadata } from "next";
import { Suspense } from "react";
import { Trash2 } from "lucide-react";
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
    <div className="mx-auto w-full max-w-3xl px-4 py-8 md:px-6">
      <PageHeader
        icon={Trash2}
        title="Delete product"
        description="Review the product before removing it."
        backHref="/products"
        backLabel="Back to products"
      />
      <Suspense fallback={<Skeleton className="h-48 rounded-xl" />}>
        <DeleteProductConfirm params={params} />
      </Suspense>
    </div>
  );
}
