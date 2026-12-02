import type { Metadata } from "next";
import { Suspense } from "react";
import PageHeader from "@/components/page-header";
import DeleteProductConfirm from "./delete-product-confirm";

export const metadata: Metadata = {
  title: "Delete product",
};

export default function DeleteProductPage({
  params,
}: PageProps<"/products/[id]/delete">) {
  return (
    <div className="mx-auto w-full max-w-4xl px-4 py-8 sm:px-6 lg:px-8">
      <PageHeader title="Delete product" backHref="/products" backLabel="Products" />
      <Suspense
        fallback={
          <div className="h-48 max-w-lg animate-pulse rounded-xl border border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-900" />
        }
      >
        <DeleteProductConfirm params={params} />
      </Suspense>
    </div>
  );
}
