import type { Metadata } from "next";
import { Suspense } from "react";
import Link from "next/link";
import PageHeader from "@/components/page-header";
import { buttonStyles } from "@/components/button-styles";
import { PlusIcon } from "@/components/icons";
import ProductTable, { ProductTableSkeleton } from "./product-table";

export const metadata: Metadata = {
  title: "Products",
};

export default function ProductsPage() {
  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
      <PageHeader
        title="Products"
        description="Manage your product catalog."
        action={
          <Link href="/products/new" className={buttonStyles()}>
            <PlusIcon />
            Add product
          </Link>
        }
      />

      <Suspense fallback={<ProductTableSkeleton />}>
        <ProductTable />
      </Suspense>
    </div>
  );
}
