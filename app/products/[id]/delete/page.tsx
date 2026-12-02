import { Suspense } from "react";
import DeleteProductConfirm from "./delete-product-confirm";

export default function DeleteProductPage({
  params,
}: PageProps<"/products/[id]/delete">) {
  return (
    <main className="mx-auto w-full max-w-5xl p-8">
      <h1 className="mb-6 text-2xl font-bold">Delete product</h1>
      <Suspense fallback={<p className="text-gray-500">Loading product...</p>}>
        <DeleteProductConfirm params={params} />
      </Suspense>
    </main>
  );
}