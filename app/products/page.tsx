import { Suspense } from "react";
import ProductTable from "./product-table";

export default function ProductsPage() {
  return (
    <main className="mx-auto max-w-5xl p-8">
      <h1 className="mb-6 text-2xl font-bold">Products</h1>

      <Suspense fallback={<p className="text-gray-500">Loading products...</p>}>
        <ProductTable />
      </Suspense>
    </main>
  );
}