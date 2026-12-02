import { Suspense } from "react";
import ProductTable from "./product-table";
import Link from "next/link";

export default function ProductsPage() {
  return (
    <main className="mx-auto max-w-5xl p-8">
            <div className="mb-6 flex items-center justify-between">
        <h1 className="text-2xl font-bold">Products</h1>
        <Link
          href="/products/new"
          className="rounded bg-foreground px-4 py-2 text-sm font-medium text-background"
        >
          + Add product
        </Link>
      </div>

      <Suspense fallback={<p className="text-gray-500">Loading products...</p>}>
        <ProductTable />
      </Suspense>
    </main>
  );
}