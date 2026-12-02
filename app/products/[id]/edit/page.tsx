import { Suspense } from "react";
import EditProductForm from "./edit-product-form";

export default function EditProductPage({
  params,
}: PageProps<"/products/[id]/edit">) {
  return (
    <main className="mx-auto w-full max-w-5xl p-8">
      <h1 className="mb-6 text-2xl font-bold">Edit product</h1>
      <Suspense fallback={<p className="text-gray-500">Loading product...</p>}>
        <EditProductForm params={params} />
      </Suspense>
    </main>
  );
}