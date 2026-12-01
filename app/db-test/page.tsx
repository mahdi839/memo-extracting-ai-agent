import { prisma } from "@/lib/prisma";

export default async function DbTestPage() {
  const categoryCount = await prisma.category.count();
  const productCount = await prisma.product.count();

  return (
    <main className="p-8">
      <h1 className="text-2xl font-bold">Database connection ✅</h1>
      <p>Categories: {categoryCount}</p>
      <p>Products: {productCount}</p>
    </main>
  );
}